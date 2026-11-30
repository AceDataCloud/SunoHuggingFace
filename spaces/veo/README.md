---
title: Veo by Ace Data Cloud
emoji: 📽️
colorFrom: blue
colorTo: purple
sdk: static
app_file: index.html
short_description: Create a Veo video from text or frames and retrieve its original task.
tags:
  - veo
  - video-generation
  - image-to-video
  - acedatacloud
license: mit
pinned: false
---

# Veo by Ace Data Cloud

![Veo product artwork](../../assets/veo.jpg)

[简体中文](README_zh_Hans.md)

Generate a 720p video with `veo31` or `veo31-fast`. Choose text to video, supply a first-frame image, or supply both first- and last-frame images you have permission to use.

1. Copy your key from the **General Application** card. Check Veo access, current pricing and your Ace balance. If you limit the key to specific APIs, include `/veo/videos` and `/veo/tasks`. [Applications](https://platform.acedata.cloud/console/applications?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen) · [Veo](https://platform.acedata.cloud/services/veo?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen)
2. Paste the key in the password field. For a new video, enter your prompt and any HTTPS frame URLs, select the model and aspect ratio, and confirm the cost before submitting. Save the task ID. [Privacy](../../PRIVACY.md)
3. Use **Retrieve same task** with that ID. A pending task can be queried again after 15 seconds. If submission times out, check your request history before sending another one.

Run `python3 scripts/build_spaces.py` from the source repository to build `veo-static-space.zip`. [Source](https://github.com/AceDataCloud/SunoHuggingFace) · [Publication](../../docs/ACCOUNT_AND_RELEASE.md)
