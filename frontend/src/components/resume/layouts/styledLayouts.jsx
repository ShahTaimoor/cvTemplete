import { Sections, getContacts, getContactEntries, skillLabel, educationDates, UrlLink } from '../resumeSections';

/* ─── Metro blocks ─── */
export const MetroLayout = ({ resume, style }) => {
  const p = resume.personal || {};

  return (
    <div style={{ background: style.bg, fontSize: '11px' }}>
      <div className="grid grid-cols-3">
        <div className="col-span-2 p-6" style={{ background: style.primary, color: '#fff' }}>
          <h1 className="text-2xl font-bold">{p.fullName || 'Your Name'}</h1>
          <p className="text-sm opacity-90">{p.jobTitle || 'Job Title'}</p>
        </div>
        <div className="p-4 flex items-center justify-center" style={{ background: style.secondary, color: '#fff' }}>
          {p.photo ? (
            <img src={p.photo} alt="" className="w-16 h-16 rounded-full object-cover border-2 border-white/40" />
          ) : (
            <div className="text-[10px] text-center opacity-80">{getContacts(p)[0]}</div>
          )}
        </div>
      </div>
      <div className="p-7">
        <Sections resume={resume} style={style} variant="pill" />
      </div>
    </div>
  );
};

/* ─── Frame border ─── */
export const FrameBorderLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="p-6 min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="p-6 h-full border-2" style={{ borderColor: style.primary }}>
        <h1 className="text-xl font-bold text-center mb-1" style={{ color: style.primary }}>{p.fullName}</h1>
        <p className="text-center text-xs text-gray-600 mb-1">{p.jobTitle}</p>
        <p className="text-center text-gray-400 text-[10px] mb-4">{getContacts(p).join(' · ')}</p>
        <Sections resume={resume} style={style} variant={variant} />
      </div>
    </div>
  );
};

/* ─── Ribbon left ─── */
export const RibbonLeftLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="flex min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="w-3 shrink-0" style={{ background: style.primary }} />
      <div className="w-2 shrink-0" style={{ background: style.secondary }} />
      <div className="flex-1 p-7">
        <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName}</h1>
        <p className="text-sm text-gray-600 mb-1">{p.jobTitle}</p>
        <p className="text-gray-400 text-[10px] mb-4">{getContacts(p).join(' · ')}</p>
        <Sections resume={resume} style={style} variant={variant} />
      </div>
    </div>
  );
};

/* ─── Compact pro ─── */
export const CompactProLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="px-5 py-4" style={{ background: style.bg, fontSize: '10px', fontFamily: style.font }}>
      <div className="flex justify-between items-baseline border-b pb-2 mb-3" style={{ borderColor: style.primary }}>
        <h1 className="text-lg font-bold" style={{ color: style.primary }}>{p.fullName}</h1>
        <span className="text-[9px] text-gray-500">{getContacts(p).join(' · ')}</span>
      </div>
      <p className="text-xs font-medium text-gray-700 mb-3">{p.jobTitle}</p>
      <Sections resume={resume} style={style} variant={variant} />
    </div>
  );
};

export const NewspaperLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  const skills = resume.skills?.filter((s) => s.name) || [];
  const edu = resume.education || [];
  const certs = resume.certifications || [];
  return (
    <div className="p-6 min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="border-b-4 pb-3 mb-4" style={{ borderColor: style.primary }}>
        <h1 className="text-4xl font-black uppercase tracking-tight" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-sm font-medium mt-1 text-gray-600">{p.jobTitle} · {getContacts(p).join(' · ')}</p>
      </div>
      {resume.summary && (
        <p className="text-[11px] text-gray-700 mb-5 columns-2 gap-6 leading-relaxed">{resume.summary}</p>
      )}
      <Sections
        resume={{ ...resume, summary: '', skills: [], education: [], certifications: [] }}
        style={style}
        variant="pill"
      />
      <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t-2" style={{ borderColor: style.primary }}>
        <div>
          <p className="text-[10px] font-bold uppercase mb-2" style={{ color: style.primary }}>Skills</p>
          {skills.map((s, i) => <div key={i} className="text-[10px] text-gray-600 mb-0.5">{skillLabel(s)}</div>)}
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase mb-2" style={{ color: style.primary }}>Education</p>
          {edu.map((e, i) => (
            <div key={i} className="text-[10px] mb-1">
              <div className="font-semibold">{e.degree}</div>
              <div className="text-gray-500">{e.institution}</div>
              {educationDates(e) && <div className="text-gray-400">{educationDates(e)}</div>}
            </div>
          ))}
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase mb-2" style={{ color: style.primary }}>Certifications</p>
          {certs.map((c, i) => (
            <div key={i} className="text-[10px] text-gray-600 mb-0.5">
              {c.name}
              {c.url && <div><UrlLink url={c.url} className="underline" style={{ color: style.primary }} /></div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const SwissLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  return (
    <div className="p-8 min-h-[297mm]" style={{ background: style.bg, fontSize: '10px', fontFamily: style.font }}>
      <div className="grid grid-cols-12 gap-4 border-b-2 pb-4 mb-5" style={{ borderColor: style.primary }}>
        <div className="col-span-8">
          <h1 className="text-3xl font-light tracking-tight uppercase" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        </div>
        <div className="col-span-4 text-right text-[9px] text-gray-500 self-end">
          {getContactEntries(p).map((c) => <div key={c.type}>{c.value}</div>)}
        </div>
      </div>
      <p className="text-xs font-medium uppercase tracking-[0.3em] mb-6 text-gray-600">{p.jobTitle}</p>
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8 border-r pr-6" style={{ borderColor: `${style.primary}30` }}>
          <Sections resume={{ ...resume, skills: [] }} style={style} variant="minimal" exclude={['skills']} />
        </div>
        <div className="col-span-4">
          {resume.skills?.filter((s) => s.name)?.length > 0 && (
            <>
              <p className="text-[9px] font-bold uppercase tracking-widest mb-3" style={{ color: style.primary }}>Skills</p>
              {resume.skills.filter((s) => s.name).map((s, i) => (
                <div key={i} className="text-[10px] mb-2 pb-2 border-b border-gray-200">{skillLabel(s)}</div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const AcademicLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  return (
    <div className="p-10 min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="text-center mb-6">
        <h1 className="text-2xl font-normal" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-sm text-gray-600 mt-1">{p.jobTitle}</p>
        <p className="text-[10px] text-gray-500 mt-2">{getContacts(p).join(' · ')}</p>
      </div>
      <hr className="border-t mb-5" style={{ borderColor: style.primary }} />
      <Sections resume={resume} style={style} variant="rule-accent" />
    </div>
  );
};

export const RetroLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="p-5 min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="p-6 border-4 border-double h-full" style={{ borderColor: style.primary }}>
        <div className="text-center pb-4 mb-4 border-b-2" style={{ borderColor: style.secondary }}>
          <h1 className="text-2xl font-bold tracking-wide" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
          <p className="text-sm italic text-gray-600 mt-1">{p.jobTitle}</p>
          <p className="text-[10px] text-gray-500 mt-2">{getContacts(p).join(' · ')}</p>
        </div>
        <Sections resume={resume} style={style} variant={variant === 'default' ? 'elegant' : variant} />
      </div>
    </div>
  );
};

export const LegalFormalLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  return (
    <div className="p-10 min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="text-center uppercase tracking-[0.25em] mb-8">
        <h1 className="text-xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-[10px] text-gray-600 mt-2 tracking-widest">{p.jobTitle}</p>
        <p className="text-[9px] text-gray-500 mt-3 normal-case tracking-normal">{getContacts(p).join(' · ')}</p>
      </div>
      <div className="border-t border-b py-6 my-4" style={{ borderColor: style.primary }}>
        <Sections resume={resume} style={style} variant="rule-accent" />
      </div>
    </div>
  );
};

export const NeonTerminalLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  const darkBg = '#0f172a';
  const accent = style.primary;
  const termStyle = { ...style, primary: accent, bg: darkBg, sectionVariant: 'minimal' };
  return (
    <div className="p-6 min-h-[297mm] font-mono" style={{ background: darkBg, fontSize: '10px', color: '#94a3b8' }}>
      <div className="mb-4 pb-3 border-b" style={{ borderColor: `${accent}40` }}>
        <p style={{ color: accent }}>{'> whoami'}</p>
        <h1 className="text-lg font-bold text-white mt-1">{p.fullName || 'Your Name'}</h1>
        <p className="text-xs" style={{ color: accent }}>{'// '}{p.jobTitle || 'Job Title'}</p>
        <p className="text-[9px] mt-2 opacity-70">{getContacts(p).join(' | ')}</p>
      </div>
      <div style={{ color: '#cbd5e1' }}>
        <Sections resume={resume} style={termStyle} variant="minimal" />
      </div>
    </div>
  );
};

export const ClassicLayout = ({ resume, style, variant = 'default' }) => {
  const p = resume.personal || {};
  const contacts = getContactEntries(p);

  return (
    <div className="p-8" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="border-b-4 pb-4 mb-5" style={{ borderColor: style.primary }}>
        {p.photo && (
          <img src={p.photo} alt="" className="w-16 h-16 rounded-full object-cover mb-3 float-right ml-4" />
        )}
        <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p style={{ color: style.secondary }} className="text-sm font-medium">{p.jobTitle || 'Job Title'}</p>
        <div className="flex flex-wrap gap-3 mt-2 text-gray-500 text-[10px]">
          {contacts.map((c) => <span key={c.type}>{c.value}</span>)}
        </div>
      </div>
      <Sections resume={resume} style={style} variant={variant} />
    </div>
  );
};
