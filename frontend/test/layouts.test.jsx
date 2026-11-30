import { createHash } from 'node:crypto';
import { describe, expect, test } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { renderLayout } from '../src/components/resume/ResumeLayouts';
import { REGIONAL_LAYOUT_MAP } from '../src/components/resume/RegionalResumeLayouts';
import { SAMPLE_RESUME } from '../src/data/sampleResume';

// Every layout name renderLayout understands (fixed, so a dropped case fails).
const NAMES = ['sidebar', 'sidebar-wide', 'sidebar-right', 'sidebar-accent', 'dual-column', 'timeline', 'cards', 'split-top', 'metro', 'banner-photo', 'header-photo-split', 'boxed-sections', 'magazine', 'stripe', 'diagonal-header', 'narrow-right', 'infographic', 'minimal', 'modern-header', 'bold', 'elegant', 'corporate', 'tech', 'accent', 'topbar', 'topbar-footer', 'header-band', 'footer-bar', 'double-header', 'centered-hero', 'frame-border', 'ribbon-left', 'rule-sections', 'contact-strip', 'sidebar-footer', 'asymmetric', 'compact-pro', 'split-half', 'newspaper', 'swiss', 'executive-dark', 'horizontal-sidebar', 'polaroid', 'margin-column', 'mosaic-header', 'academic', 'retro', 'wave-header', 'stacked-bands', 'quote-hero', 'zigzag', 'numbered-sections', 'sidebar-bottom', 'circle-badges', 'legal-formal', 'portfolio-grid', 'diagonal-split', 'circular-header', 'tab-sections', 'column-trio', 'hex-photo', 'sidebar-duo', 'neon-terminal'];

const style = { primary: '#123456', secondary: '#654321', bg: '#ffffff', font: 'Inter', sectionLabels: {} };
const full = { ...SAMPLE_RESUME, personal: { ...SAMPLE_RESUME.personal, photo: '/uploads/p.webp' } };
const empty = { personal: {} };

const digest = (layout, resume) =>
  createHash('sha256')
    .update(renderToStaticMarkup(renderLayout(layout, { resume, style, variant: 'default' })))
    .digest('hex')
    .slice(0, 16);

// A changed digest means a template's markup changed. Update the snapshot
// (vitest -u) only when that change is intended.
describe('resume layouts', () => {
  test.each([...NAMES, ...Object.keys(REGIONAL_LAYOUT_MAP), 'unknown-falls-back'])('%s renders as before', (layout) => {
    expect([digest(layout, full), digest(layout, empty)]).toMatchSnapshot();
  });
});
