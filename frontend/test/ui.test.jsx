import { describe, expect, test } from 'vitest';
import { renderToStaticMarkup as html } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import Button from '../src/components/ui/Button';
import { Input, Select, Textarea } from '../src/components/ui/Field';
import Modal from '../src/components/ui/Modal';
import Pagination from '../src/components/ui/Pagination';

describe('shared components', () => {
  test('Button does not submit forms unless asked, and keeps classes', () => {
    expect(html(<Button>Go</Button>)).toBe('<button type="button" class="app-btn-primary">Go</button>');
    expect(html(<Button type="submit" variant="secondary" className="w-full">Go</Button>)).toBe(
      '<button type="submit" class="app-btn-secondary w-full">Go</button>'
    );
  });

  test('Button with `to` is a link', () => {
    const out = html(<MemoryRouter><Button to="/pricing">Plans</Button></MemoryRouter>);
    expect(out).toContain('href="/pricing"');
    expect(out).toContain('class="app-btn-primary"');
  });

  test('form fields add the shared class', () => {
    expect(html(<Input className="text-sm" />)).toBe('<input class="app-input text-sm"/>');
    expect(html(<Textarea />)).toContain('class="app-input"');
    expect(html(<Select />)).toContain('class="app-input"');
  });

  test('Modal is a labelled dialog', () => {
    const out = html(<Modal animated={false} label="Hello" className="max-w-sm">Body</Modal>);
    expect(out).toContain('role="dialog"');
    expect(out).toContain('aria-modal="true"');
    expect(out).toContain('aria-label="Hello"');
    expect(out).toContain('max-w-sm');
  });

  test('Pagination hides for one page and disables the ends', () => {
    expect(html(<Pagination page={1} totalPages={1} onChange={() => {}} />)).toBe('');
    const out = html(<Pagination page={1} totalPages={3} onChange={() => {}} />);
    expect(out).toMatch(/<button[^>]*disabled=""[^>]*>Prev/);
    expect(out).not.toMatch(/<button[^>]*disabled=""[^>]*>Next/);
  });
});
