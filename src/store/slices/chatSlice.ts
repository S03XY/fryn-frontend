import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  actions?: any[];
  isLoading?: boolean;
}

interface ChatState {
  messages: ChatMessage[];
  conversationId: string | null;
  isTyping: boolean;
}

const initialState: ChatState = {
  messages: [],
  conversationId: null,
  isTyping: false,
};

// Persist messages per conversation to localStorage
function saveMessages(conversationId: string, messages: ChatMessage[]) {
  if (typeof window === 'undefined' || !conversationId) return;
  try {
    // Strip isLoading messages and limit stored messages
    const clean = messages
      .filter((m) => !m.isLoading)
      .slice(-100)
      .map(({ id, role, content, timestamp, actions }) => ({ id, role, content, timestamp, actions }));
    localStorage.setItem(`fryn_msgs_${conversationId}`, JSON.stringify(clean));
  } catch { /* quota */ }
}

function loadMessages(conversationId: string): ChatMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(`fryn_msgs_${conversationId}`);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function deleteMessages(conversationId: string) {
  if (typeof window === 'undefined') return;
  try { localStorage.removeItem(`fryn_msgs_${conversationId}`); } catch {}
}

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      state.messages.push(action.payload);
      if (state.conversationId) saveMessages(state.conversationId, state.messages);
    },
    updateMessage: (state, action: PayloadAction<{ id: string; content: string; actions?: any[] }>) => {
      const msg = state.messages.find(m => m.id === action.payload.id);
      if (msg) {
        msg.content = action.payload.content;
        msg.isLoading = false;
        if (action.payload.actions) msg.actions = action.payload.actions;
      }
      if (state.conversationId) saveMessages(state.conversationId, state.messages);
    },
    setTyping: (state, action: PayloadAction<boolean>) => {
      state.isTyping = action.payload;
    },
    setConversationId: (state, action: PayloadAction<string>) => {
      state.conversationId = action.payload;
    },
    loadConversation: (state, action: PayloadAction<string>) => {
      const convId = action.payload;
      state.conversationId = convId;
      state.messages = loadMessages(convId);
      state.isTyping = false;
    },
    loadFromDB: (state, action: PayloadAction<{ id: string; messages: ChatMessage[] }>) => {
      state.conversationId = action.payload.id;
      state.messages = action.payload.messages;
      state.isTyping = false;
    },
    clearChat: (state) => {
      state.messages = [];
      state.conversationId = null;
      state.isTyping = false;
    },
    deleteConversationMessages: (state, action: PayloadAction<string>) => {
      deleteMessages(action.payload);
    },
  },
});

export const { addMessage, updateMessage, setTyping, setConversationId, loadConversation, loadFromDB, clearChat, deleteConversationMessages } = chatSlice.actions;
export default chatSlice.reducer;
