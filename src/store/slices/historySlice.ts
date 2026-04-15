import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ConversationSummary {
  id: string;
  title: string;
  createdAt: number;
  messageCount: number;
}

interface HistoryState {
  conversations: ConversationSummary[];
}

// Load from localStorage on init
function loadFromStorage(): ConversationSummary[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('fryn_history');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveToStorage(conversations: ConversationSummary[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('fryn_history', JSON.stringify(conversations.slice(0, 50)));
  } catch { /* quota exceeded — silent */ }
}

const initialState: HistoryState = {
  conversations: [],
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    loadHistory: (state) => {
      state.conversations = loadFromStorage();
    },
    renameConversation: (state, action: PayloadAction<{ id: string; title: string }>) => {
      const conv = state.conversations.find((c) => c.id === action.payload.id);
      if (conv) {
        conv.title = action.payload.title;
        saveToStorage(state.conversations);
      }
    },
    saveConversation: (state, action: PayloadAction<{ id: string; title: string; messageCount: number }>) => {
      const existing = state.conversations.findIndex((c) => c.id === action.payload.id);
      const entry: ConversationSummary = {
        id: action.payload.id,
        title: action.payload.title,
        createdAt: existing >= 0 ? state.conversations[existing].createdAt : Date.now(),
        messageCount: action.payload.messageCount,
      };

      if (existing >= 0) {
        state.conversations[existing] = entry;
      } else {
        state.conversations.unshift(entry);
      }

      // Keep max 50
      if (state.conversations.length > 50) {
        state.conversations = state.conversations.slice(0, 50);
      }

      saveToStorage(state.conversations);
    },
    removeConversation: (state, action: PayloadAction<string>) => {
      state.conversations = state.conversations.filter((c) => c.id !== action.payload);
      saveToStorage(state.conversations);
    },
  },
});

export const { loadHistory, saveConversation, renameConversation, removeConversation } = historySlice.actions;
export default historySlice.reducer;
