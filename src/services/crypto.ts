import "./crypto-polyfill";

import CryptoJS from "crypto-js";
import * as Crypto from "expo-crypto";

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
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

export async function generatePassword(
  seed: string,
  length = 16,
  salt = 0,
): Promise<string> {
  const source =
    salt === 0
      ? seed
      : await Crypto.digestStringAsync(
          Crypto.CryptoDigestAlgorithm.SHA256,
          `${seed}:${salt}`,
        );
  const bytes = source.match(/.{1,2}/g) ?? [];

  let password = "";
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
  bits: boolean[];
};

export function avalancheDiff(hashA: string, hashB: string): AvalancheResult {
  const bytesA = hashA.match(/.{1,2}/g) ?? [];
  const bytesB = hashB.match(/.{1,2}/g) ?? [];
  const length = Math.min(bytesA.length, bytesB.length);

  const bits: boolean[] = [];
  let diffBits = 0;
  for (let i = 0; i < length; i++) {
    const xor = parseInt(bytesA[i], 16) ^ parseInt(bytesB[i], 16);
    for (let bit = 7; bit >= 0; bit--) {
      const differs = ((xor >> bit) & 1) === 1;
      bits.push(differs);
      if (differs) diffBits++;
    }
  }

  const totalBits = length * 8;
  return {
    diffBits,
    totalBits,
    diffPercent: totalBits === 0 ? 0 : (diffBits / totalBits) * 100,
    bits,
  };
}
