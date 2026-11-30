# Veo by Ace Data Cloud

![Veo 产品图](../../assets/veo.jpg)

[English](README.md)

使用 `veo31` 或 `veo31-fast` 生成 720p 视频。可选文生视频、上传已获授权的首帧 HTTPS 图片链接，或同时提供首帧和尾帧。

1. 在 **General Application** 卡片上复制应用密钥，确认 Veo 权限、价格和余额。限制密钥允许调用的 API 时，请加入 `/veo/videos` 和 `/veo/tasks`。 [应用管理](https://platform.acedata.cloud/console/applications?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen) · [Veo](https://platform.acedata.cloud/services/veo?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen)
2. 将密钥粘贴进密码框。输入提示词和需要的帧链接，选择模型与比例，确认费用后提交，并保存返回的任务 ID。 [隐私说明](../../PRIVACY.md)
3. 用原任务 ID 点击 **Retrieve same task**。任务仍在处理时可在 15 秒后再查。提交超时后请先查请求历史，再决定是否重新提交。

在源码仓库运行 `python3 scripts/build_spaces.py` 得到 `veo-static-space.zip`。 [源码](https://github.com/AceDataCloud/SunoHuggingFace) · [发布流程](../../docs/ACCOUNT_AND_RELEASE.md)
