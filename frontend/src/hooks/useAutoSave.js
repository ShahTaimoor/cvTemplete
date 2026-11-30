import { useCallback, useRef } from 'react';
import { useDebouncedSave } from './useDebouncedSave';
import { useDispatch } from 'react-redux';
import { saveResume } from '../store/resumeSlice';
import { useToast } from './useToast';

export const useAutoSave = (resume, delay = 2000) => {
  const dispatch = useDispatch();
  const toast = useToast();
  // Tracks whether we've already surfaced an error for the current run of
  // failures, so a user who keeps typing during an outage sees one toast,
  // not one per debounce tick. Clears the moment a save succeeds again.
  const hasShownErrorRef = useRef(false);

  const save = useCallback(async () => {
    const result = await dispatch(
      saveResume({
        id: resume._id,
        payload: {
          title: resume.title,
          personal: resume.personal,
          summary: resume.summary,
          education: resume.education,
          experience: resume.experience,
          skills: resume.skills,
          projects: resume.projects,
          certifications: resume.certifications,
          sectionOrder: resume.sectionOrder,
          templateSlug: resume.templateSlug,
          theme: resume.theme,
        },
      })
    );

    if (saveResume.rejected.match(result)) {
      if (!hasShownErrorRef.current) {
        hasShownErrorRef.current = true;
        toast.error(result.payload || 'Failed to save changes — please check your connection.');
      }
    } else {
      hasShownErrorRef.current = false;
    }
  }, [resume, dispatch, toast]);

  useDebouncedSave(resume?._id ? JSON.stringify(resume) : null, save, delay);
};
