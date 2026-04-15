import { useCallback, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { addMessage, updateMessage, setTyping, setConversationId, ChatMessage } from '@/store/slices/chatSlice';
import { saveConversation } from '@/store/slices/historySlice';
import { useConversationAPI } from '@/hooks/useConversations';
import { API_URL } from '@/lib/constants';

function generateTitle(userMsg: string): string {
  let title = userMsg.trim();
  if (/^swap\s/i.test(title)) {
    title = title.replace(/\bto\b/i, '→').replace(/^swap/i, 'Swap');
  } else {
    title = title.charAt(0).toUpperCase() + title.slice(1);
  }
  if (title.length > 50) title = title.slice(0, 47) + '...';
  return title;
}

export function useChat() {
  const dispatch = useDispatch();
  const { messages, isTyping, conversationId } = useSelector((s: RootState) => s.chat);
  const { token, walletAddress } = useSelector((s: RootState) => s.auth);
  const abortRef = useRef<AbortController | null>(null);
  const { saveConversation: saveConvDB, saveMessage: saveMsgDB } = useConversationAPI();

  // Sync history sidebar whenever messages change
  useEffect(() => {
    if (messages.length === 0 || !conversationId) return;
    const firstUserMsg = messages.find((m) => m.role === 'user');
    if (!firstUserMsg) return;
    const firstAiMsg = messages.find((m) => m.role === 'assistant' && m.content && !m.isLoading);
    dispatch(saveConversation({
      id: conversationId,
      title: generateTitle(firstUserMsg.content),
      messageCount: messages.length,
    }));
  }, [messages, conversationId, dispatch]);

  const sendMessage = useCallback(async (content: string) => {
    let activeConvId = conversationId;
    if (!activeConvId) {
      activeConvId = `conv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      dispatch(setConversationId(activeConvId));
    }

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content,
      timestamp: Date.now(),
    };
    dispatch(addMessage(userMsg));

    const title = generateTitle(content);

    // Save to sidebar history immediately
    dispatch(saveConversation({ id: activeConvId, title, messageCount: 1 }));

    // Save conversation + user message to DB
    saveConvDB(activeConvId, walletAddress || 'demo-wallet', title, [{ role: 'user', content }]);

    const assistantId = `assistant_${Date.now()}`;
    dispatch(addMessage({ id: assistantId, role: 'assistant', content: '', timestamp: Date.now(), isLoading: true }));
    dispatch(setTyping(true));

    try {
      abortRef.current = new AbortController();
      const res = await fetch(`${API_URL}/api/agent/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          message: content,
          walletAddress: walletAddress || 'demo-wallet',
          conversationId: activeConvId,
        }),
        signal: abortRef.current.signal,
      });

      const data = await res.json();

      if (data.conversation_id && data.conversation_id !== activeConvId) {
        dispatch(setConversationId(data.conversation_id));
      }

      const aiContent = data.response || data.data?.response || 'I processed your request.';
      const actions = data.actions || data.data?.actions || [];

      dispatch(updateMessage({ id: assistantId, content: aiContent, actions }));

      // Save AI response to DB
      saveMsgDB(activeConvId, 'assistant', aiContent, actions.length > 0 ? actions : undefined);

    } catch (err: any) {
      if (err.name !== 'AbortError') {
        const errMsg = 'Sorry, I encountered an error. Please try again.';
        dispatch(updateMessage({ id: assistantId, content: errMsg }));
        saveMsgDB(activeConvId, 'assistant', errMsg);
      }
    } finally {
      dispatch(setTyping(false));
    }
  }, [dispatch, token, walletAddress, conversationId, saveConvDB, saveMsgDB]);

  return { messages, isTyping, sendMessage };
}
