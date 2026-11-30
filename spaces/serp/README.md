---
title: Google Search by Ace Data Cloud
emoji: 🔎
colorFrom: blue
colorTo: green
sdk: static
app_file: index.html
short_description: Search the web and open the original results.
tags:
  - serp
  - google-search
  - web-search
  - acedatacloud
license: mit
pinned: false
---

# Google Search by Ace Data Cloud

![Search Engine product artwork](../../assets/serp.png)

[简体中文](README_zh_Hans.md)

This independent integration shows up to ten Google web results from the selected page, with links to the original pages.

1. Copy your key from the **General Application** card and check access to `/serp/google`, pricing and your Ace balance. [Applications](https://platform.acedata.cloud/console/applications?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen) · [Search pricing](https://platform.acedata.cloud/services/serp?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen)
2. Paste the key in the password field, enter your search query and page number, then confirm the current cost. Each submission makes one search request and shows the returned web links and snippets. [Privacy](../../PRIVACY.md)
3. Use **Clear key** to clear the key and results from the page. If a request times out, check your Ace request history before searching again.

Build `serp-static-space.zip` from the source with `python3 scripts/build_spaces.py`. [Source](https://github.com/AceDataCloud/SunoHuggingFace) · [Publication](../../docs/ACCOUNT_AND_RELEASE.md)
