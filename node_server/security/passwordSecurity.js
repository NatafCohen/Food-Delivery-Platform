// security/passwordSecurity.js
// Password hashing with Node's built-in scrypt: a random salt per password,
// and a constant-time comparison on login. Stored format: scrypt$<salt>$<hash>
import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';

const KEY_LENGTH = 64;
const SALT_BYTES = 16;

export const hashPassword = (password) => {
    if (!password) return '';
    const salt = randomBytes(SALT_BYTES).toString('hex');
    const hash = scryptSync(password, salt, KEY_LENGTH).toString('hex');
    return `scrypt$${salt}$${hash}`;
};

// Returns true if the plain password matches the stored hash
export const verifyPassword = (password, storedHash) => {
    if (!password || typeof storedHash !== 'string') return false;
    const [scheme, salt, hash] = storedHash.split('$');
    if (scheme !== 'scrypt' || !salt || !hash) return false;

    const expected = Buffer.from(hash, 'hex');
    const actual = scryptSync(password, salt, expected.length);
    return expected.length === actual.length && timingSafeEqual(expected, actual);
};
