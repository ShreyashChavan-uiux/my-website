const CURRENT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-transparent">
      <div className="max-w-[923px] mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between py-6 text-base text-ink">
          <div>© {CURRENT_YEAR} Shreyash Chavan</div>
        </div>
      </div>
    </footer>
  );
}