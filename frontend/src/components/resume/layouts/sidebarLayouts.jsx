import { Sections, SkillBars, getContacts, getContactEntries, resumeWithoutSkills, skillLabel, UrlLink } from '../resumeSections';
import { getThemedFrameBg, getThemedMutedBandStyle, getThemedCardStyles } from '../../../utils/resumeThemeUtils';

/* ─── Sidebar (left) — contact + skills in colored panel ─── */
export const SidebarLeftLayout = ({ resume, style, variant, wide }) => {
  const p = resume.personal || {};
  const contacts = getContactEntries(p);
  const skills = resume.skills || [];

  return (
    <div className="flex min-h-[297mm]" style={{ fontSize: '11px' }}>
      <aside
        className={`${wide ? 'w-[38%]' : 'w-[34%]'} shrink-0 flex flex-col`}
        style={{ background: style.primary }}
      >
        {p.photo && (
          <div className={wide ? 'p-0' : 'p-4 pb-0'}>
            <img
              src={p.photo}
              alt=""
              className={`${wide ? 'w-full h-40 object-cover' : 'w-24 h-24 rounded-full object-cover border-4 border-white/25'}`}
            />
          </div>
        )}
        <div className="p-5 text-white flex-1">
          <h1 className={`font-bold leading-tight ${wide ? 'text-2xl' : 'text-xl'}`}>
            {p.fullName || 'Your Name'}
          </h1>
          <p className="text-sm opacity-90 mt-1 pb-4 border-b border-white/20">{p.jobTitle || 'Job Title'}</p>
          <p className="text-[10px] uppercase tracking-widest opacity-60 mt-4 mb-2">Contact</p>
          {contacts.map((c) => (
            <div key={c.type} className="text-[10px] mb-1.5 opacity-95 break-words">{c.value}</div>
          ))}
          {skills.filter((s) => s.name).length > 0 && (
            <div className="mt-6">
              <p className="text-[10px] uppercase tracking-widest opacity-60 mb-3">Skills</p>
              <SkillBars skills={skills} style={style} light />
            </div>
          )}
        </div>
      </aside>
      <main className="flex-1 p-7 text-gray-800" style={{ background: style.bg }}>
        <Sections resume={resumeWithoutSkills(resume)} style={style} variant={variant} />
      </main>
    </div>
  );
};

/* ─── Sidebar RIGHT — main content left, info panel right ─── */
export const SidebarRightLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  const contacts = getContactEntries(p);

  return (
    <div className="flex min-h-[297mm]" style={{ fontSize: '11px', background: style.bg }}>
      <main className="flex-1 p-7 border-r border-gray-100">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: style.primary }}>
            {p.fullName || 'Your Name'}
          </h1>
          <p className="text-base mt-1 text-gray-600">{p.jobTitle || 'Job Title'}</p>
          {resume.summary && (
            <p className="mt-4 text-[11px] text-gray-600 leading-relaxed border-l-4 pl-4" style={{ borderColor: style.primary }}>
              {resume.summary}
            </p>
          )}
        </div>
        <Sections
          resume={{
            ...resumeWithoutSkills(resume),
            summary: '',
            sectionOrder: (resume.sectionOrder || []).filter((k) => k !== 'summary'),
          }}
          style={style}
          variant="underline-light"
        />
      </main>
      <aside className="w-[32%] shrink-0 p-5" style={{ background: style.secondary }}>
        {p.photo && (
          <img src={p.photo} alt="" className="w-full aspect-square object-cover rounded-lg mb-4 shadow-lg" />
        )}
        <div className="text-white">
          <p className="text-[10px] uppercase tracking-widest opacity-70 mb-3">Contact</p>
          {contacts.map((c) => (
            <div key={c.type} className="text-[10px] mb-2 opacity-95">{c.value}</div>
          ))}
          {resume.skills?.filter((s) => s.name)?.length > 0 && (
            <div className="mt-6">
              <p className="text-[10px] uppercase tracking-widest opacity-70 mb-2">Skills</p>
              {resume.skills.filter((s) => s.name).map((s, i) => (
                <div key={i} className="text-[10px] py-1 border-b border-white/15">{skillLabel(s)}</div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

/* ─── Accent stripe + light sidebar ─── */
export const SidebarAccentLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  const contacts = getContactEntries(p);

  return (
    <div className="flex min-h-[297mm]" style={{ fontSize: '11px' }}>
      <div className="w-2 shrink-0" style={{ background: style.primary }} />
      <aside className="w-[30%] shrink-0 border-r border-gray-200/60 p-5" style={{ background: getThemedFrameBg(style) }}>
        <div className="p-3 rounded-lg mb-4 text-white" style={{ background: style.primary }}>
          <h1 className="text-lg font-bold">{p.fullName || 'Your Name'}</h1>
          <p className="text-xs opacity-90">{p.jobTitle || 'Job Title'}</p>
        </div>
        {p.photo && (
          <img src={p.photo} alt="" className="w-full h-28 object-cover rounded-md mb-4" />
        )}
        <p className="text-[10px] font-bold uppercase text-gray-400 mb-2">Contact</p>
        {contacts.map((c) => (
          <div key={c.type} className="text-[10px] text-gray-600 mb-1">{c.value}</div>
        ))}
        {resume.skills?.filter((s) => s.name)?.length > 0 && (
          <div className="mt-5">
            <p className="text-[10px] font-bold uppercase text-gray-400 mb-2">Skills</p>
            <SkillBars skills={resume.skills} style={style} />
          </div>
        )}
      </aside>
      <main className="flex-1 p-7" style={{ background: style.bg }}>
        <Sections resume={resumeWithoutSkills(resume)} style={style} variant="default" />
      </main>
    </div>
  );
};

/* ─── Dual column content below header band ─── */
export const DualColumnLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  const leftOrder = ['experience', 'projects'];
  const rightOrder = ['education', 'skills', 'certifications'];

  return (
    <div style={{ background: style.bg, fontSize: '11px' }}>
      <div className="px-8 py-6 flex justify-between items-center" style={{ background: style.primary, color: '#fff' }}>
        <div>
          <h1 className="text-2xl font-bold">{p.fullName || 'Your Name'}</h1>
          <p className="text-sm opacity-90">{p.jobTitle || 'Job Title'}</p>
        </div>
        <div className="text-right text-[10px] opacity-85">
          {getContactEntries(p).map((c) => (
            <div key={c.type}>{c.value}</div>
          ))}
        </div>
      </div>
      {resume.summary && (
        <div className="px-8 py-4 border-b text-[11px] text-gray-600 italic" style={getThemedMutedBandStyle(style)}>{resume.summary}</div>
      )}
      <div className="grid grid-cols-2 gap-6 p-8">
        <div>
          <Sections resume={{ ...resume, sectionOrder: leftOrder }} style={style} variant="pill" />
        </div>
        <div className="border-l border-gray-200 pl-6">
          <Sections resume={{ ...resume, sectionOrder: rightOrder, summary: '' }} style={style} variant="underline-light" />
        </div>
      </div>
    </div>
  );
};

/* ─── Main left + narrow light right column ─── */
export const NarrowRightLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  return (
    <div className="flex min-h-[297mm]" style={{ fontSize: '11px', background: style.bg }}>
      <main className="flex-[7] p-7">
        <h1 className="text-2xl font-bold mb-1" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-gray-600 mb-4">{p.jobTitle}</p>
        {resume.summary && (
          <p className="text-[11px] text-gray-600 mb-5 leading-relaxed">{resume.summary}</p>
        )}
        <Sections
          resume={{
            ...resumeWithoutSkills(resume),
            summary: '',
            sectionOrder: (resume.sectionOrder || []).filter((k) => !['summary', 'skills', 'certifications'].includes(k)),
          }}
          style={style}
          variant="default"
        />
      </main>
      <aside className="flex-[3] shrink-0 p-4 border-l border-gray-200/60" style={{ background: getThemedFrameBg(style) }}>
        {p.photo && (
          <img src={p.photo} alt="" className="w-full aspect-square object-cover rounded-lg mb-4 shadow" />
        )}
        <p className="text-[10px] font-bold uppercase mb-2" style={{ color: style.primary }}>Contact</p>
        {getContactEntries(p).map((c) => (
          <div key={c.type} className="text-[10px] text-gray-600 mb-1.5">{c.value}</div>
        ))}
        {resume.skills?.filter((s) => s.name)?.length > 0 && (
          <div className="mt-5">
            <p className="text-[10px] font-bold uppercase mb-2" style={{ color: style.primary }}>Skills</p>
            <SkillBars skills={resume.skills} style={style} />
          </div>
        )}
        {resume.certifications?.length > 0 && (
          <div className="mt-5">
            <p className="text-[10px] font-bold uppercase mb-2" style={{ color: style.primary }}>Certs</p>
            {resume.certifications.map((c, i) => (
              <div key={i} className="text-[10px] text-gray-600 mb-1">
                {c.name}
                {c.url && <div><UrlLink url={c.url} className="underline" style={{ color: style.primary }} /></div>}
              </div>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
};

/* ─── Sidebar with footer block ─── */
export const SidebarFooterLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  const contacts = getContactEntries(p);
  const skills = resume.skills || [];
  return (
    <div className="flex min-h-[297mm]" style={{ fontSize: '11px', fontFamily: style.font }}>
      <aside className="w-[34%] shrink-0 flex flex-col text-white" style={{ background: style.primary }}>
        <div className="p-5 flex-1">
          {p.photo && <img src={p.photo} alt="" className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-white/30" />}
          <h1 className="text-xl font-bold">{p.fullName || 'Your Name'}</h1>
          <p className="text-sm opacity-90 mt-1 pb-4 border-b border-white/20">{p.jobTitle}</p>
          <p className="text-[10px] uppercase tracking-wider opacity-60 mt-4 mb-2">Contact</p>
          {contacts.map((c) => (
            <div key={c.type} className="text-[10px] mb-1 opacity-95">{c.value}</div>
          ))}
          {skills.length > 0 && (
            <div className="mt-6">
              <p className="text-[10px] uppercase tracking-wider opacity-60 mb-2">Skills</p>
              <SkillBars skills={skills} style={style} light />
            </div>
          )}
        </div>
        <div className="p-3 text-[9px] text-center opacity-80" style={{ background: style.secondary }}>
          {p.fullName} — Resume
        </div>
      </aside>
      <main className="flex-1 p-6" style={{ background: style.bg }}>
        <Sections resume={resumeWithoutSkills(resume)} style={style} variant={variant} />
      </main>
    </div>
  );
};

/* ─── Asymmetric columns ─── */
export const AsymmetricLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  return (
    <div style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="px-6 py-5 border-b" style={{ borderColor: style.primary }}>
        <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName}</h1>
        <p className="text-gray-600">{p.jobTitle}</p>
        <p className="text-gray-400 text-[10px] mt-1">{getContacts(p).join(' · ')}</p>
      </div>
      <div className="flex">
        <div className="w-[68%] p-5 border-r border-gray-100">
          <Sections
            resume={{ ...resume, skills: [], education: [] }}
            style={style}
            variant="default"
            exclude={['skills', 'education']}
          />
        </div>
        <div className="w-[32%] p-4" style={{ background: `${style.primary}08` }}>
          <Sections
            resume={{ ...resume, experience: [], projects: [], summary: '' }}
            style={style}
            variant="pill"
            exclude={['experience', 'projects', 'summary', 'personal']}
          />
        </div>
      </div>
    </div>
  );
};

/* ─── Classic header (single column) ─── */
export const SplitHalfLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  const contacts = getContactEntries(p);
  return (
    <div className="flex min-h-[297mm]" style={{ fontSize: '11px', fontFamily: style.font }}>
      <aside className="w-[42%] shrink-0 flex flex-col justify-between text-white p-7" style={{ background: style.primary }}>
        <div>
          {p.photo && (
            <img src={p.photo} alt="" className="w-28 h-28 rounded-full object-cover border-4 border-white/30 mb-6 mx-auto" />
          )}
          <h1 className="text-2xl font-bold leading-tight text-center">{p.fullName || 'Your Name'}</h1>
          <p className="text-sm opacity-90 mt-2 text-center pb-5 border-b border-white/25">{p.jobTitle || 'Job Title'}</p>
          <p className="text-[10px] uppercase tracking-widest opacity-60 mt-5 mb-2">Contact</p>
          {contacts.map((c) => (
            <div key={c.type} className="text-[10px] mb-1.5 opacity-95">{c.value}</div>
          ))}
        </div>
        {resume.skills?.filter((s) => s.name)?.length > 0 && (
          <div className="mt-6 pt-4 border-t border-white/20">
            <p className="text-[10px] uppercase tracking-widest opacity-60 mb-2">Core skills</p>
            <SkillBars skills={resume.skills} style={style} light />
          </div>
        )}
      </aside>
      <main className="flex-1 p-7" style={{ background: style.bg }}>
        {resume.summary && (
          <p className="text-[11px] text-gray-600 mb-5 leading-relaxed italic border-l-4 pl-4" style={{ borderColor: style.secondary }}>
            {resume.summary}
          </p>
        )}
        <Sections
          resume={{ ...resumeWithoutSkills(resume), summary: '' }}
          style={style}
          variant={variant}
        />
      </main>
    </div>
  );
};

export const HorizontalSidebarLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  const contacts = getContactEntries(p);
  return (
    <div className="min-h-[297mm] flex flex-col" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="flex border-b-4" style={{ borderColor: style.primary }}>
        {p.photo && (
          <img src={p.photo} alt="" className="w-32 h-32 object-cover shrink-0" />
        )}
        <div className="flex-1 p-5 text-white flex flex-col justify-center" style={{ background: style.primary }}>
          <h1 className="text-2xl font-bold">{p.fullName || 'Your Name'}</h1>
          <p className="text-sm opacity-90">{p.jobTitle}</p>
        </div>
        <div className="w-[30%] shrink-0 p-4 flex flex-col justify-center" style={{ background: getThemedFrameBg(style) }}>
          {contacts.map((c) => (
            <div key={c.type} className="text-[9px] text-gray-600 mb-1">{c.value}</div>
          ))}
        </div>
      </div>
      <div className="flex-1 p-6">
        <Sections resume={resumeWithoutSkills(resume)} style={style} variant={variant} />
      </div>
    </div>
  );
};

export const MarginColumnLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="flex min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <aside className="w-[22%] shrink-0 p-4 border-r-2 flex flex-col" style={{ borderColor: style.primary }}>
        <h1
          className="text-lg font-bold leading-tight uppercase tracking-wide origin-top-left"
          style={{ color: style.primary, writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          {p.fullName || 'Your Name'}
        </h1>
        <p className="text-[9px] text-gray-500 mt-auto pt-6">{getContacts(p).join(' · ')}</p>
      </aside>
      <main className="flex-1 p-6">
        <p className="text-sm font-semibold mb-4 pb-2 border-b" style={{ color: style.secondary, borderColor: `${style.primary}40` }}>
          {p.jobTitle || 'Job Title'}
        </p>
        <Sections resume={resume} style={style} variant={variant} />
      </main>
    </div>
  );
};

export const SidebarBottomLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  const contacts = getContactEntries(p);
  return (
    <div className="min-h-[297mm] flex flex-col" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-1" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-gray-600 mb-4">{p.jobTitle}</p>
        <Sections resume={resumeWithoutSkills(resume)} style={style} variant={variant} />
      </div>
      <div className="flex text-white shrink-0" style={{ background: style.primary }}>
        {p.photo && <img src={p.photo} alt="" className="w-24 h-24 object-cover shrink-0" />}
        <div className="flex-1 p-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px]">
          {contacts.map((c) => <span key={c.type}>{c.value}</span>)}
        </div>
        {resume.skills?.filter((s) => s.name)?.length > 0 && (
          <div className="p-4 border-l border-white/20 min-w-[28%]">
            <p className="text-[9px] uppercase opacity-70 mb-1">Skills</p>
            {resume.skills.filter((s) => s.name).slice(0, 6).map((s, i) => (
              <span key={i} className="inline-block text-[9px] mr-2 opacity-95">{skillLabel(s)}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const ColumnTrioLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  return (
    <div className="p-6 min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="text-center border-b-2 pb-4 mb-5" style={{ borderColor: style.primary }}>
        <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-gray-600">{p.jobTitle}</p>
        <p className="text-[10px] text-gray-500 mt-1">{getContacts(p).join(' · ')}</p>
      </div>
      {resume.summary && (
        <p className="text-[11px] text-gray-600 mb-5 text-center max-w-lg mx-auto italic">{resume.summary}</p>
      )}
      <div className="grid grid-cols-3 gap-4 mb-5">
        <div className="p-3 rounded-lg border" style={getThemedCardStyles(style)}>
          <Sections resume={{ ...resume, sectionOrder: ['experience'] }} style={style} variant="pill" />
        </div>
        <div className="p-3 rounded-lg border" style={getThemedCardStyles(style)}>
          <Sections resume={{ ...resume, sectionOrder: ['education'] }} style={style} variant="pill" />
        </div>
        <div className="p-3 rounded-lg border" style={getThemedCardStyles(style)}>
          <Sections resume={{ ...resume, sectionOrder: ['skills'] }} style={style} variant="pill" />
        </div>
      </div>
      <Sections
        resume={{ ...resume, summary: '', experience: [], education: [], skills: [] }}
        style={style}
        variant="default"
        exclude={['summary', 'experience', 'education', 'skills']}
      />
    </div>
  );
};

export const SidebarDuoLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="flex min-h-[297mm]" style={{ fontSize: '11px', fontFamily: style.font }}>
      <div className="w-2 shrink-0" style={{ background: style.secondary }} />
      <aside className="w-[28%] shrink-0 p-5 text-white" style={{ background: style.primary }}>
        {p.photo && (
          <img src={p.photo} alt="" className="w-full aspect-square object-cover rounded mb-4" />
        )}
        <h1 className="text-lg font-bold">{p.fullName || 'Your Name'}</h1>
        <p className="text-sm opacity-90 mt-1 mb-4">{p.jobTitle}</p>
        {getContactEntries(p).map((c) => (
          <div key={c.type} className="text-[10px] mb-1 opacity-95">{c.value}</div>
        ))}
      </aside>
      <div className="w-1.5 shrink-0" style={{ background: style.primary }} />
      <main className="flex-1 p-6" style={{ background: style.bg }}>
        <Sections resume={resumeWithoutSkills(resume)} style={style} variant={variant} />
      </main>
    </div>
  );
};
