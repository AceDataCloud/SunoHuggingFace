# Seedream by Ace Data Cloud

[English](README.md)

这个独立的 Static Space 候选支持使用 Seedream 5.0 Lite 或 Pro 生成和编辑单张图。正式 Hugging Face 地址将在 Ace Data Cloud 已验证的组织下发布后补充。

1. 登录 [Ace 应用管理](https://platform.acedata.cloud/console/applications?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen) 并复制应用 Token。确认 Seedream 权限、余额和[当前价格](https://platform.acedata.cloud/services/seedream?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen)。如设置了 Allowed APIs，加入 `/seedream/images` 和 `/seedream/tasks`。
2. 在页面密码输入框中粘贴原始 Token。Token 保留在当前标签页内，只会发给 `api.acedata.cloud`。使用共享设备时，离开前点 **Clear token**。[隐私说明](../../PRIVACY.md)
3. **Generate** 使用文字提示词。**Edit** 同时需要提示词和有权使用的 HTTPS 图片。Lite 最多支持 14 个参考图，输出可选 2K、3K、4K。Pro 最多支持 10 个参考图，输出可选 1K、1.5K、2K。两者都可选 PNG 或 JPEG。
4. 提交前确认计费说明。保留任务 ID，用 **Retrieve same task** 获取结果。任务处理中稍后再查同一个 ID。提交后超时可先查请求历史，确认状态后再决定是否发起新任务。

![脱敏的 Ace 应用管理 Token 控件](../../assets/get-api-key-en.png)

出现鉴权或权限错误时，检查应用 Token、Allowed APIs 和余额。返回的图片链接可能过期。需要组图或图层拆分时可使用 [Seedream API](https://platform.acedata.cloud/documents/seedream-images?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen)。

共享源码通过 `python3 scripts/build_spaces.py` 构建 `seedream-static-space.zip`。源码审核覆盖 API 路由和离线任务测试。Hugging Face 公开页面和实际账户调用有独立的验收步骤。[源码](https://github.com/AceDataCloud/SunoHuggingFace) · [发布流程](../../docs/ACCOUNT_AND_RELEASE.md)
