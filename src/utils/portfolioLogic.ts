import type {
  InquiryFormErrors,
  InquiryFormValues,
  Project,
  ProjectCategory,
  ProjectTypeOption,
} from '../types/portfolio';

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterProjects(
  projects: readonly Project[],
  category: ProjectCategory
): Project[] {
  if (category === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function countProjectsByCategory(
  projects: readonly Project[]
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    All: projects.length,
    'Business Sites': 0,
    'E-Commerce': 0,
    'Web Apps': 0,
  };

  for (const project of projects) {
    counts[project.category] += 1;
  }

  return counts;
}

export function mapCategoryToProjectType(
  category: Exclude<ProjectCategory, 'All'>
): ProjectTypeOption {
  if (category === 'Business Sites') {
    return 'Full Business Website';
  }
  return 'Custom Web App / E-Commerce';
}

export function getAdjacentProjectId(
  projects: readonly Project[],
  currentId: string,
  direction: 'next' | 'prev'
): string | null {
  if (projects.length === 0) {
    return null;
  }
  const index = projects.findIndex((p) => p.id === currentId);
  if (index === -1) {
    return projects[0].id;
  }
  const offset = direction === 'next' ? 1 : -1;
  const targetIndex = (index + offset + projects.length) % projects.length;
  return projects[targetIndex].id;
}

export function validateInquiryForm(values: InquiryFormValues): InquiryFormErrors {
  const errors: InquiryFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedDetails = values.details.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (for example, name@company.com).';
  }

  if (!trimmedDetails) {
    errors.details = 'Please share a brief overview of your project and goals.';
  } else if (trimmedDetails.length < 20) {
    errors.details = 'Add a little more context (at least 20 characters) so I can give a helpful reply.';
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
