---
title: Seedream by Ace Data Cloud
emoji: 🎨
colorFrom: blue
colorTo: purple
sdk: static
app_file: index.html
short_description: Generate or edit a Seedream image and retrieve the original task.
tags:
  - seedream
  - image-generation
  - image-editing
  - acedatacloud
license: mit
pinned: false
---

# Seedream by Ace Data Cloud

[简体中文](README_zh_Hans.md)

This independent Static Space candidate generates or edits one image with Seedream 5.0 Lite or Pro. The release location will be added after publication under Ace Data Cloud's verified Hugging Face organization.

1. Sign in to [Ace Applications](https://platform.acedata.cloud/console/applications?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen) and copy your application Token. Check Seedream access, balance, and the current [service pricing](https://platform.acedata.cloud/services/seedream?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen). If you restrict a key with Allowed APIs, include `/seedream/images` and `/seedream/tasks`.
2. Paste the raw application Token in the app's password field. The key stays in the current tab and is sent only to `api.acedata.cloud`. Use **Clear token** before leaving a shared device. [Privacy](../../PRIVACY.md)
3. Choose **Generate** for a text prompt or **Edit** for a prompt and authorized HTTPS image URLs. Lite accepts up to 14 references and 2K, 3K, or 4K. Pro accepts up to 10 references and 1K, 1.5K, or 2K. Choose PNG or JPEG.
4. Review the cost confirmation before submitting. Keep the task ID and use **Retrieve same task** to read the result. If the task is pending, try its ID again later. If the request times out after submission, check request history before sending another one.

![Redacted Ace Applications Token controls](../../assets/get-api-key-en.png)

Authentication or permission errors need an application Token with the correct API access and balance. The app uses the original task ID for result retrieval. Result URLs may expire. For related image sets or layer decomposition, use the [Seedream API guide](https://platform.acedata.cloud/documents/seedream-images?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen).

The shared source builds `seedream-static-space.zip` with `python3 scripts/build_spaces.py`. Use the source review to verify the native routes and offline task fixtures. Public Space startup and account-backed generation are separate checks. [Source](https://github.com/AceDataCloud/SunoHuggingFace) · [Publication](../../docs/ACCOUNT_AND_RELEASE.md)
