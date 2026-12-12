---
title: "Compared with other managers"
description: "How Passtuck differs from Bitwarden, 1Password, LastPass and other password managers."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do I move passwords from Bitwarden?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Export your Bitwarden vault to CSV or JSON and upload the file to Passtuck. Logins, notes, cards and SSH keys move over together with folders — it takes a few minutes.\"}}, {\"@type\": \"Question\", \"name\": \"Is Passtuck as secure as Bitwarden?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from Bitwarden isn’t encryption — it’s team features.\"}}, {\"@type\": \"Question\", \"name\": \"How much does Passtuck cost compared with Bitwarden?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Bitwarden’s Teams plan costs $4 per user per month. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from 1Password?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Export your 1Password vault as 1PUX or CSV and upload the file to Passtuck. Items, 2FA codes and cards move over in a few minutes.\"}}, {\"@type\": \"Question\", \"name\": \"Is Passtuck as secure as 1Password?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from 1Password isn’t encryption — it’s team features.\"}}, {\"@type\": \"Question\", \"name\": \"How much does Passtuck cost compared with 1Password?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"1Password has no free plan: Teams Starter costs $24.95 per month for 10 users, and Business is $8.99 per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from LastPass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Export your LastPass vault to CSV and upload the file to Passtuck. Logins, notes and folders move over in a few minutes.\"}}, {\"@type\": \"Question\", \"name\": \"What happened to LastPass in 2022?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"In 2022 attackers obtained backups of LastPass users’ vaults. The passwords in them were encrypted, but website addresses were not. If you’re moving from LastPass, it’s worth changing the passwords for your most important services.\"}}, {\"@type\": \"Question\", \"name\": \"Is Passtuck secure?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Data is encrypted on your device: the key is derived from your master password with Argon2id, and every field is encrypted with AES‑256‑GCM. The server stores only ciphertext, including item names and notes.\"}}, {\"@type\": \"Question\", \"name\": \"How much does Passtuck cost compared with LastPass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"LastPass team plans are priced per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from Dashlane?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"In Dashlane open Settings → Export data → Export to CSV. Unzip the archive and upload credentials.csv to Passtuck, plus securenotes.csv if needed. The step-by-step guide is on the “Import from Dashlane” page.\"}}, {\"@type\": \"Question\", \"name\": \"Is Passtuck as secure as Dashlane?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from Dashlane isn’t encryption — it’s team features.\"}}, {\"@type\": \"Question\", \"name\": \"How much does Passtuck cost compared with Dashlane?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Dashlane team plans are priced per user, and there’s no free plan for teams. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from KeePass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Open the database in KeePassXC and choose Database → Export → CSV file. Groups become folders, and 2FA codes keep working. From KeePass 2, export using the “KeePass CSV (1.x)” format.\"}}, {\"@type\": \"Question\", \"name\": \"Why switch from KeePass if it’s free?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"KeePass is great for one person. For a team, problems appear: how to share the database, who changed a password, how to take access away from a colleague who left. Passtuck has all of that built in: shared folders, roles, an activity log and an offboarding report.\"}}, {\"@type\": \"Question\", \"name\": \"Is Passtuck as secure as KeePass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Both encrypt data with a key from your master password, and nobody but you can read it. In Passtuck the key is derived with Argon2id, every field is encrypted with AES‑256‑GCM, and the server stores only ciphertext.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from Proton Pass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"In Proton Pass open Settings → Export, choose ZIP without PGP encryption and upload the archive to Passtuck without unzipping it. Vaults become folders, and 2FA codes are preserved.\"}}, {\"@type\": \"Question\", \"name\": \"Is Passtuck as secure as Proton Pass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from Proton Pass isn’t encryption — it’s team features.\"}}, {\"@type\": \"Question\", \"name\": \"How much does Passtuck cost compared with Proton Pass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Proton Pass business plans are priced per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from NordPass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"In NordPass open Settings → Export items, confirm with your master password and upload the CSV to Passtuck. Logins, notes, cards and folders move over in a few minutes.\"}}, {\"@type\": \"Question\", \"name\": \"Is Passtuck as secure as NordPass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from NordPass isn’t encryption — it’s team features.\"}}, {\"@type\": \"Question\", \"name\": \"How much does Passtuck cost compared with NordPass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"NordPass team plans are priced per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from Keeper?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"In Keeper open Settings → Export and save a CSV. Keeper doesn’t add a header row, so open the file in a text editor and add the column names as the first line, for example folder, name, username, password, url, notes. After that Passtuck accepts the file like any CSV.\"}}, {\"@type\": \"Question\", \"name\": \"Is Passtuck as secure as Keeper?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from Keeper isn’t encryption — it’s team features.\"}}, {\"@type\": \"Question\", \"name\": \"How much does Passtuck cost compared with Keeper?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Keeper is priced per user, and the advanced log and reports are sold as separate add-ons. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from Google Password Manager?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Open passwords.google.com or Settings → Google Password Manager in Chrome, choose “Export passwords” and save the CSV. Upload the file to Passtuck — your items appear in a minute. Delete the CSV afterwards, since it isn’t encrypted.\"}}, {\"@type\": \"Question\", \"name\": \"Can I share passwords with colleagues in Google Password Manager?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Only with members of your Google family group, one password at a time. There are no team folders, roles or activity log, so you can’t revoke a colleague’s access or see who opened a password.\"}}, {\"@type\": \"Question\", \"name\": \"Why use Passtuck instead of a browser password manager?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Passtuck encrypts everything on your device by default, works in any browser and on desktop, keeps 2FA codes next to the password and gives your team shared projects, roles, change approvals and an offboarding report.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from Apple Passwords?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"On a Mac, open the Passwords app, choose File → Export All Passwords and save the CSV. Export is also available in the Passwords app on iPhone. Upload the file to Passtuck and delete the CSV after import.\"}}, {\"@type\": \"Question\", \"name\": \"Does Apple Passwords work on Android and Linux?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. It officially runs on iPhone, iPad, Mac and on Windows through iCloud for Windows. If someone on your team uses Android or Linux, passwords have to reach them some other way.\"}}, {\"@type\": \"Question\", \"name\": \"How is Passtuck different from Apple Passwords for teams?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Apple Passwords lets you share a group of passwords, but has no roles, change approvals, view log or temporary access. Passtuck has all of these and works on any platform.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from Passbolt?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"In Passbolt, select the items or folders you need, click Export and choose CSV. Upload the file to Passtuck — names, usernames, URLs and notes come over.\"}}, {\"@type\": \"Question\", \"name\": \"Does Passtuck need its own server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Passtuck runs in the cloud, but encryption happens on your devices, so the server only sees ciphertext. You don’t have to update, back up and secure a server of your own.\"}}, {\"@type\": \"Question\", \"name\": \"How much does Passtuck cost compared with Passbolt?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Passbolt Community is free, but you deploy and maintain it yourself. Pro and Cloud are priced per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from Zoho Vault?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"In the Zoho Vault web app open Tools → Export Secrets, choose CSV and confirm with your master password. Upload the file to Passtuck and delete the CSV after import.\"}}, {\"@type\": \"Question\", \"name\": \"Is Passtuck as secure as Zoho Vault?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from Zoho Vault isn’t encryption — it’s team features.\"}}, {\"@type\": \"Question\", \"name\": \"How much does Passtuck cost compared with Zoho Vault?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Zoho Vault’s free plan is for a single user, and team plans are priced per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from Enpass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"In the Enpass desktop app open File → Export, choose CSV and save the file. Upload it to Passtuck and delete the CSV after import.\"}}, {\"@type\": \"Question\", \"name\": \"How is Passtuck different from Enpass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Enpass has no server of its own: it syncs through Dropbox, Google Drive or another storage you configure. Passtuck syncs encrypted data itself and gives your team roles, change approvals and an offboarding report.\"}}, {\"@type\": \"Question\", \"name\": \"How much does Passtuck cost compared with Enpass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Enpass business plans are priced per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.\"}}, {\"@type\": \"Question\", \"name\": \"How do I move passwords from RoboForm?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"In RoboForm open Options → Account & Data → Export, choose CSV and save the file. Upload it to Passtuck and delete the CSV after import.\"}}, {\"@type\": \"Question\", \"name\": \"Is Passtuck as secure as RoboForm?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from RoboForm isn’t encryption — it’s team features.\"}}, {\"@type\": \"Question\", \"name\": \"How much does Passtuck cost compared with RoboForm?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"RoboForm team plans are priced per user and billed a year in advance. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.\"}}]}"]]
---

# Compared with other managers

## How do I move passwords from Bitwarden?

Export your Bitwarden vault to CSV or JSON and upload the file to Passtuck. Logins, notes, cards and SSH keys move over together with folders — it takes a few minutes.

## Is Passtuck as secure as Bitwarden?

Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from Bitwarden isn’t encryption — it’s team features.

## How much does Passtuck cost compared with Bitwarden?

Bitwarden’s Teams plan costs $4 per user per month. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.

## How do I move passwords from 1Password?

Export your 1Password vault as 1PUX or CSV and upload the file to Passtuck. Items, 2FA codes and cards move over in a few minutes.

## Is Passtuck as secure as 1Password?

Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from 1Password isn’t encryption — it’s team features.

## How much does Passtuck cost compared with 1Password?

1Password has no free plan: Teams Starter costs $24.95 per month for 10 users, and Business is $8.99 per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.

## How do I move passwords from LastPass?

Export your LastPass vault to CSV and upload the file to Passtuck. Logins, notes and folders move over in a few minutes.

## What happened to LastPass in 2022?

In 2022 attackers obtained backups of LastPass users’ vaults. The passwords in them were encrypted, but website addresses were not. If you’re moving from LastPass, it’s worth changing the passwords for your most important services.

## Is Passtuck secure?

Data is encrypted on your device: the key is derived from your master password with Argon2id, and every field is encrypted with AES‑256‑GCM. The server stores only ciphertext, including item names and notes.

## How much does Passtuck cost compared with LastPass?

LastPass team plans are priced per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.

## How do I move passwords from Dashlane?

In Dashlane open Settings → Export data → Export to CSV. Unzip the archive and upload credentials.csv to Passtuck, plus securenotes.csv if needed. The step-by-step guide is on the “Import from Dashlane” page.

## Is Passtuck as secure as Dashlane?

Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from Dashlane isn’t encryption — it’s team features.

## How much does Passtuck cost compared with Dashlane?

Dashlane team plans are priced per user, and there’s no free plan for teams. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.

## How do I move passwords from KeePass?

Open the database in KeePassXC and choose Database → Export → CSV file. Groups become folders, and 2FA codes keep working. From KeePass 2, export using the “KeePass CSV (1.x)” format.

## Why switch from KeePass if it’s free?

KeePass is great for one person. For a team, problems appear: how to share the database, who changed a password, how to take access away from a colleague who left. Passtuck has all of that built in: shared folders, roles, an activity log and an offboarding report.

## Is Passtuck as secure as KeePass?

Both encrypt data with a key from your master password, and nobody but you can read it. In Passtuck the key is derived with Argon2id, every field is encrypted with AES‑256‑GCM, and the server stores only ciphertext.

## How do I move passwords from Proton Pass?

In Proton Pass open Settings → Export, choose ZIP without PGP encryption and upload the archive to Passtuck without unzipping it. Vaults become folders, and 2FA codes are preserved.

## Is Passtuck as secure as Proton Pass?

Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from Proton Pass isn’t encryption — it’s team features.

## How much does Passtuck cost compared with Proton Pass?

Proton Pass business plans are priced per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.

## How do I move passwords from NordPass?

In NordPass open Settings → Export items, confirm with your master password and upload the CSV to Passtuck. Logins, notes, cards and folders move over in a few minutes.

## Is Passtuck as secure as NordPass?

Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from NordPass isn’t encryption — it’s team features.

## How much does Passtuck cost compared with NordPass?

NordPass team plans are priced per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.

## How do I move passwords from Keeper?

In Keeper open Settings → Export and save a CSV. Keeper doesn’t add a header row, so open the file in a text editor and add the column names as the first line, for example folder, name, username, password, url, notes. After that Passtuck accepts the file like any CSV.

## Is Passtuck as secure as Keeper?

Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from Keeper isn’t encryption — it’s team features.

## How much does Passtuck cost compared with Keeper?

Keeper is priced per user, and the advanced log and reports are sold as separate add-ons. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.

## How do I move passwords from Google Password Manager?

Open passwords.google.com or Settings → Google Password Manager in Chrome, choose “Export passwords” and save the CSV. Upload the file to Passtuck — your items appear in a minute. Delete the CSV afterwards, since it isn’t encrypted.

## Can I share passwords with colleagues in Google Password Manager?

Only with members of your Google family group, one password at a time. There are no team folders, roles or activity log, so you can’t revoke a colleague’s access or see who opened a password.

## Why use Passtuck instead of a browser password manager?

Passtuck encrypts everything on your device by default, works in any browser and on desktop, keeps 2FA codes next to the password and gives your team shared projects, roles, change approvals and an offboarding report.

## How do I move passwords from Apple Passwords?

On a Mac, open the Passwords app, choose File → Export All Passwords and save the CSV. Export is also available in the Passwords app on iPhone. Upload the file to Passtuck and delete the CSV after import.

## Does Apple Passwords work on Android and Linux?

No. It officially runs on iPhone, iPad, Mac and on Windows through iCloud for Windows. If someone on your team uses Android or Linux, passwords have to reach them some other way.

## How is Passtuck different from Apple Passwords for teams?

Apple Passwords lets you share a group of passwords, but has no roles, change approvals, view log or temporary access. Passtuck has all of these and works on any platform.

## How do I move passwords from Passbolt?

In Passbolt, select the items or folders you need, click Export and choose CSV. Upload the file to Passtuck — names, usernames, URLs and notes come over.

## Does Passtuck need its own server?

No. Passtuck runs in the cloud, but encryption happens on your devices, so the server only sees ciphertext. You don’t have to update, back up and secure a server of your own.

## How much does Passtuck cost compared with Passbolt?

Passbolt Community is free, but you deploy and maintain it yourself. Pro and Cloud are priced per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.

## How do I move passwords from Zoho Vault?

In the Zoho Vault web app open Tools → Export Secrets, choose CSV and confirm with your master password. Upload the file to Passtuck and delete the CSV after import.

## Is Passtuck as secure as Zoho Vault?

Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from Zoho Vault isn’t encryption — it’s team features.

## How much does Passtuck cost compared with Zoho Vault?

Zoho Vault’s free plan is for a single user, and team plans are priced per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.

## How do I move passwords from Enpass?

In the Enpass desktop app open File → Export, choose CSV and save the file. Upload it to Passtuck and delete the CSV after import.

## How is Passtuck different from Enpass?

Enpass has no server of its own: it syncs through Dropbox, Google Drive or another storage you configure. Passtuck syncs encrypted data itself and gives your team roles, change approvals and an offboarding report.

## How much does Passtuck cost compared with Enpass?

Enpass business plans are priced per user. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.

## How do I move passwords from RoboForm?

In RoboForm open Options → Account & Data → Export, choose CSV and save the file. Upload it to Passtuck and delete the CSV after import.

## Is Passtuck as secure as RoboForm?

Both services encrypt data on your device, so the server sees only ciphertext. In Passtuck the key is derived from your master password with Argon2id, every field is encrypted with AES-256-GCM, and sign-in is protected by 2FA and passkeys. The difference from RoboForm isn’t encryption — it’s team features.

## How much does Passtuck cost compared with RoboForm?

RoboForm team plans are priced per user and billed a year in advance. There’s a free plan. Paid plans have one price for the whole workspace, not per member. Exact prices and a savings calculator are on the pricing page.
