import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto';
export function createId(prefix) {
    return `${prefix}-${randomUUID()}`;
}
export function createToken() {
    return randomBytes(32).toString('hex');
}
export function createLicenseKey(prefix) {
    const segments = Array.from({ length: 4 }, () => randomBytes(2).toString('hex').toUpperCase());
    return `THCZ-${prefix.toUpperCase()}-${segments.join('-')}`;
}
export function createPassword(length = 18) {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^*-_';
    const bytes = randomBytes(length);
    let password = '';
    for (let index = 0; index < length; index += 1) {
        password += alphabet[bytes[index] % alphabet.length];
    }
    return password;
}
export function hashPassword(password) {
    const salt = randomBytes(16).toString('hex');
    const derived = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${derived}`;
}
export function verifyPassword(password, passwordHash) {
    const [salt, expected] = passwordHash.split(':');
    if (!salt || !expected) {
        return false;
    }
    const actual = scryptSync(password, salt, 64);
    const expectedBuffer = Buffer.from(expected, 'hex');
    if (actual.length !== expectedBuffer.length) {
        return false;
    }
    return timingSafeEqual(actual, expectedBuffer);
}
