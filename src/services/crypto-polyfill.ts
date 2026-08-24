import * as Crypto from 'expo-crypto';

if (typeof global.crypto !== 'object') {
  // @ts-expect-error - shim mínimo para que crypto-js encuentre un RNG seguro en RN
  global.crypto = {};
}

if (typeof global.crypto.getRandomValues !== 'function') {
  // @ts-expect-error - Crypto.getRandomValues tiene la misma firma que la Web Crypto API
  global.crypto.getRandomValues = Crypto.getRandomValues;
}
