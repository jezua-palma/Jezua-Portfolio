import assert from 'node:assert/strict';
import test from 'node:test';
import { CONTACT_EMAIL, HCAPTCHA_SITE_KEY, WEB3FORMS_ACCESS_KEY } from '../src/contact.js';
import {
  certifications,
  developmentProcess,
  getAge,
  navigation,
  projects,
  resumeCertifications,
  techStackItems,
} from '../src/data/portfolio.js';
import { getAssistantResponse } from '../src/data/responses.js';

test('contact form has public Web3Forms and hCaptcha configuration', () => {
  assert.equal(CONTACT_EMAIL, 'jezua.palma1011@gmail.com');
  assert.ok(WEB3FORMS_ACCESS_KEY);
  assert.ok(HCAPTCHA_SITE_KEY);
});

test('age calculation handles birthdays before and on the birthday', () => {
  assert.equal(getAge(new Date('2026-10-10T12:00:00')), 22);
  assert.equal(getAge(new Date('2026-10-11T12:00:00')), 23);
});

test('new certificates are shown in the portfolio and replace the older resume entries', () => {
  assert.equal(certifications.length, 9);
  assert.ok(certifications.every(({ title, issuer, date, img }) => title && issuer && date && img));
  assert.equal(resumeCertifications.length, 7);
  assert.ok(resumeCertifications.some(({ title }) => title === 'Internet of Things Using Arduino in TinkerCad'));
  assert.ok(resumeCertifications.some(({ title }) => title === 'Advanced Level of Software Engineering'));
  assert.ok(resumeCertifications.every(({ title }) =>
    title !== 'Introduction to C#' && title !== 'Introduction to HTML',
  ));
});

test('projects use shared portfolio data with complete case-study details', () => {
  assert.equal(projects.length, 11);
  assert.equal(new Set(projects.map(({ id }) => id)).size, projects.length);
  assert.ok(projects.every(({ id }) => /^[a-z0-9-]+$/.test(id)));
  assert.ok(projects.every(({ id, title, category, details }) =>
    id && title && category && details.problem && details.solution && details.features.length,
  ));
});

test('navigation and process match the redesigned portfolio sections', () => {
  assert.deepEqual(navigation.map(({ name }) => name), [
    'Home', 'Projects', 'Services', 'About', 'Tech Stack', 'Contact',
  ]);
  assert.deepEqual(navigation.map(({ href }) => href), [
    '/', '/projects', '/services', '/about', '/tech-stack', '/contact',
  ]);
  assert.equal(new Set(navigation.map(({ href }) => href)).size, navigation.length);
  assert.equal(developmentProcess.length, 6);
  assert.ok(developmentProcess.every(({ number, title, desc }) => number && title && desc));
});

test('tech stack carousel data covers web development and design tools', () => {
  assert.ok(techStackItems.length >= 18);
  assert.ok(techStackItems.some(({ name }) => name === 'React'));
  assert.ok(techStackItems.some(({ name }) => name === 'Figma'));
  assert.ok(techStackItems.every(({ name, category, icon }) => name && category && icon));
});

test('assistant responses use current shared profile data', () => {
  assert.match(getAssistantResponse('what is his age').text, /23 years old/);
  assert.match(getAssistantResponse('how can I email him').text, /jezua\.palma1011@gmail\.com/);
  assert.equal(getAssistantResponse('weather in Tokyo'), null);
});
