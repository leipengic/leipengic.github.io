---
title: "用三个免费服务搭一个自己的博客：us.kg 域名、Cloudflare 解析与 GitHub Pages"
date: 2026-12-23 18:42:00 +08:00
tags:
  - 技术实践
---

> 这篇不是教程的复述，是一份搭建完毕之后的复盘。从注册域名到推送即发布，中间踩过的坑也都写在里面。配套的源码与分步文档已整理到 GitHub 仓库 [introduce-yourself](https://github.com/leipengic/introduce-yourself)，其中的示例博客已做脱敏处理，可直接取用。

![博客首页成品](/assets/img/blog-setup-01-home.png)

## 一、先把三样东西的分工想清楚

搭这个博客没有买服务器，用的是三样现成的服务，各自只干一件事：

<table>
  <thead>
    <tr>
      <th>服务</th>
      <th>角色</th>
      <th>说明</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>us.kg</td>
      <td>拿到一个域名</td>
      <td>提供 <code>.us.kg</code> 后缀域名注册，是博客的访问地址</td>
    </tr>
    <tr>
      <td>Cloudflare</td>
      <td>管域名怎么被找到</td>
      <td>DNS 解析、SSL 证书、CDN 加速、安全防护</td>
    </tr>
    <tr>
      <td>GitHub</td>
      <td>存源码并自动发布</td>
      <td>仓库即备份，GitHub Pages 托管，Actions 自动构建</td>
    </tr>
  </tbody>
</table>

整体链路一句话：

```
注册域名(us.kg) → 域名 NS 托管到 Cloudflare → 配 DNS 指向 GitHub Pages
→ 仓库绑定自定义域名 → 开启强制 HTTPS → 写作发布
```

这里有个容易走偏的地方：不要一上来就找主机。静态博客不需要数据库，也不需要 PHP，把博客放进虚拟主机反而是负优化——丢了 GitHub 的版本管理和推送即发布，只换来一套需要手动 FTP 上传的流程。先把"域名 + 解析 + 存储"这条主线跑通，主机留给以后真正需要数据库的应用。

## 二、第一步：在 us.kg 注册域名

我用的是 DigitalPlat 提供的域名注册服务（`dashboard.digitalplat.org/domains`）。注册账号、查询心仪的域名、按平台指引完成注册，三步即可。

有两点值得提前记下：

- **记好 NS 地址**：注册成功后，在域名管理里查看该域名当前的权威 DNS 服务器地址，下一步接入 Cloudflare 时要改的就是它。
- **确认续费周期**：`.us.kg` 这类域名有的免费、有的付费，到期未续会直接让站点失联。我手上的 `leipeng.us.kg` 是付费域名，所以专门记了续费时间。

顺带说一个资源规划上的判断：付费买的主域名最好留给博客主站，子域名用来做分散的用途。我目前的实际情况是主域名闲置、博客挂在 `hyx.` 子域名上，这属于资源错配——主域名短、正式、好记，才是博客该待的地方。子域名和另外两台虚拟主机，等博客稳定后再各自安排。

## 三、第二步：把域名交给 Cloudflare

Cloudflare 免费套餐给的东西，对个人博客已经足够：DNS 解析、SSL 证书、CDN 加速、防爬与限流。

操作顺序：

1. **添加站点**：登录 Cloudflare，输入第一步注册的域名，套餐选 Free。
2. **改 NS**：Cloudflare 会分配两个名称服务器地址，回到域名注册平台把 NS 改成这两个值，等全球生效（几分钟到几十分钟，Cloudflare 会邮件通知）。
3. **配 DNS 记录**：加一条 A 记录，主机填 `@`，值填 GitHub Pages 的 IP（`185.199.108.153`，另有 `.109` / `.110` / `.111` 三个同类地址）；或者用 CNAME 指向 `用户名.github.io`，我更倾向后者，GitHub 换 IP 时不用跟着改。要用子域名就再添一条对应记录。
4. **开安全与加速**：SSL/TLS 加密模式选"完全（严格）"，打开强制 HTTPS；按需开机器人防护和速率限制。

橙色云（代理开启）和灰色云（仅 DNS）的区别值得留意：橙色云下 SSL 和防护都由 Cloudflare 提供，是推荐做法；但代理带来的缓存，也是后面几个坑的源头。

DNS 控制台需要登录，这里用 Cloudflare 官方文档页面示意配置所在的位置。

![Cloudflare DNS records 官方文档示意](/assets/img/blog-setup-02-cf-dns-docs.png)

## 四、第三步：GitHub 存储与 Pages 部署

GitHub 在这套方案里同时是网盘、备份和发布机。

1. **准备源码**：把 `introduce-yourself` 仓库 `blog/` 目录的内容作为博客源码复制进自己的仓库。那是一套完整的 Jekyll 站点结构：配置、布局、公共片段、文章、页面、样式脚本、CNAME 一应俱全，示例数据已脱敏。
2. **建库推送**：新建仓库（如 `用户名.github.io`），提交推送。
3. **开 Pages**：仓库 Settings → Pages，Source 选"从 main 分支部署"，保存后即得到默认访问地址。
4. **绑自定义域名**：在 Pages 的 Custom domain 填入域名，同时把仓库根目录 `CNAME` 文件内容改成同一域名，GitHub 会自动签发证书。
5. **勾强制 HTTPS**：解析生效后勾选 Enforce HTTPS，访问域名确认无警告。

Pages 设置页同样需要登录，这里以 GitHub 官方文档页面示意。

![GitHub Pages 自定义域名官方文档示意](/assets/img/blog-setup-03-gh-pages-docs.png)

到这里，主线闭环就通了：域名找得到、源码有地方放、改完推送即上线。

## 五、写作与发布：一次提交的旅程

博客用 Jekyll，文章放在 `_posts/` 下，front matter 只需三样：

```yaml
---
title: "文章标题"
date: 2026-12-25 10:00:00 +08:00
tags:
  - 技术实践
---
```

`tags` 与首页栏目名一致，文章便自动归入"工作思考""生活随笔""技术实践"三栏，不用额外配置。提交推送后，GitHub Actions 约 40 秒完成构建部署。

`layout: post` 不用手写——已在 `_config.yml` 的 defaults 里为 `type: posts` 全局指定：

```yaml
defaults:
  - scope:
      type: "posts"
    values:
      layout: "post"
      permalink: /:year/:month/:day/:title.html
```

版式上做了一次专门的改造：文章页按 A4 纸张宽度（794px）收成一张悬浮的纸，标题居中，正文首行缩进两字符、行距 1.9，读起来是电子版公文的质感，而不是文字铺满整屏。三个栏目共用同一套文章布局，改一次全覆盖。

![A4 公文版式的文章页](/assets/img/blog-setup-04-post-a4.png)

## 六、几个真实踩过的坑

教程通常到这里就结束了，但真正花时间的是下面这些。

**1. 缺 `layout: post`，页面变成裸文。** 新发的文章没写布局声明，Jekyll 直接输出了渲染后的正文，没有 HTML 骨架、没有样式引用，看起来像"文章铺满整屏"。根因不是缓存，而是布局根本没套上。补上声明之后，又顺手用 defaults 做了全局兜底，还专门建了一篇不带 layout 的测试文章验证过——线上确实自动套用了文章布局，验证完再删掉。

**2. 未来日期的文章不会发布。** 那篇测试文章第一次推送后一直 404，排查半天发现 `date` 写成了当天 13:30，而构建触发时还没到这个时刻，Jekyll 默认跳过未来日期的文章。改成当前时间之前，立刻正常。这条不写在文档里，很容易被误判成构建失败。

**3. CDN 缓存让新样式迟迟不生效。** 页脚居中的 CSS 改完，线上取回的仍是旧的 `space-between`；文章页还一度被缓存成不含骨架的旧版本。解法沿用同一思路：给静态资源引用加版本参数，如 `main.css?v=20261223`，生成新的缓存键；必要时在 Cloudflare 手动清除缓存。头像图片也用 `?v=` 绕过过一次旧占位文件的缓存。

**4. Cloudflare 的邮件混淆会吃掉 mailto。** 联系页的邮箱地址被自动替换成 `[email protected]`，链接也遭破坏。这是 Cloudflare 的邮件地址保护功能在起作用，改成由 JS 动态拼接写入邮箱后才正常显示。

**5. Markdown 表格没被渲染。** 资质认证改用管道表格语法后，线上显示的是带竖线的纯文本——该构建引擎不识别 Markdown 表格。换回原生 HTML `<table>`，复用主题已有的表格样式，问题解决。

**6. 主域名与子域名的错配。** 前面提过，付费主域名闲置、博客挂在子域名上，是最容易忽略的一处资源浪费。域名规划应该在动手之前定下来，而不是搭完之后再迁。

## 七、配套仓库

完整的分步文档和脱敏示例博客已整理进 `introduce-yourself`：

- `docs/1-domain.md` —— us.kg 注册域名
- `docs/2-cloudflare.md` —— Cloudflare 解析与安全
- `docs/3-github.md` —— GitHub 存储与 Pages 部署
- `blog/` —— 可直接取用的 Jekyll 示例站点

![introduce-yourself 仓库页](/assets/img/blog-setup-05-repo.png)

## 八、结语

这套方案的成本是零服务器、零运维，代价是要接受静态站点的边界：没有数据库、没有后台，内容以文件形式管理。但换来的是推送即发布、版本可回溯、域名与数据都握在自己手里。

搭完之后真正剩下的事，其实只有一件——往里写东西。
