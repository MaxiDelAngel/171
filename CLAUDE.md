@AGENTS.md

# Project Context — Cifrado con Lámpara de Lava

## Overview

Mobile app (Expo/React Native) that uses photos of a real lava lamp as a physical entropy source to derive cryptographic key material. A photo is hashed (SHA-256) into a unique, non-reproducible seed, which is then used to:

1. Encrypt/decrypt messages (AES via crypto-js)
2. Generate high-entropy passwords derived from the seed
3. Demonstrate the avalanche effect (comparing hashes of near-identical photos of the same lamp)
4. Log ciphertext + image hash to Supabase as an audit trail (never the plaintext or seed); vault items (label + encrypted value) are logged the same way

This is a school project. Deadline pressure: originally scoped for ~5 hours of work total. Prioritize simple, working code over polish.

## Stack

- Expo (React Native), managed workflow
- `expo-image-picker` — select lava lamp photo from gallery (NOT camera; photos are pre-taken, live capture is out of scope)
- `expo-crypto` — SHA-256 hashing
- `expo-secure-store` — store the derived seed locally
- `crypto-js` — AES encrypt/decrypt
- `expo-linear-gradient` — lava-lamp-themed background
- `@supabase/supabase-js` + `@react-native-async-storage/async-storage` + `react-native-url-polyfill` — Supabase client
- Target device for testing: iPhone 14 Plus via Expo Go

## Current file structure

```
cifrado-lava/
  index.js              # includes react-native-url-polyfill/auto import
  App.js                # main screen: picker, encrypt/decrypt, password gen, avalanche, Supabase insert
  utils/
    crypto.js           # seedFromImage, encryptMessage, decryptMessage, generatePassword, avalancheDiff
    supabase.js          # supabase client (needs real URL + anon key)
```

All of the above files already have working code (provided in a prior planning conversation, not written with Claude Code). Treat them as the current baseline — read them before proposing changes, don't rewrite from scratch.

## Supabase schema (already created)

```sql
create table encrypted_messages (
  id uuid default gen_random_uuid() primary key,
  image_hash text not null,
  ciphertext text not null,
  created_at timestamp with time zone default now()
);

alter table encrypted_messages enable row level security;

create policy "Allow public insert" on encrypted_messages
  for insert to anon with check (true);

create policy "Allow public read" on encrypted_messages
  for select to anon using (true);
```

```sql
create table vault_items (
  id uuid default gen_random_uuid() primary key,
  image_hash text not null,
  label text not null,
  encrypted_value text not null,
  created_at timestamp with time zone default now()
);

alter table vault_items enable row level security;

create policy "Allow public insert" on vault_items
  for insert to anon with check (true);

create policy "Allow public read" on vault_items
  for select to anon using (true);

create policy "Allow public delete" on vault_items
  for delete to anon using (true);
```

Security note: `encrypted_messages` stores only `image_hash` and `ciphertext`; `vault_items` stores `image_hash`, `label`, and `encrypted_value` — never the seed or the plaintext message/value in either table. Don't change this without flagging it.

## Key design decisions (don't relitigate these)

- No live camera capture — photos are selected from the gallery, taken in advance.
- The "entropy" argument doesn't depend on capturing live in front of the class: a lava lamp physically cannot reproduce the same blob pattern twice, so any photo of it is still a non-reproducible physical state.
- Seed = SHA-256 of the photo's base64 string (not per-pixel extraction — keeps it simple and fast to build).
- Password generator and avalanche-diff are derived from the same seed pipeline, not separate systems.
- UI is a single-screen scrollable layout with card sections; no navigation library needed.

## Still pending / next steps

- [ ] Plug in real Supabase URL + anon key in `utils/supabase.js`
- [ ] Test end-to-end flow on iPhone 14 Plus via Expo Go
- [ ] Verify avalanche-effect comparison looks good with the actual sample photos (18 lava lamp photos of the same lamp, similar moments, available for testing — good for showing near-identical inputs → very different hashes)
- [ ] Polish/QA pass on UI (spacing, error states when Supabase insert fails, empty states)
- [ ] Record a short demo video as backup in case live demo fails in class

## Presentation narrative (for reference — keep in Spanish, this is the actual script)

Opens with the 2008 Debian OpenSSL bug (weak entropy → predictable SSH keys), contrasts with Cloudflare's LavaRand (real lava lamps used for entropy in production), demonstrates the avalanche effect live with two near-identical photos, and closes by connecting it to a real problem: crypto wallet seed phrases being lost or stolen, framing physical entropy as a potential building block for better key-recovery systems.

## User's working style (apply throughout)

- Full-stack dev, comfortable with TS/JS/React/RN/Expo/Node/Python/Postgres — no need to over-explain basics.
- Wants concise, direct answers; ready-to-use code, not pseudocode.
- Don't touch files/code unrelated to the current request.
- Prefers the simplest working solution over abstractions; flag over-engineering if asked for it.
- Code, commits, and technical docs in English; conversation in Spanish.
