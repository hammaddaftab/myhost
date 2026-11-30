import { useState } from 'react';

type PreviewTheme = 'a' | 'b';
type PinkShade = 'bright' | 'aa';

function getInitialState(): { theme: PreviewTheme; pink: PinkShade; visible: boolean } {
  const params = new URLSearchParams(window.location.search);
  const themeParam = params.get('theme')?.toLowerCase();
  const pinkParam = params.get('pink')?.toLowerCase();

  const hasPreviewParam =
    themeParam === 'a' || themeParam === 'b' || pinkParam === 'bright' || pinkParam === 'aa';

  return {
    theme: themeParam === 'b' ? 'b' : 'a',
    pink: pinkParam === 'aa' ? 'aa' : 'bright',
    visible: hasPreviewParam,
  };
}

export default function ThemeComparePill() {
  const initial = getInitialState();
  const [visible] = useState(initial.visible);
  const [activeTheme, setActiveTheme] = useState<PreviewTheme>(initial.theme);
  const [activePink, setActivePink] = useState<PinkShade>(initial.pink);

  if (!visible) return null;

  const updateUrl = (theme: PreviewTheme, pink: PinkShade) => {
    const url = new URL(window.location.href);
    url.searchParams.set('theme', theme);
    url.searchParams.set('pink', pink);
    window.history.replaceState({}, '', url.toString());
  };

  const selectTheme = (next: PreviewTheme) => {
    setActiveTheme(next);
    if (next === 'b') {
      document.documentElement.dataset.theme = 'b';
    } else {
      delete document.documentElement.dataset.theme;
    }
    updateUrl(next, activePink);
  };

  const selectPink = (next: PinkShade) => {
    setActivePink(next);
    if (next === 'aa') {
      document.documentElement.dataset.pink = 'aa';
    } else {
      delete document.documentElement.dataset.pink;
    }
    updateUrl(activeTheme, next);
  };

  return (
    <div
      className="fixed bottom-4 left-4 z-50 inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-surface border border-outline-variant shadow-elevation-2 text-xs font-semibold"
      role="group"
      aria-label="Theme preview switcher"
    >
      <div className="inline-flex items-center gap-0.5">
        <button
          type="button"
          onClick={() => selectTheme('a')}
          className={`px-2.5 py-1.5 rounded-full transition-colors cursor-pointer ${
            activeTheme === 'a'
              ? 'bg-primary text-on-primary'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          Theme A
        </button>
        <button
          type="button"
          onClick={() => selectTheme('b')}
          className={`px-2.5 py-1.5 rounded-full transition-colors cursor-pointer ${
            activeTheme === 'b'
              ? 'bg-primary text-on-primary'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          Theme B
        </button>
      </div>

      <span className="h-4 w-px bg-outline-variant" aria-hidden="true" />

      <div className="inline-flex items-center gap-0.5">
        <button
          type="button"
          onClick={() => selectPink('bright')}
          className={`px-2.5 py-1.5 rounded-full transition-colors cursor-pointer ${
            activePink === 'bright'
              ? 'bg-primary text-on-primary'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          #F23D84
        </button>
        <button
          type="button"
          onClick={() => selectPink('aa')}
          className={`px-2.5 py-1.5 rounded-full transition-colors cursor-pointer ${
            activePink === 'aa'
              ? 'bg-primary text-on-primary'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          #DE246C (AA)
        </button>
      </div>
    </div>
  );
}
