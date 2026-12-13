/**
 * @doc Theme
 *
 * Wraps a part of the page — usually all of it, from the prefab every page of the site starts
 * from — and gives every block inside the colours, fonts and corner radius of the active theme, as
 * CSS variables. One theme block holds one or more themes (light and dark, say) over one set of
 * variables: it names the default, follows the reader's system if told to, and remembers the
 * reader's own pick in their browser. It draws no box of its own, only its children show. A
 * {@link themeSwitch} inside lets the reader change it.
 */

/**
 * @topic Variables and roles
 *
 * Every variable lands on the theme's element as `--theme-<key>`, read by a style as
 * `var(--theme-<key>)`; the styler offers them by name. Eleven keys are roles the kit's blocks
 * read on their own: `background`, `text`, `muted`, `muted-text`, `primary`, `primary-text`,
 * `accent`, `border`, `radius`, `font-body`, `font-heading`. A {@link button}'s fill is `primary`,
 * a {@link card}'s frame is `border` and its corners `radius`, a {@link heading} takes
 * `font-heading`. A role removed from the variables leaves the blocks with the kit's own look for
 * it. Variables of the site's own — a brand colour, a second accent — are for the author's styles.
 * A font variable marked `google` is fetched from Google Fonts by its family name; the page's head
 * gets the link.
 */

/**
 * @topic Which theme is on
 *
 * `defaultTheme` is on when nothing else decides. With `followSystem`, the reader's system — light
 * or dark — picks the theme of that scheme instead, where there is one. A pick made through a theme
 * switch wins over both and is kept in the reader's browser under `storageKey`; the same name on
 * every page shares one pick, and a short script in the head applies it before the page paints, so
 * nothing flashes. With `paintPage` on the page's own background and the browser's controls follow
 * the theme too; off, only the blocks inside do.
 */

/**
 * @topic In the editor
 *
 * The canvas gets a control among its tools to look at the page in any of the theme's themes — the
 * author's view, never kept for readers; it appears once the block holds two themes or more. The
 * form has two halves: the themes as tabs, each with its name, light or dark and the default mark,
 * and the variables with their value in the theme picked. A new theme starts as a copy of the one
 * on screen.
 */

/**
 * @pitfall Names the theme cannot render
 *
 * Theme ids, variable keys and the storage name are lowercase letters, digits and dashes, starting
 * with a letter, 32 characters at most. A theme or a variable with another name is dropped from
 * the page silently; a `defaultTheme` naming no theme falls back to the first; a block whose themes
 * are all dropped renders no theme at all, and the blocks show the kit's own look. Values are plain
 * CSS: a colour as `#rrggbb`, a font as its family name alone.
 */

import { useMemo } from 'react';
import { defineComponentSide, PALETTE_PREVIEW, useChildren, usePreviewType, useSettings } from '@mosetta/react';
import { ThemeProvider, cleanThemeSettings, defaultThemeSettings } from '@mosetta/ui/theme';
import { IThemeSettings } from './themeCommon';
import './theme.styles.css';
import './themePreview.styles.css';

function ThemeSpecimen({ settings }: { readonly settings: IThemeSettings }) {
  const active = settings.themes.find((t) => t.id === settings.defaultTheme) ?? settings.themes[0];
  const themeCount = settings.themes.length;
  const varCount = settings.variables.length;
  return (
    <div className="ui-theme-specimen">
      <div className="ui-theme-specimen__header">
        <span className="ui-theme-specimen__title">{`Theme · ${active?.label ?? 'Default'}`}</span>
        <span className="ui-theme-specimen__meta">{`${themeCount} ${themeCount === 1 ? 'theme' : 'themes'} · ${varCount} tokens`}</span>
      </div>
      <div className="ui-theme-specimen__swatches"
           aria-hidden="true">
        <span className="ui-theme-specimen__swatch ui-theme-specimen__swatch--bg" />
        <span className="ui-theme-specimen__swatch ui-theme-specimen__swatch--primary" />
        <span className="ui-theme-specimen__swatch ui-theme-specimen__swatch--accent" />
        <span className="ui-theme-specimen__swatch ui-theme-specimen__swatch--muted" />
      </div>
      <p className="ui-theme-specimen__desc">Provides colours, fonts and corner radius to nested blocks.</p>
    </div>
  );
}

export default defineComponentSide<IThemeSettings>({
  Component() {
    const raw = useSettings<IThemeSettings>();
    const children = useChildren({ max: 'many' });
    const rawKey = JSON.stringify(raw);
    const settings = useMemo(() => cleanThemeSettings(raw) ?? defaultThemeSettings(), [rawKey]);

    const inEditor = usePreviewType() === PALETTE_PREVIEW;
    const empty = !children || (Array.isArray(children) && children.length === 0);
    return (
      <ThemeProvider className="ui-theme"
                     settings={settings}>
        {inEditor && empty ? <ThemeSpecimen settings={settings} /> : children}
      </ThemeProvider>
    );
  },
  // the canvas offers the author a pick of theme among its tools (the editor facet's `chrome`)
  editorChrome: true,
  defaultSettings() {
    return defaultThemeSettings();
  },
});
