import { Sections, getContacts, getContactEntries } from './resumeSections';
import { renderRegionalLayout, REGIONAL_LAYOUT_MAP } from './RegionalResumeLayouts';
import {
  SidebarLeftLayout,
  SidebarRightLayout,
  SidebarAccentLayout,
  DualColumnLayout,
  NarrowRightLayout,
  SidebarFooterLayout,
  AsymmetricLayout,
  SplitHalfLayout,
  HorizontalSidebarLayout,
  MarginColumnLayout,
  SidebarBottomLayout,
  ColumnTrioLayout,
  SidebarDuoLayout,
} from './layouts/sidebarLayouts';
import {
  TimelineLayout,
  CardsLayout,
  BoxedSectionsLayout,
  StripeLayout,
  InfographicLayout,
  RuleSectionsLayout,
  StackedBandsLayout,
  ZigzagLayout,
  NumberedSectionsLayout,
  CircleBadgesLayout,
  PortfolioGridLayout,
  TabSectionsLayout,
} from './layouts/sectionLayouts';
import {
  SplitTopLayout,
  BannerPhotoLayout,
  HeaderPhotoSplitLayout,
  MagazineLayout,
  DiagonalHeaderLayout,
  TopbarLayout,
  TopbarFooterLayout,
  HeaderBandLayout,
  FooterBarLayout,
  DoubleHeaderLayout,
  CenteredHeroLayout,
  ContactStripLayout,
  ExecutiveDarkLayout,
  PolaroidLayout,
  MosaicHeaderLayout,
  WaveHeaderLayout,
  QuoteHeroLayout,
  DiagonalSplitLayout,
  CircularHeaderLayout,
  HexPhotoLayout,
} from './layouts/headerLayouts';
import {
  MetroLayout,
  FrameBorderLayout,
  RibbonLeftLayout,
  CompactProLayout,
  NewspaperLayout,
  SwissLayout,
  AcademicLayout,
  RetroLayout,
  LegalFormalLayout,
  NeonTerminalLayout,
  ClassicLayout,
} from './layouts/styledLayouts';

export const renderLayout = (layout, props) => {
  const { resume, style, variant } = props;
  if (REGIONAL_LAYOUT_MAP[layout]) {
    return renderRegionalLayout(layout, props);
  }
  switch (layout) {
    case 'sidebar':
      return <SidebarLeftLayout {...props} />;
    case 'sidebar-wide':
      return <SidebarLeftLayout {...props} wide />;
    case 'sidebar-right':
      return <SidebarRightLayout {...props} />;
    case 'sidebar-accent':
      return <SidebarAccentLayout {...props} />;
    case 'dual-column':
      return <DualColumnLayout {...props} />;
    case 'timeline':
      return <TimelineLayout {...props} />;
    case 'cards':
      return <CardsLayout {...props} />;
    case 'split-top':
      return <SplitTopLayout {...props} />;
    case 'metro':
      return <MetroLayout {...props} />;
    case 'banner-photo':
      return <BannerPhotoLayout {...props} />;
    case 'header-photo-split':
      return <HeaderPhotoSplitLayout {...props} />;
    case 'boxed-sections':
      return <BoxedSectionsLayout {...props} />;
    case 'magazine':
      return <MagazineLayout {...props} />;
    case 'stripe':
      return <StripeLayout {...props} />;
    case 'diagonal-header':
      return <DiagonalHeaderLayout {...props} />;
    case 'narrow-right':
      return <NarrowRightLayout {...props} />;
    case 'infographic':
      return <InfographicLayout {...props} />;
    case 'minimal':
      return (
        <div className="p-8 text-center" style={{ background: style.bg, fontSize: '11px' }}>
          <h1 className="text-3xl font-light text-gray-900">{resume.personal?.fullName || 'Your Name'}</h1>
          <p className="text-gray-500 mt-1">{resume.personal?.jobTitle}</p>
          <p className="text-gray-400 text-[10px] mt-2">{getContacts(resume.personal).join(' · ')}</p>
          <div className="mt-8 text-left">
            <Sections resume={resume} style={style} variant="minimal" />
          </div>
        </div>
      );
    case 'modern-header':
      return (
        <div style={{ background: style.bg, fontSize: '11px' }}>
          <div className="p-8 text-white" style={{ background: style.primary }}>
            <h1 className="text-2xl font-bold">{resume.personal?.fullName || 'Your Name'}</h1>
            <p className="opacity-90">{resume.personal?.jobTitle}</p>
            <p className="opacity-75 text-[10px] mt-2">{getContacts(resume.personal).join(' · ')}</p>
          </div>
          <div className="p-8"><Sections resume={resume} style={style} variant={variant} /></div>
        </div>
      );
    case 'bold':
      return (
        <div style={{ background: style.bg, fontSize: '11px' }}>
          <div className="p-8 text-white" style={{ background: style.primary }}>
            <h1 className="text-3xl font-black">{resume.personal?.fullName || 'Your Name'}</h1>
            <p className="text-lg opacity-90">{resume.personal?.jobTitle}</p>
            <p className="opacity-75 text-[10px] mt-2">{getContacts(resume.personal).join(' · ')}</p>
          </div>
          <div className="p-8"><Sections resume={resume} style={style} variant={variant} /></div>
        </div>
      );
    case 'elegant':
      return (
        <div className="p-8" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
          <div className="text-center border-b border-gray-200 pb-4 mb-6">
            <h1 className="text-3xl" style={{ color: style.primary }}>{resume.personal?.fullName || 'Your Name'}</h1>
            <p className="italic text-gray-600 mt-1">{resume.personal?.jobTitle}</p>
            <p className="text-gray-400 text-[10px] mt-2">{getContacts(resume.personal).join(' · ')}</p>
          </div>
          <Sections resume={resume} style={style} variant="elegant" />
        </div>
      );
    case 'corporate':
      return (
        <div className="p-8" style={{ background: style.bg, fontSize: '11px' }}>
          <div className="flex justify-between border-b-2 border-gray-900 pb-3 mb-5">
            <div>
              <h1 className="text-xl font-bold">{resume.personal?.fullName || 'Your Name'}</h1>
              <p className="text-sm text-gray-600">{resume.personal?.jobTitle}</p>
            </div>
            <div className="text-[10px] text-gray-500 text-right">
              {getContactEntries(resume.personal).map((c) => <div key={c.type}>{c.value}</div>)}
            </div>
          </div>
          <Sections resume={resume} style={style} variant="default" />
        </div>
      );
    case 'tech':
      return (
        <div className="p-8 font-mono" style={{ background: style.bg, fontSize: '11px' }}>
          <h1 className="text-xl font-bold mb-1" style={{ color: style.primary }}>{'>'} {resume.personal?.fullName || 'Your Name'}</h1>
          <p className="text-gray-500 text-xs mb-1">// {resume.personal?.jobTitle}</p>
          <p className="text-gray-400 text-[10px] mb-4">// {getContacts(resume.personal).join(' · ')}</p>
          <Sections resume={resume} style={style} variant="minimal" />
        </div>
      );
    case 'accent':
      return (
        <div className="p-8 flex gap-4" style={{ background: style.bg, fontSize: '11px' }}>
          <div className="w-1.5 rounded-full shrink-0" style={{ background: style.primary }} />
          <div className="flex-1">
            <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{resume.personal?.fullName || 'Your Name'}</h1>
            <p className="text-gray-600">{resume.personal?.jobTitle}</p>
            <p className="text-gray-400 text-[10px] mt-1 mb-4">{getContacts(resume.personal).join(' · ')}</p>
            <Sections resume={resume} style={style} variant="default" />
          </div>
        </div>
      );
    case 'topbar':
      return <TopbarLayout {...props} />;
    case 'topbar-footer':
      return <TopbarFooterLayout {...props} />;
    case 'header-band':
      return <HeaderBandLayout {...props} />;
    case 'footer-bar':
      return <FooterBarLayout {...props} />;
    case 'double-header':
      return <DoubleHeaderLayout {...props} />;
    case 'centered-hero':
      return <CenteredHeroLayout {...props} />;
    case 'frame-border':
      return <FrameBorderLayout {...props} />;
    case 'ribbon-left':
      return <RibbonLeftLayout {...props} />;
    case 'rule-sections':
      return <RuleSectionsLayout {...props} />;
    case 'contact-strip':
      return <ContactStripLayout {...props} />;
    case 'sidebar-footer':
      return <SidebarFooterLayout {...props} />;
    case 'asymmetric':
      return <AsymmetricLayout {...props} />;
    case 'compact-pro':
      return <CompactProLayout {...props} />;
    case 'split-half':
      return <SplitHalfLayout {...props} />;
    case 'newspaper':
      return <NewspaperLayout {...props} />;
    case 'swiss':
      return <SwissLayout {...props} />;
    case 'executive-dark':
      return <ExecutiveDarkLayout {...props} />;
    case 'horizontal-sidebar':
      return <HorizontalSidebarLayout {...props} />;
    case 'polaroid':
      return <PolaroidLayout {...props} />;
    case 'margin-column':
      return <MarginColumnLayout {...props} />;
    case 'mosaic-header':
      return <MosaicHeaderLayout {...props} />;
    case 'academic':
      return <AcademicLayout {...props} />;
    case 'retro':
      return <RetroLayout {...props} />;
    case 'wave-header':
      return <WaveHeaderLayout {...props} />;
    case 'stacked-bands':
      return <StackedBandsLayout {...props} />;
    case 'quote-hero':
      return <QuoteHeroLayout {...props} />;
    case 'zigzag':
      return <ZigzagLayout {...props} />;
    case 'numbered-sections':
      return <NumberedSectionsLayout {...props} />;
    case 'sidebar-bottom':
      return <SidebarBottomLayout {...props} />;
    case 'circle-badges':
      return <CircleBadgesLayout {...props} />;
    case 'legal-formal':
      return <LegalFormalLayout {...props} />;
    case 'portfolio-grid':
      return <PortfolioGridLayout {...props} />;
    case 'diagonal-split':
      return <DiagonalSplitLayout {...props} />;
    case 'circular-header':
      return <CircularHeaderLayout {...props} />;
    case 'tab-sections':
      return <TabSectionsLayout {...props} />;
    case 'column-trio':
      return <ColumnTrioLayout {...props} />;
    case 'hex-photo':
      return <HexPhotoLayout {...props} />;
    case 'sidebar-duo':
      return <SidebarDuoLayout {...props} />;
    case 'neon-terminal':
      return <NeonTerminalLayout {...props} />;
    default:
      return <ClassicLayout resume={resume} style={style} variant={variant} />;
  }
};
