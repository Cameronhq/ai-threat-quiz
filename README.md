# AI 职业威胁指数 🤖

## 一键部署到 Vercel

### 方法一：Vercel CLI（推荐）

```bash
# 1. 安装依赖
npm install

# 2. 本地测试
npm run dev

# 3. 安装 Vercel CLI（如果没有）
npm i -g vercel

# 4. 部署
vercel

# 5. 部署到生产环境
vercel --prod
```

### 方法二：GitHub + Vercel（自动部署）

1. 把这个文件夹推到 GitHub 仓库
2. 去 [vercel.com](https://vercel.com) → New Project → Import 你的 GitHub 仓库
3. Framework Preset 选 **Vite**
4. 点 Deploy，完成

```bash
# 推到 GitHub
git init
git add .
git commit -m "init: AI threat quiz"
git remote add origin https://github.com/你的用户名/ai-threat-quiz.git
git push -u origin main
```

### 方法三：直接拖拽部署

1. 先本地 build：`npm install && npm run build`
2. 去 [vercel.com](https://vercel.com) → New Project → 把 `dist` 文件夹拖进去

## 埋点说明

当前埋点事件通过 `console.log` 输出，包括：

- `[TRACK] waitlist_signup` — 用户提交邮箱加入等候名单
- `[TRACK] pro_click` — 用户点击 PRO 按钮
- `[TRACK] share_click` — 用户点击分享按钮

每个事件包含：email, job, industry, threat_score, tier, timestamp, user_agent

### 接入真实后端

在 `App.jsx` 的 `handleWaitlistSubmit` 函数中，取消注释 `fetch()` 调用并替换 URL：

```javascript
fetch("https://your-api.com/waitlist", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload)
}).catch(() => {});
```

推荐方案：
- **最简单**：用 Google Forms / Tally 做后端，把 fetch URL 指向表单
- **推荐**：Vercel Serverless + Supabase / Notion API
- **专业**：自建 API + 数据库
