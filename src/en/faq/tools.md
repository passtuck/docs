---
title: "Free tools"
description: "Questions about the free Passtuck tools: breach check, generators, 2FA codes and more."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How does “Share a password” work?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The text is encrypted in your browser, and the key lives in the link after the # symbol, which browsers never send to the server. The link opens once and is valid for no more than 7 days.\"}}, {\"@type\": \"Question\", \"name\": \"Does the 2FA code generator store my secret?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The 2FA code generator, the password generator and the strength checker run entirely in your browser — nothing you enter is sent anywhere.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to type my password here?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The password never leaves your browser: we compute its SHA‑1 hash and send out only the first 5 characters. The service returns hundreds of similar hashes, and the match is found on your device.\"}}, {\"@type\": \"Question\", \"name\": \"Where does the breach data come from?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Passwords are checked against Have I Been Pwned, emails against the open XposedOrNot database, and usernames through the public LeakCheck API.\"}}, {\"@type\": \"Question\", \"name\": \"Nothing found — does that mean I’m fine?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It’s a good sign, but not a guarantee. Not every breach ends up in public databases, and a short or simple password can be guessed without any breach.\"}}, {\"@type\": \"Question\", \"name\": \"Do you store my email or username?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. We don’t store or log what you check. Emails go straight to XposedOrNot, usernames go through our server to LeakCheck without being recorded.\"}}, {\"@type\": \"Question\", \"name\": \"My password was found. What now?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Change it everywhere you used it, turn on two-factor authentication and never reuse it anywhere else.\"}}, {\"@type\": \"Question\", \"name\": \"How long should a password be?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"At least 16 characters for regular accounts and 20+ for email, banking and work services. Every extra character multiplies the number of combinations an attacker has to try.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to generate a password online?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Here — yes. The password is created in your browser by a cryptographic random number generator and is never sent anywhere. Neither the Passtuck server nor anyone else sees it.\"}}, {\"@type\": \"Question\", \"name\": \"How do I remember a complex password?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You don’t have to. Remember one master password and keep the rest in a password manager — it fills the right password on each site. For the master password, a phrase of several random words works well — switch the generator to “Passphrase” mode.\"}}, {\"@type\": \"Question\", \"name\": \"Can I use one password on several sites?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. If one site is breached, attackers will try that password everywhere else. Every service needs its own unique password.\"}}, {\"@type\": \"Question\", \"name\": \"How often should I change passwords?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Routine changes without a reason aren’t needed. Change a password if it appeared in a breach, someone shared it, or a person with access left the company.\"}}, {\"@type\": \"Question\", \"name\": \"What is a passphrase?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It’s a password made of several random words, like “Bagel-Tower-Hive-42-Atlas”. It’s easy to remember and type, and thanks to its length it’s as hard to guess as a random password of symbols.\"}}, {\"@type\": \"Question\", \"name\": \"How many words do I need?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Use 6–7 words for everyday accounts and 8 or more for your password manager’s master password or your email. Each extra word multiplies the number of combinations by hundreds.\"}}, {\"@type\": \"Question\", \"name\": \"Can I make up a phrase myself?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Better not. People pick song lyrics, quotes and words that belong together, and those are tried first. A strong phrase is made of words chosen at random.\"}}, {\"@type\": \"Question\", \"name\": \"Does anyone see the generated phrase?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The phrase is created in your browser with a cryptographic random number generator, never sent anywhere and never stored. Analytics don’t run on this page.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to check my real password here?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The score is calculated in your browser and the password is never sent to a server. For the breach check, only the first 5 characters of the SHA‑1 hash leave your device — the password can’t be recovered from them.\"}}, {\"@type\": \"Question\", \"name\": \"How is the time to crack calculated?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We estimate the number of possible combinations based on length, character set, dictionary words and sequences like “qwerty” or “12345”, then divide by the speed of modern cracking hardware — billions of guesses per second.\"}}, {\"@type\": \"Question\", \"name\": \"What is password entropy?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It’s a measure of unpredictability in bits. Each extra bit doubles the number of possibilities. Important accounts deserve 80+ bits — roughly 14 random characters or 6–7 random words.\"}}, {\"@type\": \"Question\", \"name\": \"Why is “P@ssw0rd!” considered weak?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Swapping letters for look-alike symbols (a → @, o → 0) is known to every cracking tool and gets tried first. Strength comes from randomness and length, not clever substitutions.\"}}, {\"@type\": \"Question\", \"name\": \"What if my password is weak or found in breaches?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Generate a new random password of 16–20 characters, change it everywhere you used the old one, and save it in a password manager so you don’t have to remember it.\"}}, {\"@type\": \"Question\", \"name\": \"Which PINs are the weakest?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Repeats (1111, 0000), sequences (1234, 4321), birth years (1985, 2001) and dates (0101, 3112). They’re tried first, so the generator rejects them.\"}}, {\"@type\": \"Question\", \"name\": \"How many digits should a PIN have?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Bank cards usually take 4 digits — there’s no choice there. For a phone, laptop or safe use 6 or more: each extra digit makes guessing 10 times harder.\"}}, {\"@type\": \"Question\", \"name\": \"Is a 4-digit PIN secure?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Only if the device locks after a few wrong attempts, like a bank card or SIM. Without such a limit, 10,000 combinations are tried in seconds.\"}}, {\"@type\": \"Question\", \"name\": \"Do you see the generated PINs?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The PIN is created in your browser with a cryptographic generator and never sent anywhere. Analytics don’t run on this page.\"}}, {\"@type\": \"Question\", \"name\": \"Why generate a username?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Using the same nickname everywhere lets anyone find all your accounts with one search and match them to breaches. A random username for each service makes both tracking and targeted attacks harder.\"}}, {\"@type\": \"Question\", \"name\": \"Are these usernames unique?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"There are millions of combinations, so a clash is unlikely, but we don’t check whether a name is taken on a particular site. If it is, just generate another one.\"}}, {\"@type\": \"Question\", \"name\": \"How do I remember random usernames?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Keep them in a password manager together with the password. Passtuck fills in both the username and password on the site for you.\"}}, {\"@type\": \"Question\", \"name\": \"Do you see the generated usernames?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Usernames are created in your browser and never sent anywhere.\"}}, {\"@type\": \"Question\", \"name\": \"What is a TOTP code?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It’s a one-time six-digit code for two-factor authentication. It’s calculated from a secret key and the current time per RFC 6238 and changes every 30 seconds — just like in Google Authenticator or Authy.\"}}, {\"@type\": \"Question\", \"name\": \"Where do I find the secret key?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"When a service shows a QR code to enable 2FA, there’s usually a link like “Can’t scan it?” or “Enter key manually”. That’s where the secret key is — a string of Latin letters and digits (Base32).\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to enter the secret key on this page?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The code is calculated in your browser; the key is never sent or stored anywhere. But a secret key gives full access to your second factor, so don’t enter it on sites you don’t trust and don’t send it in chats.\"}}, {\"@type\": \"Question\", \"name\": \"Why doesn’t the code work?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Most often the device clock is off. TOTP depends on time, so enable automatic clock sync. Also check whether the service uses a different period (60 seconds) or code length (8 digits).\"}}, {\"@type\": \"Question\", \"name\": \"How should a team store 2FA codes?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Keep the secret key next to the password in a shared encrypted vault. In Passtuck the 2FA code is shown right in the item and filled on the site together with the login — no need to send codes in chat.\"}}, {\"@type\": \"Question\", \"name\": \"How does a one-time link work?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The text is encrypted in your browser (AES‑256‑GCM), and the key goes only into the part of the link after “#”, which browsers never send to the server. After the first view the record is deleted — it can’t be read again.\"}}, {\"@type\": \"Question\", \"name\": \"Can Passtuck see my password?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The server stores only ciphertext without the key. Even with access to the database, we can’t decrypt it.\"}}, {\"@type\": \"Question\", \"name\": \"What if nobody opens the link?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It’s deleted automatically when the expiry time you choose at creation runs out.\"}}, {\"@type\": \"Question\", \"name\": \"What’s the safest way to share a login and password?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Send the username as a regular message and the password as a one-time link through a different channel. That way intercepting one message doesn’t give full access.\"}}, {\"@type\": \"Question\", \"name\": \"What if access is needed long-term?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"For ongoing work, a shared folder in a password manager is easier: access is granted and revoked in one click, and the password can be changed without resending it.\"}}, {\"@type\": \"Question\", \"name\": \"How do I join Wi-Fi with a QR code?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Open the camera on an iPhone or Android phone and point it at the code. The phone shows a “Join network” prompt — tap it, and there’s no password to type.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to enter my Wi-Fi password here?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The QR code is drawn in your browser; the network name and password are never sent anywhere or stored. Analytics don’t run on this page.\"}}, {\"@type\": \"Question\", \"name\": \"What if my network is hidden?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Turn on the “Hidden network” option. The code then carries a flag, and the phone will look for the network even though its name isn’t broadcast.\"}}, {\"@type\": \"Question\", \"name\": \"Where should I put the QR code?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"For guests and clients — at reception, in a meeting room or on a café table. It’s best to make guest Wi-Fi a separate network from your work one and change its password from time to time.\"}}, {\"@type\": \"Question\", \"name\": \"Why does a company need a password policy?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It sets the minimum rules: password length, 2FA, where passwords are stored and what happens when someone leaves. Without it everyone does their own thing, and passwords end up in chats and spreadsheets.\"}}, {\"@type\": \"Question\", \"name\": \"Should we force password changes every 90 days?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Current NIST SP 800-63B guidance advises against forced periodic changes: people just add a digit at the end. Change a password when there are signs of a breach or someone leaves the team.\"}}, {\"@type\": \"Question\", \"name\": \"Can I use the document as is?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes, it’s a ready template. Read it before approving and adjust it to how your company works. It isn’t legal advice.\"}}, {\"@type\": \"Question\", \"name\": \"Do you store the data from the generator?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The document is assembled in your browser; the company name and settings are never sent anywhere.\"}}]}"]]
---

# Free tools

## How does “Share a password” work?

The text is encrypted in your browser, and the key lives in the link after the # symbol, which browsers never send to the server. The link opens once and is valid for no more than 7 days.

## Does the 2FA code generator store my secret?

No. The 2FA code generator, the password generator and the strength checker run entirely in your browser — nothing you enter is sent anywhere.

## Is it safe to type my password here?

Yes. The password never leaves your browser: we compute its SHA‑1 hash and send out only the first 5 characters. The service returns hundreds of similar hashes, and the match is found on your device.

## Where does the breach data come from?

Passwords are checked against Have I Been Pwned, emails against the open XposedOrNot database, and usernames through the public LeakCheck API.

## Nothing found — does that mean I’m fine?

It’s a good sign, but not a guarantee. Not every breach ends up in public databases, and a short or simple password can be guessed without any breach.

## Do you store my email or username?

No. We don’t store or log what you check. Emails go straight to XposedOrNot, usernames go through our server to LeakCheck without being recorded.

## My password was found. What now?

Change it everywhere you used it, turn on two-factor authentication and never reuse it anywhere else.

## How long should a password be?

At least 16 characters for regular accounts and 20+ for email, banking and work services. Every extra character multiplies the number of combinations an attacker has to try.

## Is it safe to generate a password online?

Here — yes. The password is created in your browser by a cryptographic random number generator and is never sent anywhere. Neither the Passtuck server nor anyone else sees it.

## How do I remember a complex password?

You don’t have to. Remember one master password and keep the rest in a password manager — it fills the right password on each site. For the master password, a phrase of several random words works well — switch the generator to “Passphrase” mode.

## Can I use one password on several sites?

No. If one site is breached, attackers will try that password everywhere else. Every service needs its own unique password.

## How often should I change passwords?

Routine changes without a reason aren’t needed. Change a password if it appeared in a breach, someone shared it, or a person with access left the company.


## Passphrases

### What is a passphrase?

It’s a password made of several random words, like “Bagel-Tower-Hive-42-Atlas”. It’s easy to remember and type, and thanks to its length it’s as hard to guess as a random password of symbols.

### How many words do I need?

Use 6–7 words for everyday accounts and 8 or more for your password manager’s master password or your email. Each extra word multiplies the number of combinations by hundreds.

### Can I make up a phrase myself?

Better not. People pick song lyrics, quotes and words that belong together, and those are tried first. A strong phrase is made of words chosen at random.

### Does anyone see the generated phrase?

No. The phrase is created in your browser with a cryptographic random number generator, never sent anywhere and never stored. Analytics don’t run on this page.


## Password strength

### Is it safe to check my real password here?

Yes. The score is calculated in your browser and the password is never sent to a server. For the breach check, only the first 5 characters of the SHA‑1 hash leave your device — the password can’t be recovered from them.

### How is the time to crack calculated?

We estimate the number of possible combinations based on length, character set, dictionary words and sequences like “qwerty” or “12345”, then divide by the speed of modern cracking hardware — billions of guesses per second.

### What is password entropy?

It’s a measure of unpredictability in bits. Each extra bit doubles the number of possibilities. Important accounts deserve 80+ bits — roughly 14 random characters or 6–7 random words.

### Why is “P@ssw0rd!” considered weak?

Swapping letters for look-alike symbols (a → @, o → 0) is known to every cracking tool and gets tried first. Strength comes from randomness and length, not clever substitutions.

### What if my password is weak or found in breaches?

Generate a new random password of 16–20 characters, change it everywhere you used the old one, and save it in a password manager so you don’t have to remember it.


## PIN codes

### Which PINs are the weakest?

Repeats (1111, 0000), sequences (1234, 4321), birth years (1985, 2001) and dates (0101, 3112). They’re tried first, so the generator rejects them.

### How many digits should a PIN have?

Bank cards usually take 4 digits — there’s no choice there. For a phone, laptop or safe use 6 or more: each extra digit makes guessing 10 times harder.

### Is a 4-digit PIN secure?

Only if the device locks after a few wrong attempts, like a bank card or SIM. Without such a limit, 10,000 combinations are tried in seconds.

### Do you see the generated PINs?

No. The PIN is created in your browser with a cryptographic generator and never sent anywhere. Analytics don’t run on this page.


## Username generator

### Why generate a username?

Using the same nickname everywhere lets anyone find all your accounts with one search and match them to breaches. A random username for each service makes both tracking and targeted attacks harder.

### Are these usernames unique?

There are millions of combinations, so a clash is unlikely, but we don’t check whether a name is taken on a particular site. If it is, just generate another one.

### How do I remember random usernames?

Keep them in a password manager together with the password. Passtuck fills in both the username and password on the site for you.

### Do you see the generated usernames?

No. Usernames are created in your browser and never sent anywhere.


## 2FA codes

### What is a TOTP code?

It’s a one-time six-digit code for two-factor authentication. It’s calculated from a secret key and the current time per RFC 6238 and changes every 30 seconds — just like in Google Authenticator or Authy.

### Where do I find the secret key?

When a service shows a QR code to enable 2FA, there’s usually a link like “Can’t scan it?” or “Enter key manually”. That’s where the secret key is — a string of Latin letters and digits (Base32).

### Is it safe to enter the secret key on this page?

The code is calculated in your browser; the key is never sent or stored anywhere. But a secret key gives full access to your second factor, so don’t enter it on sites you don’t trust and don’t send it in chats.

### Why doesn’t the code work?

Most often the device clock is off. TOTP depends on time, so enable automatic clock sync. Also check whether the service uses a different period (60 seconds) or code length (8 digits).

### How should a team store 2FA codes?

Keep the secret key next to the password in a shared encrypted vault. In Passtuck the 2FA code is shown right in the item and filled on the site together with the login — no need to send codes in chat.


## One-time link

### How does a one-time link work?

The text is encrypted in your browser (AES‑256‑GCM), and the key goes only into the part of the link after “#”, which browsers never send to the server. After the first view the record is deleted — it can’t be read again.

### Can Passtuck see my password?

No. The server stores only ciphertext without the key. Even with access to the database, we can’t decrypt it.

### What if nobody opens the link?

It’s deleted automatically when the expiry time you choose at creation runs out.

### What’s the safest way to share a login and password?

Send the username as a regular message and the password as a one-time link through a different channel. That way intercepting one message doesn’t give full access.

### What if access is needed long-term?

For ongoing work, a shared folder in a password manager is easier: access is granted and revoked in one click, and the password can be changed without resending it.


## Wi-Fi QR code

### How do I join Wi-Fi with a QR code?

Open the camera on an iPhone or Android phone and point it at the code. The phone shows a “Join network” prompt — tap it, and there’s no password to type.

### Is it safe to enter my Wi-Fi password here?

Yes. The QR code is drawn in your browser; the network name and password are never sent anywhere or stored. Analytics don’t run on this page.

### What if my network is hidden?

Turn on the “Hidden network” option. The code then carries a flag, and the phone will look for the network even though its name isn’t broadcast.

### Where should I put the QR code?

For guests and clients — at reception, in a meeting room or on a café table. It’s best to make guest Wi-Fi a separate network from your work one and change its password from time to time.


## Password policy

### Why does a company need a password policy?

It sets the minimum rules: password length, 2FA, where passwords are stored and what happens when someone leaves. Without it everyone does their own thing, and passwords end up in chats and spreadsheets.

### Should we force password changes every 90 days?

No. Current NIST SP 800-63B guidance advises against forced periodic changes: people just add a digit at the end. Change a password when there are signs of a breach or someone leaves the team.

### Can I use the document as is?

Yes, it’s a ready template. Read it before approving and adjust it to how your company works. It isn’t legal advice.

### Do you store the data from the generator?

No. The document is assembled in your browser; the company name and settings are never sent anywhere.
