'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { clearChat } from '@/store/slices/chatSlice';
import { loadHistory, removeConversation, renameConversation, saveConversation } from '@/store/slices/historySlice';
import { loadConversation, loadFromDB, deleteConversationMessages } from '@/store/slices/chatSlice';
import { useConversationAPI } from '@/hooks/useConversations';
import { logout } from '@/store/slices/authSlice';
import { useWallet } from '@solana/wallet-adapter-react';
import { shortenAddress } from '@/lib/utils';
import { API_URL } from '@/lib/constants';
import { Spinner } from '@/components/ui/Spinner';

// Profile stored in localStorage
interface UserProfile {
  name: string;
}

function loadProfile(): UserProfile {
  if (typeof window === 'undefined') return { name: '' };
  try {
    const raw = localStorage.getItem('fryn_profile');
    return raw ? JSON.parse(raw) : { name: '' };
  } catch { return { name: '' }; }
}

function saveProfile(p: UserProfile) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('fryn_profile', JSON.stringify(p));
}

function timeAgo(ts: number): string {
  const d = Date.now() - ts;
  if (d < 60000) return 'now';
  if (d < 3600000) return `${Math.floor(d / 60000)}m`;
  if (d < 86400000) return `${Math.floor(d / 3600000)}h`;
  return `${Math.floor(d / 86400000)}d`;
}

interface Props { open: boolean; onToggle: () => void }

export function FloatingNav({ open, onToggle }: Props) {
  const dispatch = useDispatch();
  const { walletAddress } = useSelector((s: RootState) => s.auth);
  const { conversations } = useSelector((s: RootState) => s.history);
  const { disconnect, wallet } = useWallet();
  const panelRef = useRef<HTMLDivElement>(null);
  const [solBalance, setSolBalance] = useState<string | null>(null);
  const { fetchConversations, fetchMessages, deleteConversation: deleteConvDB, renameConversation: renameConvDB } = useConversationAPI();
  const { conversationId: activeConvId } = useSelector((s: RootState) => s.chat);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleConfirmDelete = useCallback((id: string) => {
    dispatch(removeConversation(id));
    dispatch(deleteConversationMessages(id));
    deleteConvDB(id);
    // If we just deleted the active chat, start a new one
    if (activeConvId === id) {
      dispatch(clearChat());
    }
    setDeleteConfirmId(null);
  }, [dispatch, deleteConvDB, activeConvId]);

  // 3D tilt on mouse move
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-200, 200], [1.5, -1.5]), { stiffness: 150, damping: 20 });

  // Load conversations from DB on mount
  useEffect(() => {
    dispatch(loadHistory()); // localStorage fallback
    if (walletAddress) {
      fetchConversations(walletAddress).then((convs) => {
        if (Array.isArray(convs) && convs.length > 0) {
          convs.forEach((c: any) => {
            dispatch(saveConversation({
              id: c.id,
              title: c.title,
              messageCount: c.messageCount || 0,
            }));
          });
        }
      });
    }
  }, [dispatch, walletAddress, fetchConversations]);

  // Fetch SOL balance from backend
  useEffect(() => {
    if (!walletAddress) { setSolBalance(null); return; }
    let cancelled = false;
    const fetchBalance = async () => {
      try {
        const res = await fetch(`${API_URL}/api/jupiter/balance/${walletAddress}`, { signal: AbortSignal.timeout(10000) });
        if (!res.ok) return;
        const json = await res.json();
        const sol = json?.data?.sol ?? json?.sol;
        if (!cancelled && typeof sol === 'number') setSolBalance(sol.toFixed(2));
      } catch { /* silent */ }
    };
    fetchBalance();
    const interval = setInterval(fetchBalance, 30000);
    return () => { cancelled = true; clearInterval(interval); };
  }, [walletAddress]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => { mouseY.set(0); };

  return (
    <div className="relative z-30 h-full flex-shrink-0 flex">
      {/* Panel container with spring width */}
      <motion.div
        className="h-full overflow-hidden"
        animate={{ width: open ? 280 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 32 }}
      >
        <AnimatePresence>
          {open && (
            <motion.div
              className="h-full w-[280px] pl-3 pt-3 pb-3 pr-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <motion.div
                ref={panelRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="h-full flex flex-col rounded-l-[22px] rounded-r-none overflow-hidden relative"
                style={{
                  background: 'linear-gradient(175deg, rgba(16,16,18,0.97) 0%, rgba(10,10,12,0.99) 50%, rgba(12,12,14,0.98) 100%)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  boxShadow: `
                    0 0 0 1px rgba(255,255,255,0.03) inset,
                    0 1px 0 rgba(255,255,255,0.04) inset,
                    0 30px 80px rgba(0,0,0,0.6),
                    0 0 1px rgba(255,255,255,0.1)
                  `,
                  rotateX,
                  perspective: 1000,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Top chrome edge — like a physical device */}
                <div className="h-[2px] mx-1 rounded-t-[22px]" style={{ background: 'linear-gradient(90deg, transparent 5%, rgba(255,255,255,0.08) 30%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.08) 70%, transparent 95%)' }} />

                {/* ── BRAND ── */}
                <div className="px-5 pt-5 pb-4">
                  <a href="/" className="inline-block">
                    <span className="text-xl font-bold tracking-tighter text-chrome">fryn</span>
                  </a>
                </div>

                {/* ── NEW CONVERSATION ── */}
                <div className="px-3 mb-4">
                  <motion.button
                    onClick={() => dispatch(clearChat())}
                    className="w-full relative cursor-pointer group rounded-2xl"
                    whileTap={{ scale: 0.97 }}
                  >
                    <div
                      className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-2xl transition-all duration-500"
                      style={{
                        background: 'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.02) inset',
                      }}
                    >
                      {/* Animated plus */}
                      <motion.div
                        className="w-5 h-5 rounded-md flex items-center justify-center"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                        whileHover={{ rotate: 90, borderColor: 'rgba(255,255,255,0.15)' }}
                        transition={{ duration: 0.3 }}
                      >
                        <span className="text-xs text-chrome-400 leading-none">+</span>
                      </motion.div>
                      <span className="text-xs font-medium text-chrome-500 group-hover:text-chrome-300 transition-colors duration-300">New conversation</span>
                    </div>
                  </motion.button>
                </div>

                {/* ── CONVERSATIONS ── */}
                <div className="flex-1 min-h-0 flex flex-col">
                  <div className="px-5 mb-2 flex items-center gap-3">
                    <div className="h-px flex-1 bg-gradient-to-r from-white/[0.06] to-transparent" />
                    <span className="text-xs text-chrome-700 font-mono uppercase tracking-[0.15em] flex-shrink-0">History</span>
                    <div className="h-px flex-1 bg-gradient-to-l from-white/[0.06] to-transparent" />
                  </div>

                  <div className="flex-1 overflow-y-auto px-3" style={{ scrollbarWidth: 'none' }}>
                    {conversations.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        {/* Pulsing concentric circles */}
                        <div className="relative w-14 h-14 mb-4">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className="absolute rounded-full"
                              style={{
                                inset: i * 6,
                                border: `1px solid rgba(255,255,255,${0.04 - i * 0.01})`,
                              }}
                              animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.7, 0.4] }}
                              transition={{ duration: 3, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                            />
                          ))}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                              className="w-1.5 h-1.5 rounded-full bg-chrome-700"
                              animate={{ scale: [0.8, 1.2, 0.8] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                          </div>
                        </div>
                        <span className="text-xs text-chrome-700">Start your first swap</span>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        {conversations.map((chat, i) => (
                          <ConversationItem
                            key={chat.id}
                            chat={chat}
                            index={i}
                            onLoad={async (id) => {
                              // Try DB first, fall back to localStorage
                              const dbMsgs = await fetchMessages(id);
                              if (dbMsgs.length > 0) {
                                dispatch(loadFromDB({ id, messages: dbMsgs }));
                              } else {
                                dispatch(loadConversation(id));
                              }
                            }}
                            onRemove={(id) => setDeleteConfirmId(id)}
                            onRename={(id, title) => { dispatch(renameConversation({ id, title })); renameConvDB(id, title); }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* ── BOTTOM BAR: Wallet + Profile + Logout ── */}
                <div className="px-3 pb-3">
                  <div className="h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent mb-2 mx-1" />

                  {/* Wallet balance */}
                  {walletAddress && (
                    <div className="px-2.5 py-2 mb-1.5 rounded-xl" style={{ background: 'linear-gradient(165deg, rgba(255,255,255,0.025), rgba(255,255,255,0.008))', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-chrome-600">Balance</span>
                        <motion.div className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} />
                      </div>
                      <div className="flex items-baseline gap-1.5">
                        {solBalance === null ? (
                          <Spinner label="loading" />
                        ) : (
                          <>
                            <span className="text-lg font-bold text-chrome-200 stat-value">{solBalance}</span>
                            <span className="text-xs text-chrome-600 font-mono">SOL</span>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1.5">
                        {wallet?.adapter?.icon ? (
                          <img src={wallet.adapter.icon} alt={wallet.adapter.name} className="w-4 h-4 rounded-sm flex-shrink-0" />
                        ) : (
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-chrome-700 flex-shrink-0">
                            <path d="M21 12V7H5a2 2 0 010-4h14v4" strokeLinecap="round" strokeLinejoin="round" /><path d="M3 5v14a2 2 0 002 2h16v-5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                        <span className="text-xs font-mono text-chrome-600">{shortenAddress(walletAddress, 5)}</span>
                      </div>
                    </div>
                  )}

                  {/* Profile row + Logout */}
                  <ProfileRow onLogout={() => { disconnect(); dispatch(logout()); }} />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ── COLLAPSE ARROW — flush against panel edge ── */}
      <motion.button
        onClick={onToggle}
        className="h-11 flex items-center justify-center cursor-pointer flex-shrink-0 self-center"
        style={{
          width: 14,
          background: 'linear-gradient(180deg, rgba(16,16,18,0.97), rgba(12,12,14,0.97))',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          borderRight: '1px solid rgba(255,255,255,0.05)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          borderLeft: 'none',
          borderRadius: '0 6px 6px 0',
          boxShadow: '3px 0 10px rgba(0,0,0,0.3)',
        }}
        whileHover={{ background: 'linear-gradient(180deg, rgba(24,24,26,0.97), rgba(18,18,20,0.97))', borderColor: 'rgba(255,255,255,0.10)' }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.svg
          width="6" height="10" viewBox="0 0 6 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
          className="text-chrome-600"
          animate={{ scaleX: open ? -1 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <path d="M1 1l4 4-4 4" />
        </motion.svg>
      </motion.button>

      {/* Delete confirmation popup */}
      <AnimatePresence>
        {deleteConfirmId && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setDeleteConfirmId(null)}
            />
            <motion.div
              className="relative w-[320px] rounded-2xl p-5"
              style={{
                background: 'linear-gradient(170deg, rgba(30,30,34,0.98) 0%, rgba(20,20,22,0.98) 100%)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 16px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03) inset',
              }}
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <h3 className="text-sm font-semibold text-chrome-100 mb-1.5">Delete conversation?</h3>
              <p className="text-xs text-chrome-500 mb-5 leading-relaxed">
                This will permanently delete this conversation and all its messages. This cannot be undone.
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setDeleteConfirmId(null)}
                  className="flex-1 px-3 py-2 rounded-lg text-xs font-medium text-chrome-300 cursor-pointer transition-colors hover:bg-white/[0.04]"
                  style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleConfirmDelete(deleteConfirmId)}
                  className="flex-1 px-3 py-2 rounded-lg text-xs font-medium text-white cursor-pointer transition-colors hover:opacity-90"
                  style={{
                    background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
                    border: '1px solid rgba(239,68,68,0.3)',
                    boxShadow: '0 2px 8px rgba(239,68,68,0.2)',
                  }}
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Profile Row + Logout ────────────────────────────────────────

function ProfileRow({ onLogout }: { onLogout: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({ name: '' });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setProfile(loadProfile()); }, []);

  const handleSave = async () => {
    setSaving(true);
    saveProfile(profile);
    // Simulate a brief save delay for UX feedback
    await new Promise((r) => setTimeout(r, 400));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const initials = profile.name
    ? profile.name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <div>
      {/* Collapsed row: avatar + name + chevron + logout */}
      <div className="flex items-center gap-1.5">
        <motion.button
          onClick={() => setExpanded(!expanded)}
          className="flex-1 flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/[0.02] transition-colors cursor-pointer min-w-0"
          whileTap={{ scale: 0.98 }}
        >
          <div className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))', border: '1px solid rgba(255,255,255,0.08)' }}>
            <span className="text-[9px] font-bold text-chrome-400">{initials}</span>
          </div>
          <span className="text-xs text-chrome-500 truncate flex-1 text-left">{profile.name || 'Set name'}</span>
          <motion.svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-chrome-700 flex-shrink-0" animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <path d="M1.5 3l2.5 2.5L6.5 3" />
          </motion.svg>
        </motion.button>

        {/* Small logout icon */}
        <motion.button
          onClick={onLogout}
          className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 text-chrome-800 hover:text-red-400/60 cursor-pointer"
          whileHover={{ background: 'rgba(239,68,68,0.04)' }}
          whileTap={{ scale: 0.9 }}
          title="Logout"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </motion.button>
      </div>

      {/* Expanded: name edit + save */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-2 px-1 flex items-center gap-2">
              <input
                value={profile.name}
                onChange={(e) => setProfile({ name: e.target.value })}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSave(); }}
                placeholder="Your name"
                className="flex-1 bg-white/[0.02] border border-white/[0.05] rounded-lg px-2.5 py-1.5 text-xs text-chrome-300 font-mono placeholder:text-chrome-800 outline-none focus:border-white/[0.12] transition-colors min-w-0"
              />
              <motion.button
                onClick={handleSave}
                disabled={saving}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer flex-shrink-0 min-w-[42px] flex items-center justify-center"
                style={{
                  background: saved ? 'rgba(52,211,153,0.08)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${saved ? 'rgba(52,211,153,0.15)' : 'rgba(255,255,255,0.06)'}`,
                  color: saved ? 'rgba(52,211,153,0.7)' : 'rgba(255,255,255,0.4)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                {saving ? <Spinner size="sm" /> : saved ? '✓' : 'Save'}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

function ProfileField({ label, value, placeholder, onChange }: { label: string; value: string; placeholder: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="text-xs text-chrome-700 font-mono uppercase tracking-widest mb-1 block pl-0.5">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white/[0.02] border border-white/[0.05] rounded-lg px-2.5 py-1.5 text-xs text-chrome-300 font-mono placeholder:text-chrome-800 outline-none focus:border-white/[0.12] transition-colors"
      />
    </div>
  );
}

// ─── Conversation Item ───────────────────────────────────────────

function ConversationItem({ chat, index, onLoad, onRemove, onRename }: {
  chat: { id: string; title: string; createdAt: number; messageCount: number };
  index: number;
  onLoad: (id: string) => void;
  onRemove: (id: string) => void;
  onRename: (id: string, title: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(chat.title);

  const handleRename = () => {
    if (editValue.trim() && editValue.trim() !== chat.title) {
      onRename(chat.id, editValue.trim());
    }
    setEditing(false);
  };

  return (
    <motion.div
      className="group relative rounded-xl overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.025 * index, duration: 0.3 }}
      onClick={() => { if (!editing) onLoad(chat.id); }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); if (editing) handleRename(); }}
    >
      {/* Left accent */}
      <motion.div
        className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full"
        animate={{
          background: hovered ? 'linear-gradient(180deg, rgba(255,255,255,0.15), rgba(255,255,255,0.04))' : 'linear-gradient(180deg, rgba(255,255,255,0.04), transparent)',
          opacity: hovered ? 1 : (index === 0 ? 0.6 : 0.2),
        }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="flex items-start gap-2 pl-3.5 pr-2 py-2.5 transition-colors duration-200"
        animate={{ backgroundColor: hovered ? 'rgba(255,255,255,0.025)' : 'transparent' }}
      >
        {/* Content */}
        <div className="flex-1 min-w-0">
          {editing ? (
            <input
              autoFocus
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleRename(); if (e.key === 'Escape') { setEditValue(chat.title); setEditing(false); } }}
              onBlur={handleRename}
              className="w-full bg-white/[0.03] border border-white/[0.08] rounded px-1.5 py-0.5 text-xs text-chrome-300 outline-none focus:border-white/[0.15] font-mono"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <div className="text-xs text-chrome-500 group-hover:text-chrome-200 transition-colors duration-200 truncate leading-relaxed">
              {chat.title}
            </div>
          )}
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-xs text-chrome-800 font-mono tabular-nums">{timeAgo(chat.createdAt)}</span>
            <span className="text-chrome-800">·</span>
            <span className="text-xs text-chrome-800 font-mono tabular-nums">{chat.messageCount} msgs</span>
          </div>
        </div>

        {/* Action buttons */}
        <AnimatePresence>
          {hovered && !editing && (
            <motion.div
              className="flex items-center gap-0.5 mt-0.5"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
            >
              {/* Rename */}
              <motion.button
                onClick={(e) => { e.stopPropagation(); setEditValue(chat.title); setEditing(true); }}
                className="p-1 rounded-md hover:bg-white/[0.04] cursor-pointer"
                whileTap={{ scale: 0.85 }}
                title="Rename"
              >
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-chrome-700 hover:text-chrome-400">
                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </motion.button>
              {/* Delete */}
              <motion.button
                onClick={(e) => { e.stopPropagation(); onRemove(chat.id); }}
                className="p-1 rounded-md hover:bg-white/[0.04] cursor-pointer"
                whileTap={{ scale: 0.85 }}
                title="Delete"
              >
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" className="text-chrome-700 hover:text-red-400/60">
                  <path d="M1 1l6 6M7 1l-6 6" />
                </svg>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
