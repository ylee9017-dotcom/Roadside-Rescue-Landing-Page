import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatPhoneNumber,
  cleanPhoneForTel,
  generateGoogleMapsLink,
  estimateETA,
  generateTicketNumber,
} from './formatters';
import { isValidPhone, validateDispatchForm } from './validation';

test('formatPhoneNumber formats raw 10-digit strings into US format', () => {
  assert.equal(formatPhoneNumber('5128839247'), '(512) 883-9247');
  assert.equal(formatPhoneNumber('512-883-9247'), '(512) 883-9247');
  assert.equal(formatPhoneNumber('123'), '123');
  assert.equal(formatPhoneNumber('512883'), '(512) 883');
});

test('cleanPhoneForTel standardizes phone for tel: links with country code', () => {
  assert.equal(cleanPhoneForTel('(512) 883-9247'), '+15128839247');
  assert.equal(cleanPhoneForTel('15128839247'), '+15128839247');
});

test('generateGoogleMapsLink creates precision pin link', () => {
  const link = generateGoogleMapsLink(30.267153, -97.743061);
  assert.equal(link, 'https://maps.google.com/?q=30.267153,-97.743061');
});

test('estimateETA computes expected arrival time according to zone & service', () => {
  assert.equal(estimateETA('jump_start', 'Travis County'), 12);
  assert.equal(estimateETA('emergency_tow', 'Travis County'), 15);
  assert.equal(estimateETA('winch_recovery', 'Hays County'), 24);
});

test('generateTicketNumber generates APX- prefix with 4 digits', () => {
  const ticket = generateTicketNumber();
  assert.match(ticket, /^APX-\d{4}$/);
});

test('isValidPhone correctly validates US numbers', () => {
  assert.equal(isValidPhone('5128839247'), true);
  assert.equal(isValidPhone('(512) 883-9247'), true);
  assert.equal(isValidPhone('15128839247'), true);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone(''), false);
});

test('validateDispatchForm catches empty required fields', () => {
  const result = validateDispatchForm({});
  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.location);
  assert.ok(result.errors.vehicle);
  assert.ok(result.errors.serviceIssue);
});

test('validateDispatchForm succeeds with valid complete inputs', () => {
  const result = validateDispatchForm({
    fullName: 'Marcus Vance',
    phone: '(512) 883-9247',
    location: 'I-35 Exit 234 at 6th St',
    vehicle: '2022 Ford F-150',
    serviceIssue: 'emergency_tow',
  });
  assert.equal(result.isValid, true);
  assert.equal(Object.keys(result.errors).length, 0);
});
