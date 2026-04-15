'use client';

export function FooterSection() {
  return (
    <footer className="pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="divider mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-base font-bold text-white/50" style={{ letterSpacing: '-0.04em' }}>fryn</span>
          </div>
          <div className="flex items-center gap-6 text-xs text-white/25 font-medium tracking-wide">
            <span>Your Crypto Finance Partner</span>
            <span>·</span>
            <span>Built on Solana & Jupiter</span>
            <span>·</span>
            <span>© 2026 Fryn</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
