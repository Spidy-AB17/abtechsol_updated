// node --experimental-strip-types scripts/validation.test.mjs
import assert from 'node:assert/strict';
import { validateEmail, validateNewPassword, validatePhone, validateName, validateHttpsUrl, authErrorMessage } from '../src/services/validation.ts';

assert.equal(validateEmail('a@b.co'), '');
assert.notEqual(validateEmail('a@b'), '');
assert.notEqual(validateEmail('a @b.com'), '');
assert.notEqual(validateEmail(''), '');
assert.equal(validateNewPassword('Intern2027'), '');
assert.notEqual(validateNewPassword('short1'), '');
assert.notEqual(validateNewPassword('onlyletters'), '');
assert.notEqual(validateNewPassword('12345678'), '');
assert.notEqual(validateNewPassword('a1'.repeat(37)), '');
assert.equal(validatePhone('+91 98765 43210'), '');
assert.equal(validatePhone('9876543210'), '');
assert.notEqual(validatePhone('call me'), '');
assert.notEqual(validatePhone('123'), '');
assert.equal(validateName('Asha K'), '');
assert.notEqual(validateName(' a '), '');
assert.equal(validateHttpsUrl(''), '');
assert.equal(validateHttpsUrl('https://github.com/asha'), '');
assert.notEqual(validateHttpsUrl('javascript:alert(1)'), '');
assert.notEqual(validateHttpsUrl('http://x.com'), '');
assert.equal(authErrorMessage({ code: 'invalid_credentials' }), 'Email or password is incorrect.');
assert.match(authErrorMessage({ status: 429 }), /Too many/);
console.log('validation: all assertions passed');
