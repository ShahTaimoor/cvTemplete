import { useForm } from 'react-hook-form';
import { useEffect, useRef } from 'react';
import { Upload } from 'lucide-react';
import DynamicListField from './DynamicListField';
import ThemeCustomizer from './ThemeCustomizer';
import SectionOrder from './SectionOrder';
import { uploadAPI } from '../../services/api';
import { templateSupportsPhoto } from '../../config/templates';
import { useToast } from '../../hooks/useToast';
import { Input, Textarea } from '../ui/Field';

// The only personal.* fields actually bound to the form via register() below.
// react-hook-form's watch() snapshot only ever reflects these — `photo` is
// set directly via onUpdate in handlePhoto, so it's never part of that
// snapshot. Merging the whole data.personal object into personal (rather
// than picking just these keys) would carry photo's stale, empty value from
// that snapshot and overwrite the real uploaded one the instant any other
// field changed.
const PERSONAL_LABELS = {
  fullName: 'Full Name',
  jobTitle: 'Job Title',
  email: 'Email',
  phone: 'Phone',
  location: 'Location',
  website: 'Website',
  linkedin: 'LinkedIn',
};
const PERSONAL_TEXT_FIELDS = Object.keys(PERSONAL_LABELS);

export default function ResumeForm({ resume, onUpdate }) {
  const toast = useToast();
  const { register, watch, reset } = useForm({ defaultValues: resume });
  const resumeRef = useRef(resume);
  resumeRef.current = resume;

  useEffect(() => {
    reset(resume);
  }, [resume._id, reset]);

  // Sync only registered form fields — lists & sectionOrder are updated via onChange handlers
  useEffect(() => {
    const sub = watch((data) => {
      const r = resumeRef.current;
      if (!r) return;
      const personalUpdates = {};
      PERSONAL_TEXT_FIELDS.forEach((field) => {
        if (data.personal?.[field] !== undefined) personalUpdates[field] = data.personal[field];
      });
      onUpdate({
        ...r,
        title: data.title ?? r.title,
        summary: data.summary ?? r.summary,
        personal: { ...r.personal, ...personalUpdates },
      });
    });
    return () => sub.unsubscribe();
  }, [watch, onUpdate]);

  const updateList = (key, value) => onUpdate({ ...resumeRef.current, [key]: value });
  const updateTheme = (theme) => onUpdate({ ...resumeRef.current, theme });
  const updateOrder = (sectionOrder) => onUpdate({ ...resumeRef.current, sectionOrder });

  const handlePhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { data } = await uploadAPI.photo(file);
      const url = data.url.startsWith('http') ? data.url : `http://localhost:5000${data.url}`;
      const r = resumeRef.current;
      onUpdate({ ...r, personal: { ...r.personal, photo: url } });
    } catch {
      toast.error('Photo upload failed. Configure Cloudinary or use local storage.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="app-label">Resume Title</label>
        <Input {...register('title')} />
      </div>

      <section className="space-y-3">
        <h3 className="font-semibold text-slate-900">Personal Information</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {PERSONAL_TEXT_FIELDS.map((field) => (
            <div key={field}>
              <label className="app-label">{PERSONAL_LABELS[field]}</label>
              <Input {...register(`personal.${field}`)} className="text-sm" />
            </div>
          ))}
        </div>
        {templateSupportsPhoto(resume.templateSlug) && (
          <div>
            <label className="app-label">Profile Photo</label>
            <label className="app-btn-secondary cursor-pointer inline-flex w-fit gap-2">
              <Upload size={16} />
              Choose Photo
              <input type="file" accept="image/*" onChange={handlePhoto} className="sr-only" />
            </label>
          </div>
        )}
      </section>

      <section>
        <h3 className="font-semibold text-slate-900 mb-2">Professional Summary</h3>
        <Textarea {...register('summary')} rows={4} className="text-sm" />
      </section>

      <DynamicListField
        title="Experience"
        items={resume.experience || []}
        onChange={(v) => updateList('experience', v)}
        emptyItem={{
          company: '', position: '', location: '', startDate: '', endDate: '',
          current: false, description: '',
        }}
        fields={[
          { key: 'position', label: 'Position' },
          { key: 'company', label: 'Company' },
          { key: 'location', label: 'Location' },
          { key: 'startDate', label: 'Start Date' },
          { key: 'endDate', label: 'End Date' },
          { key: 'current', label: 'Currently working', type: 'checkbox' },
          { key: 'description', label: 'Description', type: 'textarea', full: true },
        ]}
      />

      <DynamicListField
        title="Education"
        items={resume.education || []}
        onChange={(v) => updateList('education', v)}
        emptyItem={{
          institution: '', degree: '', field: '', startDate: '', endDate: '', description: '',
        }}
        fields={[
          { key: 'institution', label: 'Institution' },
          { key: 'degree', label: 'Degree' },
          { key: 'field', label: 'Field of Study' },
          { key: 'startDate', label: 'Start' },
          { key: 'endDate', label: 'End' },
          { key: 'description', label: 'Notes', type: 'textarea', full: true },
        ]}
      />

      <DynamicListField
        title="Skills"
        items={resume.skills || []}
        onChange={(v) => updateList('skills', v)}
        emptyItem={{ name: '', level: '' }}
        fields={[
          { key: 'name', label: 'Skill' },
          { key: 'level', label: 'Level (optional)' },
        ]}
      />

      <DynamicListField
        title="Projects"
        items={resume.projects || []}
        onChange={(v) => updateList('projects', v)}
        emptyItem={{ name: '', url: '', technologies: '', description: '' }}
        fields={[
          { key: 'name', label: 'Project Name' },
          { key: 'url', label: 'URL' },
          { key: 'technologies', label: 'Technologies' },
          { key: 'description', label: 'Description', type: 'textarea', full: true },
        ]}
      />

      <DynamicListField
        title="Certifications"
        items={resume.certifications || []}
        onChange={(v) => updateList('certifications', v)}
        emptyItem={{ name: '', issuer: '', date: '', url: '' }}
        fields={[
          { key: 'name', label: 'Name' },
          { key: 'issuer', label: 'Issuer' },
          { key: 'date', label: 'Date' },
          { key: 'url', label: 'URL' },
        ]}
      />

      <ThemeCustomizer theme={resume.theme} onChange={updateTheme} />

      <SectionOrder order={resume.sectionOrder || []} onChange={updateOrder} />
    </div>
  );
}
