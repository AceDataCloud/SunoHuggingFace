---
title: Wan by Ace Data Cloud
emoji: 🎞️
colorFrom: purple
colorTo: blue
sdk: static
app_file: index.html
short_description: Create a short Wan 2.6 video and retrieve the original task.
tags:
  - wan
  - video-generation
  - text-to-video
  - acedatacloud
license: mit
pinned: false
---

# Wan by Ace Data Cloud

![Wan product artwork](../../assets/wan.png)

[简体中文](README_zh_Hans.md)

Create a five-second 720P video in 16:9 with `wan2.6-t2v`, or retrieve an existing Wan task.

1. Copy your API key from the **General Application** card. Check Wan access, balance, and current pricing. If you limit the key to specific APIs, include `/wan/videos` and `/wan/tasks`. [Applications](https://platform.acedata.cloud/console/applications?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen) · [Wan](https://platform.acedata.cloud/services/wan?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen)
2. Paste the key into the password field. For a new video, enter your prompt and confirm the cost before submitting. Save the returned task ID. [Privacy](../../PRIVACY.md)
3. Use **Retrieve same task** with that ID. A pending task can be queried again after 15 seconds. If submission times out, check your request history before sending another one.

Run `python3 scripts/build_spaces.py` from the source repository to build `wan-static-space.zip`. The review archive includes the static app and Wan artwork. [Source](https://github.com/AceDataCloud/SunoHuggingFace) · [Publication](../../docs/ACCOUNT_AND_RELEASE.md)
