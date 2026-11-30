import { describe, expect, test } from 'vitest';
import { renderToStaticMarkup as html } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import MediaCard from '../src/components/common/MediaCard';
import MoreMenu from '../src/components/ui/MoreMenu';
import SaveStatus from '../src/components/builder/SaveStatus';

// MediaCard reads matchMedia on first render.
globalThis.window = { matchMedia: () => ({ matches: true }) };

describe('editor and card UI', () => {
  test('a card shows its title and details without hovering', () => {
    const out = html(
      <MemoryRouter>
        <MediaCard title="My CV" meta={['Updated today']} actions={[{ icon: Pencil, label: 'Edit', to: '/x' }]} />
      </MemoryRouter>
    );
    expect(out).toMatch(/<h3[^>]*>My CV<\/h3>/);
    expect(out).toContain('Updated today');
  });

  test('a card without a title is still named', () => {
    expect(html(<MediaCard title="" />)).toContain('Untitled');
  });

  test('MoreMenu starts closed', () => {
    const out = html(<MoreMenu items={[{ label: 'Share link', icon: Pencil, onClick: () => {} }]} />);
    expect(out).toContain('aria-expanded="false"');
    expect(out).not.toContain('Share link');
  });

  test('SaveStatus reports saving and failure', () => {
    expect(html(<SaveStatus saving />)).toContain('Saving...');
    expect(html(<SaveStatus error />)).toContain('Save failed');
  });
});
