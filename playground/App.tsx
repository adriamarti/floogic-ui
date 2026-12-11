import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Toaster, Tooltip, darkTheme, lightTheme } from '@floogic/ui';
import {
  FlaskConical,
  Layers,
  Monitor,
  Moon,
  Palette,
  Search,
  Smartphone,
  Sun,
  Tablet,
} from 'lucide-react';
import { CATEGORY_ORDER, type DemoEntry, type DemoModule } from './types';
import { DemoSection } from './components/DemoSection';
import { TokensView } from './views/TokensView';
import { SandboxView } from './views/SandboxView';
import { styles } from './App.stylex';

type ColorSchemePreference = 'system' | 'light' | 'dark';
type ViewportPreset = 'full' | 'tablet' | 'mobile';

const STORAGE_KEY = 'floogic-playground-color-scheme';

// Auto-discover every *.demo.tsx file in playground/demos/
const demoModules = import.meta.glob<DemoModule>('./demos/*.demo.tsx', { eager: true });

const ALL_DEMOS: DemoEntry[] = Object.values(demoModules)
  .map((mod) => ({ meta: mod.meta, Component: mod.default }))
  .sort((a, b) => a.meta.title.localeCompare(b.meta.title));

function readStoredScheme(): ColorSchemePreference {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'system';
}

function readHashView(): string {
  const raw = window.location.hash.replace(/^#/, '').trim();
  return raw || 'all';
}

export function App() {
  const [activeView, setActiveView] = useState<string>(readHashView);
  const [query, setQuery] = useState('');
  const [scheme, setScheme] = useState<ColorSchemePreference>(readStoredScheme);
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );
  const [viewport, setViewport] = useState<ViewportPreset>('full');
  const searchRef = useRef<HTMLInputElement>(null);

  // Sync URL hash for bookmarkable / reload-safe navigation
  useEffect(() => {
    const onHashChange = () => setActiveView(readHashView());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Track live OS color scheme changes so the System label stays accurate
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => setSystemPrefersDark(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Sync theme override across browser tabs
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setScheme(readStoredScheme());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Apply <meta name="color-scheme"> and StyleX theme class on <html>
  // Applying the StyleX theme to <html> ensures Radix UI portals inherit overrides
  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', scheme === 'system' ? 'light dark' : scheme);
    }

    const lightClasses = stylex.props(lightTheme).className?.split(' ').filter(Boolean) ?? [];
    const darkClasses = stylex.props(darkTheme).className?.split(' ').filter(Boolean) ?? [];

    document.documentElement.classList.remove(...lightClasses, ...darkClasses);
    if (scheme === 'light') {
      document.documentElement.classList.add(...lightClasses);
    } else if (scheme === 'dark') {
      document.documentElement.classList.add(...darkClasses);
    }

    try {
      if (scheme === 'system') {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, scheme);
      }
    } catch {
      // Theme still applies in memory even if storage is unavailable
    }
  }, [scheme]);

  // Press "/" to focus component filter
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        !(document.activeElement as HTMLElement | null)?.isContentEditable
      ) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = (viewId: string) => {
    setActiveView(viewId);
    window.history.replaceState(null, '', `#${viewId}`);
  };

  const filteredDemos = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return ALL_DEMOS;
    return ALL_DEMOS.filter(
      ({ meta }) =>
        meta.title.toLowerCase().includes(trimmed) ||
        meta.category.toLowerCase().includes(trimmed) ||
        meta.id.toLowerCase().includes(trimmed)
    );
  }, [query]);

  const demosByCategory = useMemo(() => {
    return CATEGORY_ORDER.map((category) => ({
      category,
      items: filteredDemos.filter((item) => item.meta.category === category),
    })).filter((group) => group.items.length > 0);
  }, [filteredDemos]);

  const selectedDemo = useMemo(
    () => ALL_DEMOS.find((item) => item.meta.id === activeView),
    [activeView]
  );

  const pageHeading = useMemo(() => {
    if (activeView === 'all') {
      return {
        title: 'All Components (Kitchen Sink)',
        subtitle: `${filteredDemos.length} of ${ALL_DEMOS.length} components`,
      };
    }
    if (activeView === 'tokens') {
      return { title: 'Design Tokens', subtitle: 'src/tokens/*.stylex.ts' };
    }
    if (activeView === 'sandbox') {
      return { title: 'Sandbox', subtitle: 'playground/views/SandboxView.tsx' };
    }
    if (selectedDemo) {
      return { title: selectedDemo.meta.title, subtitle: selectedDemo.meta.category };
    }
    return { title: 'All Components', subtitle: `${ALL_DEMOS.length} components` };
  }, [activeView, filteredDemos.length, selectedDemo]);

  return (
    <Tooltip.Provider delayDuration={200}>
      <div {...stylex.props(styles.shell)}>
        <aside {...stylex.props(styles.sidebar)} aria-label="Playground navigation">
          <div {...stylex.props(styles.brandHeader)}>
            <h1 {...stylex.props(styles.brandTitle)}>Floogic UI</h1>
            <span {...stylex.props(styles.brandBadge)}>dev</span>
          </div>

          <div {...stylex.props(styles.searchWrapper)}>
            <span {...stylex.props(styles.searchIcon)} aria-hidden="true">
              <Search size={14} />
            </span>
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter components ( / )"
              aria-label="Filter components"
              {...stylex.props(styles.searchInput)}
            />
          </div>

          <nav {...stylex.props(styles.navSection)} aria-label="Overview">
            <button
              type="button"
              onClick={() => navigate('all')}
              {...stylex.props(styles.navButton, activeView === 'all' && styles.navButtonActive)}
            >
              <span {...stylex.props(styles.navButtonLeft)}>
                <Layers size={15} />
                All Components
              </span>
              <span {...stylex.props(styles.navCount)}>{ALL_DEMOS.length}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('tokens')}
              {...stylex.props(styles.navButton, activeView === 'tokens' && styles.navButtonActive)}
            >
              <span {...stylex.props(styles.navButtonLeft)}>
                <Palette size={15} />
                Design Tokens
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('sandbox')}
              {...stylex.props(
                styles.navButton,
                activeView === 'sandbox' && styles.navButtonActive
              )}
            >
              <span {...stylex.props(styles.navButtonLeft)}>
                <FlaskConical size={15} />
                Sandbox
              </span>
            </button>
          </nav>

          <nav {...stylex.props(styles.navSection)} aria-label="Components">
            {demosByCategory.map((group) => (
              <React.Fragment key={group.category}>
                <span {...stylex.props(styles.navGroupLabel)}>{group.category}</span>
                {group.items.map(({ meta }) => (
                  <button
                    key={meta.id}
                    type="button"
                    onClick={() => navigate(meta.id)}
                    {...stylex.props(
                      styles.navButton,
                      activeView === meta.id && styles.navButtonActive
                    )}
                  >
                    <span>{meta.title}</span>
                  </button>
                ))}
              </React.Fragment>
            ))}
          </nav>
        </aside>

        <div {...stylex.props(styles.mainColumn)}>
          <header {...stylex.props(styles.topBar)}>
            <div {...stylex.props(styles.topBarTitleGroup)}>
              <h2 {...stylex.props(styles.topBarTitle)}>{pageHeading.title}</h2>
              <span {...stylex.props(styles.topBarSub)}>{pageHeading.subtitle}</span>
            </div>

            <div {...stylex.props(styles.toolbarControls)}>
              <div {...stylex.props(styles.controlGroup)} role="group" aria-label="Viewport width">
                <button
                  type="button"
                  onClick={() => setViewport('full')}
                  aria-pressed={viewport === 'full'}
                  {...stylex.props(
                    styles.controlButton,
                    viewport === 'full' && styles.controlButtonActive
                  )}
                >
                  <Monitor size={14} />
                  Full
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('tablet')}
                  aria-pressed={viewport === 'tablet'}
                  {...stylex.props(
                    styles.controlButton,
                    viewport === 'tablet' && styles.controlButtonActive
                  )}
                >
                  <Tablet size={14} />
                  768px
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  aria-pressed={viewport === 'mobile'}
                  {...stylex.props(
                    styles.controlButton,
                    viewport === 'mobile' && styles.controlButtonActive
                  )}
                >
                  <Smartphone size={14} />
                  390px
                </button>
              </div>

              <div {...stylex.props(styles.controlGroup)} role="group" aria-label="Color scheme">
                <button
                  type="button"
                  onClick={() => setScheme('system')}
                  aria-pressed={scheme === 'system'}
                  {...stylex.props(
                    styles.controlButton,
                    scheme === 'system' && styles.controlButtonActive
                  )}
                >
                  <Monitor size={14} />
                  System ({systemPrefersDark ? 'Dark' : 'Light'})
                </button>
                <button
                  type="button"
                  onClick={() => setScheme('light')}
                  aria-pressed={scheme === 'light'}
                  {...stylex.props(
                    styles.controlButton,
                    scheme === 'light' && styles.controlButtonActive
                  )}
                >
                  <Sun size={14} />
                  Light
                </button>
                <button
                  type="button"
                  onClick={() => setScheme('dark')}
                  aria-pressed={scheme === 'dark'}
                  {...stylex.props(
                    styles.controlButton,
                    scheme === 'dark' && styles.controlButtonActive
                  )}
                >
                  <Moon size={14} />
                  Dark
                </button>
              </div>
            </div>
          </header>

          <main {...stylex.props(styles.canvas)}>
            <div
              {...stylex.props(
                styles.stage,
                viewport === 'tablet' && styles.stageTablet,
                viewport === 'mobile' && styles.stageMobile
              )}
            >
              {activeView === 'tokens' && <TokensView />}
              {activeView === 'sandbox' && <SandboxView />}

              {activeView === 'all' &&
                (filteredDemos.length > 0 ? (
                  filteredDemos.map(({ meta, Component }) => (
                    <DemoSection
                      key={meta.id}
                      id={meta.id}
                      title={meta.title}
                      category={meta.category}
                      description={meta.description}
                    >
                      <Component />
                    </DemoSection>
                  ))
                ) : (
                  <p {...stylex.props(styles.emptyState)}>
                    No components match &ldquo;{query}&rdquo;.
                  </p>
                ))}

              {selectedDemo && (
                <DemoSection
                  id={selectedDemo.meta.id}
                  title={selectedDemo.meta.title}
                  category={selectedDemo.meta.category}
                  description={selectedDemo.meta.description}
                >
                  <selectedDemo.Component />
                </DemoSection>
              )}
            </div>
          </main>
        </div>
      </div>

      <Toaster />
    </Tooltip.Provider>
  );
}
