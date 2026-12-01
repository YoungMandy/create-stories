# Create Stories

一个以记录、表达和成长为主题的创作网站。采用清新绿色主题，品牌图形为书页上生长的嫩芽。

## 技术栈与架构

- 当前已实现：React + TypeScript + Vite，使用 pnpm 管理依赖。
- 样式：CSS Modules 隔离组件样式，CSS 变量统一管理主题。
- 后续服务端方向：Node.js + TypeScript，通过 HTTP API 对接前端。
- 后续数据库方向：PostgreSQL。当前尚未实现服务端、数据库、登录或内容存储。

初期采用单个前端应用，后端接入后保持单体服务，按业务拆分模块。出现实际共享代码需求后再考虑 pnpm workspace，无需提前搭建微服务或多包工程。

## 本地开发

建议使用 Node.js 22.12+，pnpm 版本以 package.json 的 packageManager 字段为准。

```bash
corepack enable
corepack prepare pnpm@10.25.0 --activate
pnpm install
pnpm dev
```

```bash
pnpm lint      # 代码检查
pnpm build     # TypeScript 检查及生产构建
pnpm preview   # 本地预览 dist 构建产物
```

提交 pnpm-lock.yaml，统一使用 pnpm。CI 安装依赖使用 pnpm install --frozen-lockfile。

## 目录约定

```text
public/
  logo.png                      网站 Logo、浏览器图标
src/
  app/App.tsx                   应用组装入口，后续承载路由和全局 Provider
  components/brand/             通用品牌组件
  pages/home/                   首页与页面专属样式
  styles/tokens.css             颜色等设计变量
  styles/global.css             全局基础样式
  main.tsx                      React 挂载入口
```

页面负责组合 UI，公共组件不依赖具体页面。业务增长后新增 features/<业务名>/，将该业务的组件、Hooks、类型放在一起；接口请求集中到 services/。目录随实际代码新增，不提前创建空层。

## 主题与品牌

在 src/styles/tokens.css 调整主色、背景、文字和边框变量。当前采用浅绿色背景、深绿色文字与绿色操作按钮。Logo 使用用户提供的原图 public/logo.png，保留原有背景与比例。

首页为品牌介绍页，按钮跳转至创作旅程说明；尚未提供编辑器、发布或登录功能。

## 后端接入边界

React 通过 HTTP API 访问 Node.js 服务，由服务端负责身份认证、权限检查、输入校验和 PostgreSQL 访问。数据库连接信息与密钥只保存在服务端，不能通过 VITE_ 环境变量暴露给浏览器。

可按用户、故事两个业务模块逐步实现。优先完成故事增删改查，再补充认证、事务和关键接口测试。接入前先定义接口输入、输出和错误格式；前端静态页面不能作为数据已持久化的依据。

## 部署

运行 pnpm build 后，将 dist/ 部署到静态托管服务。pnpm preview 仅用于本地预览。未来引入前端 history 路由时，需在托管端配置回退到 index.html；Node.js 服务和 PostgreSQL 单独部署。
