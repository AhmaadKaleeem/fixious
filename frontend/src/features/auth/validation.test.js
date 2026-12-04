import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  firstInvalidField,
  maskEmail,
  validateEmail,
  validateExistingPassword,
  validateFullName,
  validateNewPassword,
  validatePasswordConfirmation,
} from './validation.js'

test('full name requires 2 to 80 trimmed characters', () => {
  assert.ok(validateFullName('   '))
  assert.ok(validateFullName('A'))
  assert.ok(validateFullName('a'.repeat(81)))
  assert.equal(validateFullName('  Ayesha Khan '), '')
})

test('email must look like an address', () => {
  assert.ok(validateEmail(''))
  assert.ok(validateEmail('no-at-sign'))
  assert.ok(validateEmail('a@b'))
  assert.equal(validateEmail(' ayesha@example.com '), '')
})

test('new password allows a 12 to 128 character passphrase', () => {
  assert.ok(validateNewPassword(''))
  assert.ok(validateNewPassword('shortpass'))
  assert.ok(validateNewPassword('x'.repeat(129)))
  assert.equal(validateNewPassword('four plain words here'), '')
  assert.equal(validateNewPassword('x'.repeat(12)), '')
})

test('existing password only needs a value', () => {
  assert.ok(validateExistingPassword(''))
  assert.equal(validateExistingPassword('a'), '')
})

test('confirmation must match', () => {
  assert.ok(validatePasswordConfirmation('abc', ''))
  assert.ok(validatePasswordConfirmation('abc', 'abd'))
  assert.equal(validatePasswordConfirmation('abc', 'abc'), '')
})

test('maskEmail hides most of the local part and keeps the domain', () => {
  assert.equal(maskEmail('ayesha@example.com'), 'a*****@example.com')
  assert.equal(maskEmail('a@example.com'), 'a**@example.com')
  assert.equal(maskEmail('not-an-email'), 'not-an-email')
})

test('firstInvalidField follows field order', () => {
  assert.equal(firstInvalidField({ b: 'x', a: 'y' }, ['a', 'b']), 'a')
  assert.equal(firstInvalidField({ a: '' }, ['a']), undefined)
})
