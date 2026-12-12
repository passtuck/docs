---
title: "Security and encryption"
description: "Questions about encryption, data protection and Passtuck security."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What does the Passtuck server see?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Your account email, team members and their roles, and when changes were made and by whom. Item names, website addresses, logins, passwords and notes reach the server only in encrypted form. The full list is in the Privacy Policy.\"}}, {\"@type\": \"Question\", \"name\": \"What is post-quantum encryption in Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The keys you share with your team are protected in a hybrid way: classic ECDH P‑256 key exchange plus ML‑KEM‑768, the NIST FIPS 203 standard. To decrypt such data an attacker would have to break both algorithms, so it’s protected against future quantum computers too.\"}}, {\"@type\": \"Question\", \"name\": \"Why protect against quantum computers now?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Encrypted data can be stolen today and decrypted years later, once powerful enough quantum computers exist. Passwords live a long time, so it’s worth protecting them in advance — just like Signal, Apple, Google Chrome and Cloudflare do.\"}}, {\"@type\": \"Question\", \"name\": \"What happens if the Passtuck server is hacked?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The attacker gets only ciphertext. Without users’ master passwords it can’t be decrypted — which is why your master password should be long and not used anywhere else.\"}}, {\"@type\": \"Question\", \"name\": \"How is account sign-in protected?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"With your master password, two-factor authentication using a code from an authenticator app, backup codes and passkeys. The owner can make 2FA mandatory for the whole team.\"}}, {\"@type\": \"Question\", \"name\": \"What is the verification code in settings?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A short fingerprint of your public key. Tell it to the admin when they grant you access — that way they can confirm the key really belongs to you and hasn’t been swapped.\"}}, {\"@type\": \"Question\", \"name\": \"How does Passtuck check passwords for breaches?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Using k‑anonymity: a SHA‑1 hash of the password is computed on your device, and only the first 5 characters are sent out. The match is found on your device, so the password itself goes nowhere.\"}}, {\"@type\": \"Question\", \"name\": \"Does the server see which websites I store?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Only if site icons are on: to show a logo, the app requests the icon by domain through our server. You can turn this off in Settings → Appearance → Site icons.\"}}, {\"@type\": \"Question\", \"name\": \"Where is the data stored?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The server and database are hosted by Railway Corporation. Vault items are stored there only in encrypted form. Backups are made regularly.\"}}, {\"@type\": \"Question\", \"name\": \"What should I do if I find a vulnerability?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Email security@passtuck.com. We’ll look into it and get back to you.\"}}]}"]]
---

# Security and encryption

## What does the Passtuck server see?

Your account email, team members and their roles, and when changes were made and by whom. Item names, website addresses, logins, passwords and notes reach the server only in encrypted form. The full list is in the Privacy Policy.

## What is post-quantum encryption in Passtuck?

The keys you share with your team are protected in a hybrid way: classic ECDH P‑256 key exchange plus ML‑KEM‑768, the NIST FIPS 203 standard. To decrypt such data an attacker would have to break both algorithms, so it’s protected against future quantum computers too.

## Why protect against quantum computers now?

Encrypted data can be stolen today and decrypted years later, once powerful enough quantum computers exist. Passwords live a long time, so it’s worth protecting them in advance — just like Signal, Apple, Google Chrome and Cloudflare do.

## What happens if the Passtuck server is hacked?

The attacker gets only ciphertext. Without users’ master passwords it can’t be decrypted — which is why your master password should be long and not used anywhere else.

## How is account sign-in protected?

With your master password, two-factor authentication using a code from an authenticator app, backup codes and passkeys. The owner can make 2FA mandatory for the whole team.

## What is the verification code in settings?

A short fingerprint of your public key. Tell it to the admin when they grant you access — that way they can confirm the key really belongs to you and hasn’t been swapped.

## How does Passtuck check passwords for breaches?

Using k‑anonymity: a SHA‑1 hash of the password is computed on your device, and only the first 5 characters are sent out. The match is found on your device, so the password itself goes nowhere.

## Does the server see which websites I store?

Only if site icons are on: to show a logo, the app requests the icon by domain through our server. You can turn this off in Settings → Appearance → Site icons.

## Where is the data stored?

The server and database are hosted by Railway Corporation. Vault items are stored there only in encrypted form. Backups are made regularly.

## What should I do if I find a vulnerability?

Email security@passtuck.com. We’ll look into it and get back to you.
