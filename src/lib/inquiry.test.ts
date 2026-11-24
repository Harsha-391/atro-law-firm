import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inquirySchema } from './inquiry.ts';

const valid = {
  name: 'Asha Verma',
  email: 'asha@example.com',
  phone: '',
  practice: '',
  message: 'A supplier has not paid our last three invoices.',
  website: '',
};

test('accepts a complete inquiry with optional fields empty', () => {
  assert.equal(inquirySchema.safeParse(valid).success, true);
});

test('rejects bad email, short message, bad phone and a filled honeypot', () => {
  const r = inquirySchema.safeParse({ ...valid, email: 'asha@', message: 'help', phone: 'abc', website: 'spam.example' });
  assert.equal(r.success, false);
  assert.deepEqual(r.error?.issues.map((i) => i.path[0]).sort(), ['email', 'message', 'phone', 'website']);
});

test('accepts an international phone number', () => {
  assert.equal(inquirySchema.safeParse({ ...valid, phone: '+91 11 4000 0184' }).success, true);
});
