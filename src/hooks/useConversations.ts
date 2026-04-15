import { useCallback } from 'react';
import { API_URL } from '@/lib/constants';

/**
 * API helpers for conversation persistence.
 * All conversations and messages stored in PostgreSQL via backend.
 */
export function useConversationAPI() {
  /** Get all conversations for a wallet */
  const fetchConversations = useCallback(async (walletAddress: string) => {
    try {
      const res = await fetch(`${API_URL}/api/conversations?wallet=${walletAddress}`, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) return [];
      const json = await res.json();
      return json?.data || json || [];
    } catch { return []; }
  }, []);

  /** Get messages for a conversation */
  const fetchMessages = useCallback(async (conversationId: string) => {
    try {
      const res = await fetch(`${API_URL}/api/conversations/${conversationId}/messages`, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) return [];
      const json = await res.json();
      const msgs = json?.data || json || [];
      // Map DB messages to frontend ChatMessage format
      return msgs.map((m: any) => ({
        id: m.id,
        role: m.role,
        content: m.content,
        timestamp: new Date(m.createdAt).getTime(),
        actions: m.actions || undefined,
      }));
    } catch { return []; }
  }, []);

  /** Save conversation + messages to DB */
  const saveConversation = useCallback(async (
    conversationId: string,
    walletAddress: string,
    title: string,
    messages?: Array<{ role: 'user' | 'assistant'; content: string; actions?: any[] }>,
  ) => {
    try {
      await fetch(`${API_URL}/api/conversations/${conversationId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ walletAddress, title, messages }),
        signal: AbortSignal.timeout(8000),
      });
    } catch { /* silent */ }
  }, []);

  /** Save a single message */
  const saveMessage = useCallback(async (
    conversationId: string,
    role: 'user' | 'assistant',
    content: string,
    actions?: any[],
  ) => {
    try {
      await fetch(`${API_URL}/api/conversations/${conversationId}/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, content, actions }),
        signal: AbortSignal.timeout(8000),
      });
    } catch { /* silent */ }
  }, []);

  /** Rename a conversation */
  const renameConversation = useCallback(async (conversationId: string, title: string) => {
    try {
      await fetch(`${API_URL}/api/conversations/${conversationId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
        signal: AbortSignal.timeout(5000),
      });
    } catch { /* silent */ }
  }, []);

  /** Delete a conversation */
  const deleteConversation = useCallback(async (conversationId: string) => {
    try {
      await fetch(`${API_URL}/api/conversations/${conversationId}`, {
        method: 'DELETE',
        signal: AbortSignal.timeout(5000),
      });
    } catch { /* silent */ }
  }, []);

  return { fetchConversations, fetchMessages, saveConversation, saveMessage, renameConversation, deleteConversation };
}
