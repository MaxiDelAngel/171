import './crypto-polyfill';

import * as Crypto from 'expo-crypto';
import CryptoJS from 'crypto-js';

export async function seedFromImage(base64: string): Promise<string> {
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, base64);
}

export function encryptMessage(message: string, seed: string): string {
  return CryptoJS.AES.encrypt(message, seed).toString();
}

export function decryptMessage(ciphertext: string, seed: string): string {
  return CryptoJS.AES.decrypt(ciphertext, seed).toString(CryptoJS.enc.Utf8);
}

const PASSWORD_CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

// salt permite generar otra contraseña con el mismo seed, sin pedir otra foto
export async function generatePassword(seed: string, length = 16, salt = 0): Promise<string> {
  const source = salt === 0 ? seed : await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `${seed}:${salt}`);
  const bytes = source.match(/.{1,2}/g) ?? [];

  let password = '';
  for (let i = 0; i < length; i++) {
    const byte = parseInt(bytes[i % bytes.length], 16);
    password += PASSWORD_CHARS[byte % PASSWORD_CHARS.length];
  }
  return password;
}

export type AvalancheResult = {
  diffBits: number;
  totalBits: number;
  diffPercent: number;
};

export function avalancheDiff(hashA: string, hashB: string): AvalancheResult {
  const bytesA = hashA.match(/.{1,2}/g) ?? [];
  const bytesB = hashB.match(/.{1,2}/g) ?? [];
  const length = Math.min(bytesA.length, bytesB.length);

  let diffBits = 0;
  for (let i = 0; i < length; i++) {
    let xor = parseInt(bytesA[i], 16) ^ parseInt(bytesB[i], 16);
    while (xor > 0) {
      diffBits += xor & 1;
      xor >>= 1;
    }
  }

  const totalBits = length * 8;
  return { diffBits, totalBits, diffPercent: totalBits === 0 ? 0 : (diffBits / totalBits) * 100 };
}
