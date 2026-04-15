import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isAuthenticated: boolean;
  walletAddress: string | null;
  token: string | null;
  user: { id: string; walletAddress: string } | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  walletAddress: null,
  token: null,
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthenticated: (state, action: PayloadAction<{ walletAddress: string; token: string; user: any }>) => {
      state.isAuthenticated = true;
      state.walletAddress = action.payload.walletAddress;
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.walletAddress = null;
      state.token = null;
      state.user = null;
    },
  },
});

export const { setAuthenticated, logout } = authSlice.actions;
export default authSlice.reducer;
