import { Sections, TimelineExperience, SkillBars, getContacts, SectionTitle, educationDates, UrlLink } from '../resumeSections';
import { getThemedFrameBg, getThemedMutedBandStyle, getThemedCardStyles } from '../../../utils/resumeThemeUtils';

const SECTION_LABELS = {
  summary: 'Summary',
  experience: 'Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  certifications: 'Certifications',
};

/* ─── Timeline experience layout ─── */
export const TimelineLayout = ({ resume, style }) => {
  const p = resume.personal || {};

  return (
    <div className="p-8" style={{ background: style.bg, fontSize: '11px' }}>
      <div className="flex gap-6 mb-6 pb-6 border-b-2" style={{ borderColor: style.primary }}>
        {p.photo && (
          <img src={p.photo} alt="" className="w-20 h-20 rounded-lg object-cover" />
        )}
        <div>
          <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
          <p className="text-gray-600">{p.jobTitle || 'Job Title'}</p>
          <p className="text-[10px] text-gray-500 mt-2">{getContacts(p).join(' · ')}</p>
        </div>
      </div>
      {resume.summary && (
        <div className="mb-5 p-3 rounded-lg border text-[11px] text-gray-700" style={getThemedCardStyles(style)}>
          {resume.summary}
        </div>
      )}
      <TimelineExperience resume={resume} style={style} />
      <Sections
        resume={{
          ...resume,
          experience: [],
          sectionOrder: (resume.sectionOrder || []).filter((k) => k !== 'experience' && k !== 'summary'),
        }}
        style={style}
        variant="underline-light"
      />
    </div>
  );
};

/* ─── Card sections ─── */
export const CardsLayout = ({ resume, style }) => {
  const p = resume.personal || {};

  return (
    <div className="p-6 min-h-[297mm]" style={{ background: getThemedFrameBg(style), fontSize: '11px' }}>
      <div
        className="rounded-xl p-6 mb-4 shadow-sm text-white"
        style={{ background: `linear-gradient(135deg, ${style.primary}, ${style.secondary})` }}
      >
        <h1 className="text-2xl font-bold">{p.fullName || 'Your Name'}</h1>
        <p className="opacity-90">{p.jobTitle || 'Job Title'}</p>
        <p className="text-[10px] mt-2 opacity-80">{getContacts(p).join(' · ')}</p>
      </div>
      <div className="rounded-xl p-5 shadow-sm space-y-4" style={{ background: style.bg }}>
        <Sections resume={resume} style={style} variant="pill" />
      </div>
    </div>
  );
};

/* ─── Each section in bordered cards ─── */
export const BoxedSectionsLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  const order = resume.sectionOrder || ['summary', 'experience', 'education', 'skills', 'projects', 'certifications'];

  return (
    <div className="p-6 min-h-[297mm]" style={{ background: getThemedFrameBg(style), fontSize: '11px' }}>
      <div className="rounded-xl p-5 mb-4 shadow-sm" style={{ background: style.bg, borderTop: `4px solid ${style.primary}` }}>
        <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-gray-600">{p.jobTitle}</p>
        <p className="text-[10px] text-gray-400 mt-2">{getContacts(p).join(' · ')}</p>
      </div>
      {order.filter((k) => k !== 'personal').map((key) => (
        <div key={key} className="rounded-xl p-4 mb-3 shadow-sm border" style={{ background: style.bg, borderColor: getThemedCardStyles(style).borderColor }}>
          <Sections resume={{ ...resume, sectionOrder: [key] }} style={style} variant="rule-accent" />
        </div>
      ))}
    </div>
  );
};

/* ─── Alternating stripe sections ─── */
export const StripeLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  const blocks = [
    { key: 'summary', content: resume.summary },
    { key: 'experience', has: resume.experience?.length },
    { key: 'education', has: resume.education?.length },
    { key: 'skills', has: resume.skills?.filter((s) => s.name)?.length },
  ].filter((b) => b.key === 'summary' ? b.content : b.has);

  return (
    <div style={{ fontSize: '11px' }}>
      <div className="p-8 text-white" style={{ background: style.primary }}>
        <h1 className="text-3xl font-bold">{p.fullName || 'Your Name'}</h1>
        <p className="opacity-90">{p.jobTitle}</p>
        <p className="opacity-75 text-[10px] mt-2">{getContacts(p).join(' · ')}</p>
      </div>
      {blocks.map((b, i) => (
        <div
          key={b.key}
          className="px-8 py-5"
          style={{ background: i % 2 === 0 ? style.bg : `${style.primary}08` }}
        >
          <Sections resume={{ ...resume, sectionOrder: [b.key] }} style={style} variant={i % 2 === 0 ? 'default' : 'pill'} />
        </div>
      ))}
      <div className="px-8 py-5" style={{ background: style.bg }}>
        <Sections
          resume={{
            ...resume,
            summary: '',
            experience: [],
            education: [],
            skills: [],
            sectionOrder: (resume.sectionOrder || []).filter(
              (k) => !['summary', 'experience', 'education', 'skills', 'personal'].includes(k)
            ),
          }}
          style={style}
          variant="default"
        />
      </div>
    </div>
  );
};

/* ─── Infographic: header + timeline + sidebar stats ─── */
export const InfographicLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  return (
    <div style={{ background: style.bg, fontSize: '11px' }}>
      <div className="flex">
        <div className="flex-1 p-6" style={{ background: style.primary, color: '#fff' }}>
          <h1 className="text-2xl font-bold">{p.fullName || 'Your Name'}</h1>
          <p className="opacity-90">{p.jobTitle}</p>
          <p className="opacity-75 text-[10px] mt-2">{getContacts(p).join(' · ')}</p>
        </div>
        {p.photo && (
          <img src={p.photo} alt="" className="w-28 h-full object-cover" />
        )}
      </div>
      <div className="flex">
        <div className="flex-[2] p-6">
          {resume.summary && <p className="text-[11px] text-gray-600 mb-4">{resume.summary}</p>}
          <TimelineExperience resume={resume} style={style} />
          <Sections
            resume={{ ...resume, experience: [], summary: '' }}
            style={style}
            variant="underline-light"
            exclude={['experience', 'summary', 'skills']}
          />
        </div>
        <div className="flex-1 p-4 border-l" style={{ background: `${style.primary}06` }}>
          <p className="text-[10px] font-bold uppercase mb-3" style={{ color: style.primary }}>Skills</p>
          <SkillBars skills={resume.skills || []} style={style} />
          {resume.education?.length > 0 && (
            <div className="mt-6">
              <p className="text-[10px] font-bold uppercase mb-2" style={{ color: style.primary }}>Education</p>
              {resume.education.map((e, i) => (
                <div key={i} className="text-[10px] mb-2">
                  <div className="font-semibold">{e.degree}</div>
                  <div className="text-gray-500">{e.institution}</div>
                  {educationDates(e) && <div className="text-gray-400">{educationDates(e)}</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ─── Rule between sections ─── */
export const RuleSectionsLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  return (
    <div className="p-8" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="pb-4 mb-2">
        <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName}</h1>
        <p className="text-gray-600">{p.jobTitle}</p>
        <p className="text-[10px] text-gray-500 mt-1">{getContacts(p).join(' · ')}</p>
      </div>
      <hr className="border-t-2 mb-4" style={{ borderColor: style.primary }} />
      <Sections resume={resume} style={style} variant="rule-accent" />
    </div>
  );
};

export const StackedBandsLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  const order = (resume.sectionOrder || ['summary', 'experience', 'education', 'skills', 'projects', 'certifications'])
    .filter((k) => k !== 'personal');
  return (
    <div className="min-h-[297mm]" style={{ fontSize: '11px', fontFamily: style.font }}>
      <div className="px-8 py-6 text-white text-center" style={{ background: style.primary }}>
        <h1 className="text-2xl font-bold">{p.fullName || 'Your Name'}</h1>
        <p className="opacity-90">{p.jobTitle}</p>
      </div>
      {order.map((key, i) => (
        <div
          key={key}
          className="px-8 py-4"
          style={{ background: i % 2 === 0 ? style.bg : getThemedMutedBandStyle(style).backgroundColor }}
        >
          <Sections resume={{ ...resume, sectionOrder: [key] }} style={style} variant={i % 2 === 0 ? 'pill' : 'default'} />
        </div>
      ))}
      <div className="px-8 py-2 text-[9px] text-center text-gray-500 border-t">{getContacts(p).join(' · ')}</div>
    </div>
  );
};

export const ZigzagLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  const order = (resume.sectionOrder || ['summary', 'experience', 'education', 'skills', 'projects', 'certifications'])
    .filter((k) => k !== 'personal');
  return (
    <div className="min-h-[297mm]" style={{ fontSize: '11px', fontFamily: style.font }}>
      <div className="px-8 py-6 text-center border-b-2" style={{ borderColor: style.primary, background: style.bg }}>
        <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-gray-600">{p.jobTitle}</p>
        <p className="text-gray-400 text-[10px] mt-1">{getContacts(p).join(' · ')}</p>
      </div>
      {order.map((key, i) => (
        <div
          key={key}
          className={`py-4 ${i % 2 === 0 ? 'pl-8 pr-16' : 'pl-16 pr-8'}`}
          style={{ background: i % 2 === 0 ? style.bg : getThemedMutedBandStyle(style).backgroundColor }}
        >
          <Sections resume={{ ...resume, sectionOrder: [key] }} style={style} variant={i % 2 === 0 ? 'default' : 'pill'} />
        </div>
      ))}
    </div>
  );
};

export const NumberedSectionsLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  const order = (resume.sectionOrder || ['summary', 'experience', 'education', 'skills', 'projects', 'certifications'])
    .filter((k) => k !== 'personal');
  return (
    <div className="p-8 min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="mb-6 pb-4 border-b" style={{ borderColor: style.primary }}>
        <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-gray-600">{p.jobTitle} · {getContacts(p).join(' · ')}</p>
      </div>
      {order.map((key, i) => (
        <div key={key} className="flex gap-4 mb-5">
          <span className="text-2xl font-black opacity-20 shrink-0 w-8" style={{ color: style.primary }}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="flex-1">
            <Sections resume={{ ...resume, sectionOrder: [key] }} style={style} variant="rule-accent" />
          </div>
        </div>
      ))}
    </div>
  );
};

export const CircleBadgesLayout = ({ resume, style, variant }) => {
  const p = resume.personal || {};
  const skills = resume.skills?.filter((s) => s.name) || [];
  return (
    <div className="p-8 min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="text-center mb-4">
        <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-gray-600">{p.jobTitle}</p>
        <p className="text-[10px] text-gray-500 mt-1">{getContacts(p).join(' · ')}</p>
      </div>
      {skills.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 mb-6 pb-4 border-b" style={{ borderColor: `${style.primary}30` }}>
          {skills.map((s, i) => (
            <span
              key={i}
              className="w-14 h-14 rounded-full flex items-center justify-center text-[8px] font-bold text-center text-white leading-tight p-1"
              style={{ background: i % 2 === 0 ? style.primary : style.secondary }}
            >
              {s.name}
            </span>
          ))}
        </div>
      )}
      <Sections resume={{ ...resume, skills: [] }} style={style} variant={variant} exclude={['skills']} />
    </div>
  );
};

export const PortfolioGridLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  const projects = resume.projects || [];
  return (
    <div className="p-6 min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="flex justify-between items-start mb-5 pb-3 border-b-2" style={{ borderColor: style.primary }}>
        <div>
          <h1 className="text-2xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
          <p className="text-gray-600">{p.jobTitle}</p>
        </div>
        <p className="text-[9px] text-gray-500 text-right max-w-[40%]">{getContacts(p).join(' · ')}</p>
      </div>
      {resume.summary && <p className="text-[11px] text-gray-600 mb-5">{resume.summary}</p>}
      {projects.length > 0 && (
        <div className="mb-6">
          <SectionTitle style={style} variant="pill">Projects</SectionTitle>
          <div className="grid grid-cols-2 gap-3">
            {projects.map((proj, i) => (
              <div key={i} className="p-3 rounded-lg border" style={getThemedCardStyles(style, true)}>
                <div className="font-bold text-xs">{proj.name}</div>
                {proj.url && <div><UrlLink url={proj.url} className="text-[9px] underline" style={{ color: style.primary }} /></div>}
                <p className="text-[9px] mt-1" style={{ color: style.secondary }}>{proj.technologies}</p>
                <p className="text-[9px] text-gray-600 mt-1">{proj.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      <Sections
        resume={{ ...resume, summary: '', projects: [] }}
        style={style}
        variant="underline-light"
        exclude={['summary', 'projects']}
      />
    </div>
  );
};

export const TabSectionsLayout = ({ resume, style }) => {
  const p = resume.personal || {};
  const order = (resume.sectionOrder || ['summary', 'experience', 'education', 'skills', 'projects', 'certifications'])
    .filter((k) => k !== 'personal');
  return (
    <div className="p-6 min-h-[297mm]" style={{ background: style.bg, fontSize: '11px', fontFamily: style.font }}>
      <div className="mb-5">
        <h1 className="text-xl font-bold" style={{ color: style.primary }}>{p.fullName || 'Your Name'}</h1>
        <p className="text-sm text-gray-600">{p.jobTitle} · {getContacts(p).join(' · ')}</p>
      </div>
      {order.map((key) => (
        <div key={key} className="mb-4">
          <div
            className="inline-block text-[10px] font-bold uppercase px-3 py-1 rounded-t-lg text-white"
            style={{ background: style.primary }}
          >
            {SECTION_LABELS[key] || key}
          </div>
          <div className="p-4 rounded-b-lg rounded-tr-lg border" style={{ ...getThemedCardStyles(style), borderTopLeftRadius: 0 }}>
            <Sections resume={{ ...resume, sectionOrder: [key] }} style={style} variant="default" hideTitles />
          </div>
        </div>
      ))}
    </div>
  );
};
