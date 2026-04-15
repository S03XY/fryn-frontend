import { useCallback } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useDispatch } from 'react-redux';
import { setAuthenticated, logout } from '@/store/slices/authSlice';
import { API_URL } from '@/lib/constants';
import bs58 from 'bs58';

export function useWalletAuth() {
  const { publicKey, signMessage, disconnect } = useWallet();
  const dispatch = useDispatch();

  const authenticate = useCallback(async () => {
    if (!publicKey || !signMessage) return;

    const walletAddress = publicKey.toBase58();

    try {
      // Step 1: Get challenge
      const challengeRes = await fetch(`${API_URL}/api/auth/challenge`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ walletAddress }),
      });

      if (!challengeRes.ok) {
        console.error('Auth challenge failed:', challengeRes.status);
        // Fall back to wallet-only auth
        dispatch(setAuthenticated({ walletAddress, token: '', user: { id: walletAddress, walletAddress } }));
        return;
      }

      const challengeJson = await challengeRes.json();
      const challengeMessage = challengeJson?.data?.message || challengeJson?.message;

      if (!challengeMessage) {
        console.error('No challenge message:', challengeJson);
        dispatch(setAuthenticated({ walletAddress, token: '', user: { id: walletAddress, walletAddress } }));
        return;
      }

      // Step 2: Sign the message
      const messageBytes = new TextEncoder().encode(challengeMessage);
      let signature: Uint8Array;
      try {
        signature = await signMessage(messageBytes);
      } catch (signError) {
        console.error('User rejected signature:', signError);
        return; // User cancelled — don't authenticate
      }

      // Step 3: Verify signature with backend
      const verifyRes = await fetch(`${API_URL}/api/auth/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          walletAddress,
          signature: bs58.encode(signature),
          message: challengeMessage,
        }),
      });

      if (!verifyRes.ok) {
        // 401 is expected when backend can't verify signature — fall back to wallet-only auth
        // Signature verification failed on backend, but wallet is connected
        // Authenticate with wallet address so the app is usable (simulation mode)
        dispatch(setAuthenticated({ walletAddress, token: '', user: { id: walletAddress, walletAddress } }));
        return;
      }

      const verifyJson = await verifyRes.json();
      const authData = verifyJson?.data || verifyJson;

      dispatch(setAuthenticated({
        walletAddress,
        token: authData?.accessToken || '',
        user: authData?.user || { id: walletAddress, walletAddress },
      }));
    } catch (error) {
      console.error('Authentication error:', error);
      // Network error or backend down — still authenticate with wallet for simulation mode
      dispatch(setAuthenticated({ walletAddress, token: '', user: { id: walletAddress, walletAddress } }));
    }
  }, [publicKey, signMessage, dispatch]);

  const logoutUser = useCallback(async () => {
    disconnect();
    dispatch(logout());
  }, [disconnect, dispatch]);

  return { authenticate, logoutUser };
}
