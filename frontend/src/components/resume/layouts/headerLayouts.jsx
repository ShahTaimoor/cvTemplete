import { Sections, getContacts, getContactEntries, resumeWithoutSkills } from '../resumeSections';
import { getThemedFrameBg, getThemedMutedBandStyle } from '../../../utils/resumeThemeUtils';

/* ─── Split top header ─── */
export const SplitTopLayout = ({ resume, style }) => {
  const p = resume.personal || {};

  return (
    <div style={{ fontSize: '11px' }}>
      <div className="grid grid-cols-2 min-h-[140px]">
        <div className="p-8 flex flex-col justify-center text-white" style={{ background: style.primary }}>
          <h1 className="text-3xl font-black leading-none">{p.fullName || 'Your Name'}</h1>
          <p className="text-lg mt-2 opacity-90">{p.jobTitle || 'Job Title'}</p>
        </div>
        <div className="p-8 flex flex-col justify-center" style={{ background: style.secondary, color: '#fff' }}>
          {getContactEntries(p).map((c) => (
            <div key={c.type} className="text-[11px] mb-1 opacity-95">{c.value}</div>
          ))}
        </div>
      </div>
      <div className="p-8" style={{ background: style.bg }}>
        <Sections resume={resume} style={style} variant="default" />
      </div>
    </div>
  );
};

/* ─── Full-width banner header with photo ─── */
export const BannerPhotoLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  return (
    <div style={{ background: style.bg, fontSize: '11px' }}>
      <div
        className="relative min-h-[160px] flex items-end p-8 text-white overflow-hidden"
        style={{
          background: p.photo
            ? `linear-gradient(135deg, ${style.primary}dd, ${style.secondary}ee), url(${p.photo}) center/cover`
            : `linear-gradient(135deg, ${style.primary}, ${style.secondary})`,
        }}
      >
        <div>
          <h1 className="text-3xl font-bold drop-shadow">{p.fullName || 'Your Name'}</h1>
          <p className="text-lg opacity-95 mt-1">{p.jobTitle || 'Job Title'}</p>
          <p className="text-[10px] mt-2 opacity-90">{getContacts(p).join(' · ')}</p>
        </div>
      </div>
      <div className="p-8">
        <Sections resume={resume} style={style} variant="pill" />
      </div>
    </div>
  );
};

/* ─── Photo left + info right header row ─── */
export const HeaderPhotoSplitLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  return (
    <div style={{ background: style.bg, fontSize: '11px' }}>
      <div className="flex border-b-4" style={{ borderColor: style.primary }}>
        <div className="w-[35%] shrink-0">
          {p.photo ? (
            <img src={p.photo} alt="" className="w-full h-44 object-cover" />
          ) : (
            <div className="h-44 flex items-center justify-center text-white text-4xl font-bold" style={{ background: style.primary }}>
              {(p.fullName || 'A')[0]}
            </div>
          )}
        </div>
        <div className="flex-1 p-6 flex flex-col justify-center">
          <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
          <p className="text-base text-gray-600 mt-1">{p.jobTitle || 'Job Title'}</p>
          <div className="mt-3 grid grid-cols-2 gap-1 text-[10px] text-gray-500">
            {getContactEntries(p).map((c) => <span key={c.type}>{c.value}</span>)}
          </div>
        </div>
      </div>
      <div className="p-8">
        <Sections resume={resume} style={style} variant="default" />
      </div>
    </div>
  );
};

/* ─── Magazine asymmetric header ─── */
export const MagazineLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  return (
    <div className="p-8" style={{ background: style.bg, fontSize: '11px' }}>
      <div className="grid grid-cols-5 gap-6 mb-8 pb-6 border-b border-gray-200">
        <div className="col-span-3">
          <h1 className="text-4xl font-black leading-[0.95] tracking-tight" style={{ color: style.primary }}>
            {p.fullName || 'Your Name'}
          </h1>
          <p className="text-lg mt-3 font-medium text-gray-600">{p.jobTitle || 'Job Title'}</p>
        </div>
        <div className="col-span-2 flex flex-col justify-end text-[10px] text-gray-500 space-y-1 border-l-2 pl-4" style={{ borderColor: style.primary }}>
          {getContactEntries(p).map((c) => <div key={c.type}>{c.value}</div>)}
        </div>
      </div>
      {p.photo && (
        <img src={p.photo} alt="" className="w-24 h-24 rounded object-cover float-right ml-4 mb-2 shadow-md" />
      )}
      <Sections resume={resume} style={style} variant="pill" />
    </div>
  );
};

/* ─── Diagonal clip header ─── */
export const DiagonalHeaderLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  return (
    <div style={{ background: style.bg, fontSize: '11px' }}>
      <div className="relative h-36 overflow-hidden">
        <div
          className="absolute inset-0 text-white flex items-center px-10"
          style={{
            background: `linear-gradient(120deg, ${style.primary} 55%, ${style.secondary} 55%)`,
          }}
        >
          <div>
            <h1 className="text-2xl font-bold">{p.fullName || 'Your Name'}</h1>
            <p className="text-sm opacity-90">{p.jobTitle}</p>
          </div>
        </div>
      </div>
      <div className="px-8 py-2 text-[10px] text-gray-500 flex flex-wrap gap-4 border-b">
        {getContactEntries(p).map((c) => <span key={c.type}>{c.value}</span>)}
      </div>
      <div className="p-8">
        <Sections resume={resume} style={style} variant="default" />
      </div>
    </div>
  );
};

/* ─── Top bar header ─── */
export const TopbarLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  const contacts = getContacts(p);
  return (
    <div className="min-h-[297mm] flex flex-col" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div
        className="px-6 py-3 flex flex-wrap justify-between items-center gap-2 text-white text-[10px]"
        style={{ background: style.primary }}
      >
        <span className="font-bold text-sm">{p.fullName || 'Your Name'}</span>
        <span className="opacity-90">{contacts.join(' · ')}</span>
      </div>
      <div className="px-6 py-2 border-b" style={{ borderColor: style.secondary }}>
        <p className="text-sm font-medium" style={{ color: style.secondary }}>{p.jobTitle || 'Job Title'}</p>
      </div>
      <div className="flex-1 px-6 py-5">
        <Sections resume={resume} style={style} variant={variant} />
      </div>
    </div>
  );
};

/* ─── Top bar + footer ─── */
export const TopbarFooterLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  const contacts = getContacts(p);
  return (
    <div className="min-h-[297mm] flex flex-col" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="px-6 py-3 text-white text-[10px]" style={{ background: style.primary }}>
        <div className="flex justify-between flex-wrap gap-2">
          <span className="font-bold text-sm">{p.fullName || 'Your Name'}</span>
          <span>{p.jobTitle}</span>
        </div>
      </div>
      <div className="flex-1 px-6 py-5">
        <Sections resume={resume} style={style} variant={variant} />
      </div>
      <div className="px-6 py-3 text-[9px] text-white text-center" style={{ background: style.secondary }}>
        {contacts.join(' · ')}
      </div>
    </div>
  );
};

/* ─── Header band ─── */
export const HeaderBandLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="px-8 py-10 text-white" style={{ background: style.primary }}>
        <h1 className="text-3xl font-bold">{p.fullName || 'Your Name'}</h1>
        <p className="text-lg opacity-90 mt-1">{p.jobTitle}</p>
        <div className="flex flex-wrap gap-3 mt-3 text-[10px] opacity-80">
          {getContactEntries(p).map((c) => (
            <span key={c.type}>{c.value}</span>
          ))}
        </div>
      </div>
      <div className="px-8 py-6">
        <Sections resume={resume} style={style} variant={variant} />
      </div>
    </div>
  );
};

/* ─── Footer bar ─── */
export const FooterBarLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="min-h-[297mm] flex flex-col" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="px-8 pt-8 pb-4 border-b-2" style={{ borderColor: style.primary }}>
        <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-gray-600">{p.jobTitle}</p>
      </div>
      <div className="flex-1 px-8 py-5">
        <Sections resume={resume} style={style} variant={variant} />
      </div>
      <div
        className="px-8 py-4 flex justify-between text-[10px] text-white"
        style={{ background: style.primary }}
      >
        {getContactEntries(p).map((c) => (
          <span key={c.type}>{c.value}</span>
        ))}
      </div>
    </div>
  );
};

/* ─── Double header ─── */
export const DoubleHeaderLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="px-8 py-4 text-white" style={{ background: style.primary }}>
        <h1 className="text-2xl font-bold">{p.fullName || 'Your Name'}</h1>
      </div>
      <div className="px-8 py-2 text-white text-sm" style={{ background: style.secondary }}>
        {p.jobTitle} · {getContacts(p).slice(0, 2).join(' · ')}
      </div>
      <div className="px-8 py-6">
        <Sections resume={resume} style={style} variant={variant} />
      </div>
    </div>
  );
};

/* ─── Centered hero ─── */
export const CenteredHeroLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="p-8 text-center" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      {p.photo && (
        <img src={p.photo} alt="" className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-4 border-white shadow" />
      )}
      <h1 className="text-3xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
      <p className="text-gray-600 mt-1 mb-2">{p.jobTitle}</p>
      <div className="text-[10px] text-gray-500 flex flex-wrap justify-center gap-2 mb-6">
        {getContactEntries(p).map((c) => (
          <span key={c.type}>{c.value}</span>
        ))}
      </div>
      <div className="text-left border-t pt-6" style={{ borderColor: style.primary }}>
        <Sections resume={resume} style={style} variant={variant === 'default' ? 'elegant' : variant} />
      </div>
    </div>
  );
};

/* ─── Contact strip top ─── */
export const ContactStripLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="px-6 py-2 flex justify-between text-[10px] border-b-2" style={{ borderColor: style.primary }}>
        <span className="font-bold" style={{ color: style.primary }}>{p.fullName}</span>
        <span className="text-gray-600">{getContacts(p).join(' | ')}</span>
      </div>
      <div className="px-6 py-3 border-b" style={getThemedMutedBandStyle(style)}>
        <p className="font-semibold text-sm">{p.jobTitle}</p>
      </div>
      <div className="px-6 py-5">
        <Sections resume={resume} style={style} variant={variant} />
      </div>
    </div>
  );
};

export const ExecutiveDarkLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="relative px-8 pt-10 pb-16 text-white" style={{ background: style.primary }}>
        <div className="flex justify-between items-start gap-4">
          <div>
            <h1 className="text-3xl font-bold">{p.fullName || 'Your Name'}</h1>
            <p className="text-lg opacity-90 mt-1">{p.jobTitle || 'Job Title'}</p>
            <div className="flex flex-wrap gap-3 mt-3 text-[10px] opacity-75">
              {getContactEntries(p).map((c) => <span key={c.type}>{c.value}</span>)}
            </div>
          </div>
          {p.photo && (
            <img src={p.photo} alt="" className="w-24 h-24 rounded-lg object-cover border-2 border-white/30 shrink-0" />
          )}
        </div>
      </div>
      <div className="px-8 -mt-8 relative z-10">
        <div className="rounded-xl p-6 shadow-lg" style={{ background: style.bg, border: `1px solid ${style.primary}20` }}>
          <Sections resume={resume} style={style} variant={variant} />
        </div>
      </div>
    </div>
  );
};

export const PolaroidLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="p-8 min-h-[297mm]" style={{ background: getThemedFrameBg(style), fontSize: '11px', fontFamily: style.font }}>
      <div className="text-center mb-8">
        <div
          className="inline-block p-3 pb-8 bg-white shadow-xl rotate-[-2deg] mb-4"
          style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
        >
          {p.photo ? (
            <img src={p.photo} alt="" className="w-36 h-36 object-cover" />
          ) : (
            <div className="w-36 h-36 bg-gray-200" />
          )}
          <p className="text-[10px] text-gray-600 mt-3 font-medium">{p.fullName || 'Your Name'}</p>
        </div>
        <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-gray-600">{p.jobTitle}</p>
        <p className="text-[10px] text-gray-500 mt-2">{getContacts(p).join(' · ')}</p>
      </div>
      <div className="rounded-xl p-6" style={{ background: style.bg }}>
        <Sections resume={resume} style={style} variant={variant} />
      </div>
    </div>
  );
};

export const MosaicHeaderLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  const tiles = [
    { label: 'Role', value: p.jobTitle || 'Job Title' },
    { label: 'Email', value: p.email || '—' },
    { label: 'Phone', value: p.phone || '—' },
    { label: 'Location', value: p.location || '—' },
  ];
  return (
    <div style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="p-6 text-white" style={{ background: style.primary }}>
        <h1 className="text-2xl font-bold">{p.fullName || 'Your Name'}</h1>
      </div>
      <div className="grid grid-cols-2">
        {tiles.map((t, i) => (
          <div
            key={t.label}
            className="p-3 text-[10px]"
            style={{ background: i % 2 === 0 ? `${style.secondary}18` : `${style.primary}10` }}
          >
            <span className="font-bold uppercase text-[9px] block mb-0.5" style={{ color: style.primary }}>{t.label}</span>
            <span className="text-gray-700">{t.value}</span>
          </div>
        ))}
      </div>
      <div className="p-6">
        <Sections resume={resume} style={style} variant={variant} />
      </div>
    </div>
  );
};

export const WaveHeaderLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div
        className="relative px-8 pt-8 pb-14 text-white overflow-hidden"
        style={{ background: style.primary }}
      >
        <div
          className="absolute bottom-0 left-0 right-0 h-8"
          style={{
            background: style.bg,
            borderTopLeftRadius: '50% 100%',
            borderTopRightRadius: '50% 100%',
          }}
        />
        <h1 className="text-2xl font-bold relative z-10">{p.fullName || 'Your Name'}</h1>
        <p className="text-sm opacity-90 relative z-10">{p.jobTitle}</p>
        <p className="text-[10px] opacity-75 mt-2 relative z-10">{getContacts(p).join(' · ')}</p>
      </div>
      <div className="px-8 py-6 -mt-4">
        <Sections resume={resume} style={style} variant={variant} />
      </div>
    </div>
  );
};

export const QuoteHeroLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="px-8 pt-8 pb-4">
        <h1 className="text-3xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-gray-600 mt-1">{p.jobTitle}</p>
        <p className="text-[10px] text-gray-500 mt-2">{getContacts(p).join(' · ')}</p>
      </div>
      {resume.summary && (
        <div className="mx-8 my-4 p-6 rounded-xl text-white italic text-[12px] leading-relaxed" style={{ background: style.primary }}>
          &ldquo;{resume.summary}&rdquo;
        </div>
      )}
      <div className="px-8 py-4">
        <Sections resume={{ ...resume, summary: '' }} style={style} variant={variant} />
      </div>
    </div>
  );
};

export const DiagonalSplitLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="relative min-h-[297mm] overflow-hidden" style={{ fontSize: '11px', fontFamily: style.font }}>
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${style.primary} 0%, ${style.primary} 48%, ${style.bg} 48%, ${style.bg} 100%)`,
        }}
      />
      <div className="relative z-10 p-8">
        <div className="text-white mb-8 max-w-[45%]">
          <h1 className="text-2xl font-bold">{p.fullName || 'Your Name'}</h1>
          <p className="text-sm opacity-90 mt-1">{p.jobTitle}</p>
          <div className="text-[10px] opacity-80 mt-3 space-y-0.5">
            {getContactEntries(p).map((c) => <div key={c.type}>{c.value}</div>)}
          </div>
        </div>
        <div className="ml-auto max-w-[52%] rounded-lg p-5 shadow-md" style={{ background: style.bg }}>
          <Sections resume={resumeWithoutSkills(resume)} style={style} variant={variant} />
        </div>
      </div>
    </div>
  );
};

export const CircularHeaderLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="relative pt-16 pb-8 px-8 text-center overflow-hidden">
        <div
          className="absolute top-[-60px] left-1/2 -translate-x-1/2 w-64 h-64 rounded-full opacity-15"
          style={{ background: style.primary }}
        />
        {p.photo && (
          <img src={p.photo} alt="" className="relative z-10 w-20 h-20 rounded-full object-cover mx-auto mb-3 border-4 border-white shadow" />
        )}
        <h1 className="relative z-10 text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="relative z-10 text-gray-600">{p.jobTitle}</p>
        <p className="relative z-10 text-[10px] text-gray-500 mt-2">{getContacts(p).join(' · ')}</p>
      </div>
      <div className="px-8 pb-8">
        <Sections resume={resume} style={style} variant={variant} />
      </div>
    </div>
  );
};

export const HexPhotoLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="p-8 min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="flex gap-6 items-center mb-6 pb-4 border-b" style={{ borderColor: style.primary }}>
        {p.photo && (
          <div
            className="w-24 h-24 shrink-0 overflow-hidden"
            style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
          >
            <img src={p.photo} alt="" className="w-full h-full object-cover" />
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
          <p className="text-gray-600">{p.jobTitle}</p>
          <p className="text-[10px] text-gray-500 mt-1">{getContacts(p).join(' · ')}</p>
        </div>
      </div>
      <Sections resume={resume} style={style} variant={variant} />
    </div>
  );
};
