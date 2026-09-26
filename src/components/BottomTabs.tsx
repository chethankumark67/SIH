"use client";

/* BottomTabs
 * The 4-section navigation shared by both sides of the site. Customer tabs:
 * Home, Browse, Bookings, Profile. Worker tabs: Today, Jobs, Earnings,
 * Profile. The active tab is highlighted with the orange accent.
 */
export type TabKey = string;

export type Tab = {
  key: TabKey;
  label: string;
  icon: string; // emoji or single-glyph
};

export function BottomTabs({
  tabs,
  active,
  onChange
}: {
  tabs: Tab[];
  active: TabKey;
  onChange: (k: TabKey) => void;
}) {
  return (
    <nav className="flex items-center gap-2 overflow-x-auto px-4 py-2 text-sm font-medium sm:px-6">
      {tabs.map((t) => {
        const isActive = active === t.key;
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 transition ${
              isActive ? "bg-orange-50 text-orange-700" : "text-ink-600 hover:bg-ink-50"
            }`}
          >
            <span aria-hidden="true" className="text-base leading-none">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
