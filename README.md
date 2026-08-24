# Cifrado con Lámpara de Lava

A mobile app that turns a photo of a real lava lamp into cryptographic key material — using the lamp's physical randomness as an entropy source, the same idea behind Cloudflare's [LavaRand](https://blog.cloudflare.com/randomness-101-lavarand-in-production/).

## How it works

1. **Pick a photo** of the lamp from your gallery. Its base64 data gets hashed with SHA-256 — that hash is the *seed*, unique to that exact photo and never reproducible from a different one.
2. **Encrypt / decrypt a message** with AES, keyed by the seed. Only the ciphertext and the image hash ever leave the device — the seed and the plaintext never do.
3. **Generate a password** derived from the same seed.
4. **See the avalanche effect** live: pick two near-identical photos of the lamp and compare how wildly different their hashes are, bit by bit — a one-pixel difference should flip roughly half the output.

Every encrypted message is logged to Supabase as an audit trail (`image_hash` + `ciphertext` only — see [Security](#security) below).

## Stack

- [Expo](https://expo.dev) + expo-router (managed workflow, TypeScript)
- `expo-image-picker` — select photos from the gallery (no live camera capture)
- `expo-crypto` — SHA-256 hashing
- `crypto-js` — AES encrypt/decrypt
- `expo-secure-store` — persist the derived seed on-device
- `expo-linear-gradient` — lava-lamp-themed background
- `@supabase/supabase-js` — audit log backend

## Setup

```bash
npm install
```

Create a `.env` file with your Supabase credentials — see [SETUP.md](./SETUP.md) for the exact format and the full project structure.

```bash
npx expo start
```

Scan the QR code with [Expo Go](https://expo.dev/go) on your phone.

## Security

The `encrypted_messages` table only ever stores `image_hash` and `ciphertext`; the `vault_items` table (used for the password vault) only stores `image_hash`, `label`, and `encrypted_value`:

```sql
create table encrypted_messages (
  id uuid default gen_random_uuid() primary key,
  image_hash text not null,
  ciphertext text not null,
  created_at timestamp with time zone default now()
);

create table vault_items (
  id uuid default gen_random_uuid() primary key,
  image_hash text not null,
  label text not null,
  encrypted_value text not null,
  created_at timestamp with time zone default now()
);
```

The seed (derived from the photo) and the plaintext message/value are never sent anywhere — they only ever exist on-device.
