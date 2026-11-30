# Wan by Ace Data Cloud

![Wan 产品图](../../assets/wan.png)

[English](README.md)

使用 `wan2.6-t2v` 生成一条 5 秒、720P、16:9 的视频，也可查询已有的 Wan 任务。

1. 在 **General Application** 卡片上复制应用密钥，确认 Wan 权限、余额和当前价格。限制密钥允许调用的 API 时，请加入 `/wan/videos` 和 `/wan/tasks`。 [应用管理](https://platform.acedata.cloud/console/applications?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen) · [Wan](https://platform.acedata.cloud/services/wan?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen)
2. 将密钥粘贴进密码框。创建新视频时输入提示词，确认费用后提交，并保存返回的任务 ID。 [隐私说明](../../PRIVACY.md)
3. 用原任务 ID 点击 **Retrieve same task**。任务仍在处理时可在 15 秒后再查。提交超时后请先查请求历史，再决定是否重新提交。

在源码仓库运行 `python3 scripts/build_spaces.py` 得到 `wan-static-space.zip`。审核包内含静态应用和 Wan 产品图。 [源码](https://github.com/AceDataCloud/SunoHuggingFace) · [发布流程](../../docs/ACCOUNT_AND_RELEASE.md)
