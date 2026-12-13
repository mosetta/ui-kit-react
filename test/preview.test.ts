import { globSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineComponentSide, type IComponentSide } from '@mosetta/react';
import { renderTile } from '@mosetta/testing';
import { describe, expect, it, vi } from 'vitest';

const panel = defineComponentSide<Record<string, unknown>>({
  Component: () => 'Panel content',
  defaultSettings: () => ({}),
});
const components = globSync('tiles/**/*.component.tsx').sort();

describe('Tile previews', () => {
  it('discovers the palette', () => {
    expect(components.length).toBeGreaterThanOrEqual(19);
  });

  for (const file of components) {
    const name = basename(file, '.component.tsx');
    it.each(['palette', true] as const)(name + ' renders offline in preview %s', async (previewMode) => {
      const { default: tile } = await import(pathToFileURL(resolve(file)).href) as { default: IComponentSide<Record<string, unknown>> };
      const fetch = vi.fn().mockRejectedValue(new Error('Unexpected request in preview'));
      vi.stubGlobal('fetch', fetch);
      // jsdom has no layout engine. Dockview observes size changes after mounting.
      if (name === 'dock') vi.stubGlobal('ResizeObserver', class {
        observe() {}
        unobserve() {}
        disconnect() {}
      });
      const errors = vi.spyOn(console, 'error');
      try {
        await using view = await renderTile(tile, {
          previewMode,
          reference: '@preview/kit@0.0.1/' + name,
          ...(name === 'dock' ? {
            settings: { panels: [{ id: 'tab', child: 'body', title: 'Preview', dock: 'center' }] },
            children: [{ id: 'body', tile: panel }],
          } : {}),
        });
        await view.flush(6);
        expect(errors).not.toHaveBeenCalled();
        expect(fetch).not.toHaveBeenCalled();
        expect(view.actionCalls).toEqual([]);
        if (name === 'dock') expect(view.text()).toContain('Panel content');
        // The theme tile is headless on a page, but still needs a visible specimen.
        if (previewMode === true && name === 'theme') return;
        expect(view.text().trim() || view.query('img, video, svg, canvas, iframe, input, textarea, button, hr')).toBeTruthy();
      } finally {
        errors.mockRestore();
        vi.unstubAllGlobals();
      }
    });
  }
});
