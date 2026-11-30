# Google Search by Ace Data Cloud

![搜索引擎产品图](../../assets/serp.png)

[English](README.md)

此独立集成显示指定页至多十条 Google 网页搜索结果，可打开原始页面。

1. 在 **General Application** 卡片上复制应用密钥，确认 `/serp/google` 接口权限、价格和余额。 [应用管理](https://platform.acedata.cloud/console/applications?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen) · [查询价格](https://platform.acedata.cloud/services/serp?utm_source=huggingface&utm_medium=referral&utm_campaign=evergreen)
2. 将密钥粘贴进密码框，输入关键词和页码，确认费用后提交。每次提交发送一次搜索请求，显示返回的网页链接和摘要。 [隐私说明](../../PRIVACY.md)
3. 点击 **Clear key** 清空页面上的密钥和结果。请求超时后请先查 Ace 请求历史，再决定是否搜索。

在源码仓库运行 `python3 scripts/build_spaces.py` 得到 `serp-static-space.zip`。 [源码](https://github.com/AceDataCloud/SunoHuggingFace) · [发布流程](../../docs/ACCOUNT_AND_RELEASE.md)
