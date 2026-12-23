import { useState } from 'react';
import type { ReactElement } from 'react';
import { defineComponentSide, useAddToHead, useIsPreviewMode, useSettings, useStyler } from '@mosetta/react';
import { PlatformTheme, ThemeToggle, usePlatformTheme } from '@mosetta/ui';
import '@mosetta/ui/base.css';
import '@mosetta/ui/platform-theme.css';
import './uiKitShowcase.styles.css';

export interface IUiKitShowcaseSettings {
  readonly cabinetOrigin?: string;
  readonly docsOrigin?: string;
  readonly projectOrigin?: string;
}

const DEFAULT_SETTINGS: Required<IUiKitShowcaseSettings> = {
  cabinetOrigin: 'https://platform.mosetta.link',
  docsOrigin: 'https://docs.mosetta.dev',
  projectOrigin: 'https://ui-kit.mosetta.link',
};

type TDensity = 'comfortable' | 'compact';
type TTone = 'neutral' | 'accent';

const BLOCK_PILLS = [
  'Heading',
  'Text',
  'Button',
  'Link',
  'Card',
  'Section',
  'Columns',
  'Stack',
  'Table',
  'Image',
  'Video',
  'Dock',
  'Theme',
] as const;

const TABLE_ROWS = [
  { block: 'Section', role: 'Layout container', size: 'wide' },
  { block: 'Card', role: 'Grouped surface', size: 'card' },
  { block: 'Button', role: 'Primary / secondary CTA', size: 'compact' },
  { block: 'Table', role: 'Structured tabular data', size: 'wide' },
  { block: 'Heading', role: 'Semantic H1–H6 scale', size: 'compact' },
] as const;

const HIGHLIGHTS = [
  {
    title: 'Everyday Page Blocks',
    body: 'Compose full marketing and documentation pages from headings, rich text, sections, columns, cards, media, lists, and tables.',
  },
  {
    title: 'Theme-Aware Surfaces',
    body: 'Every tile inherits NovaContour CSS tokens and switches cleanly between light, dark, and custom site themes without hardcoded colors.',
  },
  {
    title: 'Typed Settings & Styler',
    body: 'Each block declares strict Zod settings and styler parts so authors can adjust layout safely inside the visual Workbench.',
  },
  {
    title: 'Dockable Workspaces',
    body: 'Ship multi-pane dashboards and tabbed tools using the included Dock block backed by Dockview with persistent panel state.',
  },
] as const;

function installHrefOf(cabinetOrigin: string, projectOrigin: string): string {
  const from = typeof window !== 'undefined' && /^https?:$/.test(window.location.protocol)
    ? window.location.origin
    : projectOrigin;
  const base = cabinetOrigin.replace(/\/+$/, '');
  return `${base}/install?${new URLSearchParams({ from, palette: '@mosetta/ui-kit-react' }).toString()}`;
}

function UiKitInteractivePreview(): ReactElement {
  const [density, setDensity] = useState<TDensity>('comfortable');
  const [tone, setTone] = useState<TTone>('neutral');
  const [clicks, setClicks] = useState(0);

  const sectionClass = [
    'uksc-preview-section',
    density === 'compact' ? 'uksc-preview-section--compact' : '',
    tone === 'accent' ? 'uksc-preview-section--accent' : '',
  ].filter(Boolean).join(' ');

  return (
    <section className="uksc-studio"
             aria-label="Interactive UI kit preview"
             data-test-id="ui-kit-showcase-preview">
      <div className="uksc-studio__bar">
        <span className="uksc-studio__badge">@mosetta/ui-kit-react · Section · Heading · Card · Button · Table</span>
        <div className="uksc-studio__controls">
          <div className="uksc-tabs"
               role="group"
               aria-label="Density">
            {(['comfortable', 'compact'] as const).map((next) => (
              <button key={next}
                      type="button"
                      className={`uksc-tab${density === next ? ' uksc-tab--active' : ''}`}
                      data-test-id={`ui-kit-density-${next}`}
                      onClick={() => setDensity(next)}>
                {next === 'comfortable' ? 'Comfortable' : 'Compact'}
              </button>
            ))}
          </div>
          <div className="uksc-tabs"
               role="group"
               aria-label="Section tone">
            {(['neutral', 'accent'] as const).map((next) => (
              <button key={next}
                      type="button"
                      className={`uksc-tab${tone === next ? ' uksc-tab--active' : ''}`}
                      data-test-id={`ui-kit-tone-${next}`}
                      onClick={() => setTone(next)}>
                {next === 'neutral' ? 'Neutral surface' : 'Accent surface'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={sectionClass}
           data-density={density}
           data-tone={tone}>
        <div className="uksc-preview-heading-row">
          <h2 className="uksc-preview-heading">Section &amp; Heading specimen</h2>
          <span className="uksc-studio__badge">density: {density} · tone: {tone}</span>
        </div>

        <div className="uksc-preview-grid">
          <article className="uksc-preview-card">
            <h3 className="uksc-preview-card__title">Button block</h3>
            <p className="uksc-preview-card__body">
              Supports primary, outline, and subtle variants with keyboard focus states.
            </p>
            <div className="uksc-preview-buttons">
              <button type="button"
                      className="uksc-sample-btn uksc-sample-btn--solid"
                      data-test-id="ui-kit-sample-button"
                      onClick={() => setClicks((count) => count + 1)}>
                Primary action ({clicks})
              </button>
              <button type="button"
                      className="uksc-sample-btn"
                      onClick={() => setClicks(0)}>
                Reset
              </button>
              <span className="uksc-sample-btn uksc-sample-btn--subtle">Subtle</span>
            </div>
          </article>

          <article className="uksc-preview-card">
            <h3 className="uksc-preview-card__title">Card block</h3>
            <p className="uksc-preview-card__body">
              Groups a heading, body copy, and child tiles inside a theme-aware container that adapts to
              your site palette automatically.
            </p>
          </article>
        </div>

        <div className="uksc-table-wrap">
          <table className="uksc-table"
                 aria-label="Core UI kit blocks">
            <thead>
              <tr>
                <th>Block</th>
                <th>Purpose</th>
                <th>Preview stage</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_ROWS.map((row) => (
                <tr key={row.block}>
                  <td><strong>{row.block}</strong></td>
                  <td>{row.role}</td>
                  <td>{row.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default defineComponentSide<IUiKitShowcaseSettings>({
  private: true,
  Component() {
    const styler = useStyler();
    const settings = useSettings<IUiKitShowcaseSettings>();
    const addToHead = useAddToHead();
    const isPreview = useIsPreviewMode();
    const { theme, toggleTheme } = usePlatformTheme({
      defaultTheme: 'dark',
      scope: 'site',
      storageKey: 'mosetta.site.ui-kit.theme',
      isolated: isPreview || undefined,
    });

    if (!isPreview) {
      addToHead('nc-theme-boot', 'script', {}, PlatformTheme.bootstrapScript({
        defaultTheme: 'dark',
        scope: 'site',
        storageKey: 'mosetta.site.ui-kit.theme',
      }));
    }

    const cabinetOrigin = settings.cabinetOrigin || DEFAULT_SETTINGS.cabinetOrigin;
    const docsOrigin = settings.docsOrigin || DEFAULT_SETTINGS.docsOrigin;
    const projectOrigin = settings.projectOrigin || DEFAULT_SETTINGS.projectOrigin;
    const installHref = installHrefOf(cabinetOrigin, projectOrigin);

    return (
      <div {...styler.part('root')}
           className="dui-root uksc-page"
           data-theme={theme}
           data-test-id="ui-kit-showcase">
        <header className="uksc-topbar">
          <div className="uksc-topbar__inner">
            <a className="uksc-brand"
               href="#top">
              <span className="uksc-brand__mark"
                    aria-hidden="true">M</span>
              <span>Mosetta UI Kit</span>
              <span className="uksc-brand__tag">@mosetta/ui-kit-react</span>
            </a>
            <nav className="uksc-nav"
                 aria-label="UI kit showcase navigation">
              <a className="uksc-nav__link"
                 href={cabinetOrigin}
                 rel="noreferrer">Cabinet</a>
              <a className="uksc-nav__link"
                 href={docsOrigin}
                 rel="noreferrer">Docs</a>
              <ThemeToggle theme={theme}
                           onToggle={toggleTheme}
                           testId="ui-kit-showcase-theme-toggle" />
            </nav>
          </div>
        </header>

        <main id="top"
              className="uksc-main">
          <section className="uksc-hero">
            <span className="uksc-eyebrow">Official Mosetta Palette · Base Component Kit</span>
            <h1 className="uksc-title">Declarative React blocks for every Mosetta page.</h1>
            <p className="uksc-lead">
              Build structured layouts with headings, cards, sections, columns, tables, buttons, media,
              site themes, and dockable workspaces — all styled with semantic NovaContour tokens.
            </p>
            <div className="uksc-actions">
              <a className="uksc-btn uksc-btn--primary"
                 data-test-id="palette-showcase-install"
                 href={installHref}>Connect to my site</a>
              <a className="uksc-btn uksc-btn--ghost"
                 href={docsOrigin}
                 rel="noreferrer">Read documentation</a>
            </div>
            <ul className="uksc-pills"
                aria-label="Included UI kit blocks">
              {BLOCK_PILLS.map((block) => (
                <li key={block}
                    className="uksc-pill">{block}</li>
              ))}
            </ul>
          </section>

          <UiKitInteractivePreview />

          <section className="uksc-grid"
                   aria-label="Key capabilities">
            {HIGHLIGHTS.map((item) => (
              <article key={item.title}
                       className="uksc-card">
                <h2 className="uksc-card__title">{item.title}</h2>
                <p className="uksc-card__body">{item.body}</p>
              </article>
            ))}
          </section>

          <footer className="uksc-footer">
            <span>@mosetta/ui-kit-react · Published from its own independent project catalog</span>
            <a className="uksc-nav__link"
               href={installHref}>Connect via Install Deep-link</a>
          </footer>
        </main>
      </div>
    );
  },
  defaultSettings() {
    return DEFAULT_SETTINGS;
  },
});
