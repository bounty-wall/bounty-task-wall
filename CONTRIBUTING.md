# 参与共建

欢迎任何形式的贡献：修 bug、加功能、提建议、写文档、点 Star。

## 开发流程

1. Fork 本仓库，`npm install && npm run dev` 跑起来（手机验证码登录在开发模式下直接显示验证码，无需短信配置）
2. 新建分支：`git checkout -b feat/你的功能名`
3. 提交 PR，描述清楚改了什么、为什么

## 架构速览

- 数据层集中在 [src/lib/db.ts](src/lib/db.ts)：sql.js（WASM SQLite），异步 API `dbAll / dbGet / dbRun`
- 登录与会话在 [src/auth.ts](src/auth.ts)：GitHub OAuth + 手机验证码双 Provider
- 所有写操作走 [src/app/actions.ts](src/app/actions.ts) 的 Server Actions
- 短信通道抽象在 [src/lib/sms.ts](src/lib/sms.ts)：可替换为任意服务商

## 好的切入点（Good First Issue）

- 任务编辑 / 删除功能
- 任务搜索与标签分类
- 接单完成后的双方互评
- 邮件通知（新报名提醒发布者）
- 数据库迁移到 Postgres/Turso（解决重启丢数据）
- 更多登录方式：微信、Google

## 收入与分配（去中心化治理）

- 平台未来收入只来自**自愿打赏**（不设交易佣金），全部进入组织公共通道
- 所有收支逐笔登记在 [LEDGER.md](LEDGER.md)，任何人可查可监督，账目异议走 Issue
- USDT 公共钱包由海外贡献者创建，助记词至少两名核心成员分存；未建成前如有收入，由指定财务保管人代管并即时入账
- 每季度按 LEDGER.md 的贡献分规则分配，成员**只需公开 GitHub ID**，收款方式私下发保管人，永不公开
- 规则修订：任何成员可提 Issue 提案，讨论通过后更新本文件

## 权限与防破坏（已生效）

- 普通成员只能提 PR，**不能直接推送 main**；main 分支保护：合并需 2 人批准，PR 更新后旧批准自动作废
- 权限阶梯：contributor（提 PR）→ member（可参与审核）→ maintainer（可合并）→ owner（最终否决，现任：bmw8689）
- 数据库在部署平台侧，与代码权限隔离，仓库成员无法触达
- 钱包双人确认、随收随分，见 [LEDGER.md](LEDGER.md)
- 恶意行为（投毒 PR、虚假账目等）= 移除组织 + 账本公示 + 贡献分清零

## 约定

- UI 文案使用中文，代码与提交信息中英文均可
- 遵循现有 Tailwind 暗色风格
- 涉及资金展示务必保留「平台不经手资金」提示
