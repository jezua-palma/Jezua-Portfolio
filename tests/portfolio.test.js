import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { CONTACT_EMAIL, HCAPTCHA_SITE_KEY, WEB3FORMS_ACCESS_KEY } from '../src/contact.js';
import { certifications, getAge, projects, resumeCertifications } from '../src/data/portfolio.js';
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

test('certifications are shared across the portfolio and resume', () => {
  assert.equal(certifications.length, 9);
  assert.ok(certifications.every(({ title, issuer, date, img }) => title && issuer && date && img));
});

test('resume replaces the two older SoloLearn courses with the supplied DICT certificates', () => {
  const resumeTitles = resumeCertifications.map(({ title }) => title);
  const newCertificates = certifications.filter(({ title }) =>
    ['Internet of Things Using Arduino in TinkerCad', 'Advanced Level of Software Engineering'].includes(title),
  );

  assert.equal(resumeCertifications.length, 7);
  assert.ok(!resumeTitles.includes('Introduction to C#'));
  assert.ok(!resumeTitles.includes('Introduction to HTML'));
  assert.ok(newCertificates.every(({ title, img }) =>
    resumeTitles.includes(title) && existsSync(fileURLToPath(new URL(`../public${img}`, import.meta.url))),
  ));
});

test('projects use shared portfolio data with complete case-study details', () => {
  assert.equal(projects.length, 11);
  assert.ok(projects.every(({ id, title, category, details }) =>
    id && title && category && details.problem && details.solution && details.features.length,
  ));
});

test('assistant responses use current shared profile data', () => {
  assert.match(getAssistantResponse('what is his age').text, /23 years old/);
  assert.match(getAssistantResponse('how can I email him').text, /jezua\.palma1011@gmail\.com/);
  assert.equal(getAssistantResponse('weather in Tokyo'), null);
});
