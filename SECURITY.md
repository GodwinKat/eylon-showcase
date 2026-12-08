# Security policy

## Reporting a vulnerability

Please **do not open a public issue** for a security problem.

Use GitHub's private advisory form: **Security → Report a vulnerability** on this repository.

Include:
- affected version/build
- a concise description and impact
- steps to reproduce
- any logs or screenshots with secrets removed

I will acknowledge reports as soon as practical and coordinate a fix/disclosure timeline.

## Scope

This repository is a **showcase** (documentation, images, product tour). It does not contain
the application source or binaries. Reports about the app itself are still welcome through
the contact above.

Out of scope for this repo:
- missing screenshots or documentation
- product feature requests
- issues in third-party platforms (GitHub, the waitlist form provider, etc.)

## Secrets

This repository must never contain:
- API keys or `.env` files
- app config or user profiles
- chat history, memory databases or logs
- personal paths, emails or tokens

If you find a secret in this repository, report it privately and do not reproduce it in a
public issue. Rotate the key if it is real.
