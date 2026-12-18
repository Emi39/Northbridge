import assert from 'node:assert/strict';
import test from 'node:test';
import {PROJECTS} from '../data/siteConfig';
import {
  countProjectsByCategory,
  filterProjects,
  getAdjacentProjectId,
  hasValidationErrors,
  mapCategoryToProjectType,
  validateInquiryForm,
} from './portfolioLogic';

test('filterProjects returns all projects when category is All', () => {
  const result = filterProjects(PROJECTS, 'All');
  assert.equal(result.length, PROJECTS.length);
  assert.notEqual(result, PROJECTS);
});

test('filterProjects filters accurately by category', () => {
  const ecommerce = filterProjects(PROJECTS, 'E-Commerce');
  assert.equal(ecommerce.length, 2);
  assert.ok(ecommerce.every((p) => p.category === 'E-Commerce'));

  const webApps = filterProjects(PROJECTS, 'Web Apps');
  assert.equal(webApps.length, 2);
  assert.ok(webApps.every((p) => p.category === 'Web Apps'));

  const business = filterProjects(PROJECTS, 'Business Sites');
  assert.equal(business.length, 2);
  assert.ok(business.every((p) => p.category === 'Business Sites'));
});

test('countProjectsByCategory tallies every category accurately', () => {
  const counts = countProjectsByCategory(PROJECTS);
  assert.deepEqual(counts, {
    All: 6,
    'Business Sites': 2,
    'E-Commerce': 2,
    'Web Apps': 2,
  });
});

test('getAdjacentProjectId wraps smoothly in both directions', () => {
  const firstId = PROJECTS[0].id;
  const lastId = PROJECTS[PROJECTS.length - 1].id;

  assert.equal(getAdjacentProjectId(PROJECTS, firstId, 'prev'), lastId);
  assert.equal(getAdjacentProjectId(PROJECTS, lastId, 'next'), firstId);
  assert.equal(getAdjacentProjectId(PROJECTS, firstId, 'next'), PROJECTS[1].id);
  assert.equal(getAdjacentProjectId([], firstId, 'next'), null);
});

test('mapCategoryToProjectType maps portfolio categories to inquiry project types', () => {
  assert.equal(
    mapCategoryToProjectType('Business Sites'),
    'Full Business Website'
  );
  assert.equal(
    mapCategoryToProjectType('E-Commerce'),
    'Custom Web App / E-Commerce'
  );
  assert.equal(
    mapCategoryToProjectType('Web Apps'),
    'Custom Web App / E-Commerce'
  );
});

test('validateInquiryForm flags missing name, invalid email, and short details', () => {
  const errors = validateInquiryForm({
    name: ' ',
    email: 'not-an-email',
    projectType: 'Landing Page',
    budget: 'Under $3,000',
    details: 'Too short',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.details);
});

test('validateInquiryForm accepts valid inquiry submissions', () => {
  const errors = validateInquiryForm({
    name: 'Jordan Patel',
    email: 'jordan@harborstudio.ca',
    projectType: 'Full Business Website',
    budget: '$3,000 – $6,000',
    details:
      'We are redesigning our consulting firm website and want to launch in Q1 with a faster CMS.',
  });

  assert.equal(hasValidationErrors(errors), false);
  assert.deepEqual(errors, {});
});
