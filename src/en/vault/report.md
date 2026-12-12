---
title: "Password check"
description: "How Passtuck finds weak, reused, old and breached passwords and what to do about them."
---

# Password check

**Password check** in the sidebar checks every entry you have access to and lists the problems. Look here once your vault is filled, and from time to time after that.

## What it looks for

| Filter | Meaning | What to do |
|---|---|---|
| **Breached** | The password appeared in known data breaches. The number of times is shown. | Change it as soon as possible. |
| **Weak** | The password is easy to guess. | Generate a longer one. |
| **Reused** | The same password is in other entries. | Use a different password for every service. |
| **Replace** | A member with access to the entry left the team. | Change the password or mark it as checked. |
| **Old** | The password has not changed for over a year. | Update it if the service matters. |

With no problems you'll see "No problems found". **Check again** runs the check once more.

## How breaches are checked

Your passwords are not sent anywhere. Passtuck computes a fingerprint of the password on your device and asks the [Have I Been Pwned](https://haveibeenpwned.com) breach database using only the first 5 characters of that fingerprint. The answer is a list of similar fingerprints, and the match is found on your device.
