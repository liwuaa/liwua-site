# liwua-site

liwua 的个人站。根目录是展厅式门户，具体工具与实验放在 `Src/`（大写 S）里，作为一间间工作室。静态托管于 Cloudflare Pages。

- 站点：https://liwua.qzz.io
- 备用：https://liwua-site.pages.dev

## 结构

```
index.html                 门户首页
css/portal.css             门户样式
js/portal.js               模块目录（卡片从这里渲染）
Src/motion-playground/     动效沙盒（原首页，anime.js）
Src/Nostr Chat Client.html 基于 Nostr 的群组与单聊
Src/ui-field-guide.html    界面元件图鉴
Src/请求测试工具.html       HTTP 请求测试
```

门户是深色展厅：青绿强调、细线与光点、卡片数据驱动。动效沙盒保持原来的节奏练习，从门户卡片进入。

- 动效沙盒：https://liwua.qzz.io/Src/motion-playground/
- Nostr 聊天：https://liwua.qzz.io/Src/Nostr%20Chat%20Client.html
  国内可只连中继：`wss://relay.agentry.com` ，`wss://relay.routstr.com`
- 界面元件图鉴：https://liwua.qzz.io/Src/ui-field-guide.html
- 请求测试工具：https://liwua.qzz.io/Src/请求测试工具.html

## 新增一个模块

只改 `js/portal.js` 里的 `MODULES` 数组，往末尾加一条，然后把页面放进 `Src/`。不必改 `index.html`。

```js
{
  id: "notes",
  title: "笔记",
  subtitle: "还没写完的阅读与碎片。",
  href: "Src/notes/index.html",   // 空格、中文要百分号编码
  badge: "在线",                   // 可省略
  accent: "#5EEAD4",              // 或 "#818CF8"
  status: "live",                 // "soon" 只展示，不跳转
  thumb: ""                       // 可选封面
}
```

`status: "soon"` 会变成一张低对比、不能点进去的占位卡。若 `id` 在 `ICONS` 里有同名线稿，卡片会用那枚图标；没有就用默认图标。

## 本地预览

用任意静态服务器打开根目录即可，例如：

```bash
npx serve .
```

然后打开 http://localhost:3000 。直接用浏览器打开 `index.html` 时，模块卡片仍会渲染；带域名的部署以 Cloudflare Pages 为准。

## 部署

推送到 `main` 后，在 Cloudflare 已连接 Git 的情况下会自动部署。不需要构建步骤。

仓库根目录的 `wrangler.jsonc` 把整个站点当作静态资源。`main` 走生产发布；其他分支的检查会跑 `npx wrangler preview`，所以配置里有一个空的 `previews` 块。文件里没有密钥，自定义域名仍在 Cloudflare 控制台里。

若项目仍显示 **No Git connection**，需在 Pages / Workers 设置里连接 GitHub 仓库 `liwuaa/liwua-site`。
