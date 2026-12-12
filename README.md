# 悬赏任务墙 · BountyTaskWall

一个公共任务发布平台：网友用 **GitHub 账号一键登录** 或 **手机号验证码登录**，即可发布任务、写清细节和奖金，其他人报名认领。

**🌐 在线体验：<https://37pad7eelfcjv2x5gc4.traesite.cn>**

**🤝 本项目开源共建中**，欢迎提 PR，见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 功能特性

- 🔐 **双登录方式**
  - GitHub OAuth 一键登录（登录即注册，同步头像与用户名）
  - 手机号验证码登录（手机号即账号，无需注册，首次登录自动建号）
- 📝 **发布任务**：标题、细节说明、奖金金额（CNY/USD/USDT）、可选截止日期
- 🙋 **报名认领**：附接单说明；发布者可选定接单人、标记完成、关闭/重开任务
- 🏷️ **任务大厅**：按状态筛选（招募中/进行中/已完成），展示奖金、报名数、在途奖金总额
- 💰 **奖金仅展示**：平台只做信息撮合，资金由双方线下自行结算，无支付合规负担

## 技术栈

- [Next.js 16](https://nextjs.org)（App Router + Server Actions）
- [Auth.js v5](https://authjs.dev)（GitHub + Credentials 双 Provider，JWT 会话）
- [sql.js](https://github.com/sql-js/sql.js)（WASM SQLite，零原生依赖，任何受限运行时可跑；数据落盘文件，实例销毁前保留，迁移云数据库是 roadmap 第一项）
- [Tailwind CSS 4](https://tailwindcss.com)

## 本地运行

```bash
npm install
cp .env.example .env.local   # 填入自己的 GitHub OAuth App 凭据
npm run dev                  # http://localhost:3000
```

### 配置 GitHub 登录

1. 打开 https://github.com/settings/applications/new 创建 OAuth App
2. Homepage URL 填 `http://localhost:3000`
3. Authorization callback URL 填 `http://localhost:3000/api/auth/callback/github`
4. 将 Client ID / Secret 写入 `.env.local` 的 `GITHUB_ID` / `GITHUB_SECRET`

### 手机验证码

- **开发模式**（默认）：不配置短信服务时，验证码直接显示在登录页，方便本地测试
- **生产模式**：在 `.env.local` 配置阿里云短信密钥后真实下发
  ```
  ALIYUN_ACCESS_KEY_ID=...
  ALIYUN_ACCESS_KEY_SECRET=...
  ALIYUN_SMS_SIGN_NAME=...
  ALIYUN_SMS_TEMPLATE_CODE=...
  ```

## 目录结构

```
src/
├── auth.ts                  # Auth.js 配置（GitHub + 手机验证码）
├── lib/
│   ├── db.ts                # SQLite 建表与连接
│   ├── sms.ts               # 短信发送抽象（开发/阿里云）
│   └── format.ts            # 展示辅助（货币/状态/手机号脱敏）
├── app/
│   ├── page.tsx             # 任务大厅
│   ├── login/               # 登录页（双方式）
│   ├── tasks/new/           # 发布任务
│   ├── tasks/[id]/          # 任务详情 + 报名认领
│   ├── actions.ts           # 服务端操作
│   └── api/auth/            # Auth.js 路由
└── components/              # Header / TaskCard / PhoneLoginForm
```

## 安全说明

- 验证码 5 分钟有效、一次性使用、60 秒发送频控、错误 5 次自动作废
- 手机号在页面展示时自动脱敏（`138****8000`）
- 平台不托管资金，谨防诈骗，交易风险由用户自行承担

## License

MIT
