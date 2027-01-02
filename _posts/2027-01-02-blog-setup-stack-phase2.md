---
title: "用三个免费服务搭一个自己的博客：二期优化"
date: 2027-01-02 19:00:00 +08:00
tags:
  - 技术实践
---

> 上一篇讲的是把博客从零搭起来：us.kg 域名、Cloudflare 解析、GitHub Pages 托管。这篇是搭完之后的二期优化——博客能访问了，但没人发现、不好读、没法互动。花了一个下午，把这三件事补齐。改动全部在同一个仓库，示例博客已同步到 [introduce-yourself](https://github.com/leipengic/introduce-yourself)，依然是脱敏处理，可直接取用。

![二期优化后的博客首页](/assets/img/blog-opt-01-home.png)

## 一、先说结论：这次改了什么

二期优化只干三件事：让人发现、让人读下去、让人留下来。具体是七个改动：

<table>
  <thead>
    <tr>
      <th>改动</th>
      <th>解决的问题</th>
      <th>用的东西</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>分享卡片</td>
      <td>链接发出去只显示光秃秃的网址</td>
      <td>Open Graph + Twitter Card</td>
    </tr>
    <tr>
      <td>站点地图与 RSS</td>
      <td>搜索引擎找不到全部文章，读者没法订阅</td>
      <td>jekyll-sitemap + jekyll-feed</td>
    </tr>
    <tr>
      <td>文章目录</td>
      <td>长文章没有导航，读到一半不知道身在何处</td>
      <td>JS 生成 h2/h3 目录，滚动高亮</td>
    </tr>
    <tr>
      <td>阅读时长</td>
      <td>点开之前不知道这篇要读多久</td>
      <td>字数统计，按中文 400 字/分钟估算</td>
    </tr>
    <tr>
      <td>分享按钮与评论</td>
      <td>读完没法分享，也没法留言</td>
      <td>复制链接 / 微博 / X + Utterances</td>
    </tr>
    <tr>
      <td>回到顶部</td>
      <td>长文章滑到底要手动滚回去</td>
      <td>滚动超过 600px 出现圆形按钮</td>
    </tr>
    <tr>
      <td>主题色与 favicon</td>
      <td>手机顶栏颜色不对，浏览器标签页没有正经图标</td>
      <td>theme-color + 真正的 favicon.ico</td>
    </tr>
  </tbody>
</table>

下面按顺序写，每节都是一样的结构：为什么要做、怎么做、踩了什么坑。

## 二、让人发现：分享卡片、站点地图与 RSS

博客搭完第一天就发现一个问题：把文章链接发到微信，显示的只是一行光秃秃的网址，没有标题、没有简介、没有封面。别人根本不知道点开是什么。

根因是 head 里没有任何 Open Graph 标签。社交平台抓链接时，靠的就是这组标签。补上之后，分享出去会显示标题、简介和封面图：

```
<meta property="og:type" content="article">
<meta property="og:title" content="文章标题">
<meta property="og:description" content="文章简介">
<meta property="og:url" content="文章地址">
<meta property="og:image" content="封面图地址">
<meta name="twitter:card" content="summary_large_image">
```

`og:image` 用的是头像图。文章如果有单独的封面，可以在 front matter 里加一个 `image` 字段，模板里优先取它，没有再回退到头像。

站点地图和 RSS 是另一回事。查了一下，`sitemap.xml` 和 `feed.xml` 都是 404——Jekyll 默认不生成这两个文件。搜索引擎靠站点地图发现全部页面，读者靠 RSS 订阅更新，两个都没有，博客就是一座孤岛。

GitHub Pages 白名单里正好有这两个插件，`_config.yml` 里加三行就行：

```
plugins:
  - jekyll-feed
  - jekyll-sitemap
```

本地构建时要记得把这两个 gem 也写进 Gemfile，不然本地 `jekyll build` 会报找不到插件。推上去之后，`sitemap.xml` 有 20 条 URL，`feed.xml` 有 10 条，线上都是 200。

这里有个容易走偏的地方：不要自己手写 sitemap.xml。文章一多，手动维护必定漏。插件是构建时自动生成的，新增文章自动收录，才是正解。

## 三、让人读下去：目录、阅读时长与回到顶部

一期的时候，为了给右侧边栏腾地方，把文章页的目录拿掉了。结果长文章读起来很吃力——那篇建站教程有 8 个小节，读到一半想跳回前面，只能手动往上翻。

二期的目录换了个位置：不放在侧边栏，放在文章页顶部，一个可折叠的盒子，默认展开。JS 从正文的 h2、h3 生成目录，滚动时当前小节高亮。只有一个小节的文章自动隐藏，不占地方。

![文章页顶部的目录与阅读时长](/assets/img/blog-opt-02-toc.png)

阅读时长是顺手加的。文章页标题下面现在显示"约 3824 字 · 阅读约 10 分钟"，首页和归档的每篇文章后面也显示分钟数。算法很简单：正文去掉 HTML 标签后数字符数，按中文 400 字/分钟估算，向上取整。

这里有个细节值得记下：Liquid 的 `number_of_words` 对中文基本没用——中文没有空格分隔，一整段会被算成一个"词"。必须用 `strip_html | size` 数实际字符数，再除以 400。写中文博客的，这个坑迟早会遇到。

回到顶部是个小东西：滚动超过 600px，右下角出现一个圆形按钮，点一下平滑滚回顶部。和阅读进度条共用同一个滚动监听，用 `requestAnimationFrame` 节流，不会拖性能。

## 四、让人留下来：分享按钮与评论

读完一篇文章，读者想做两件事：转给别人，或者留句话。一期两个都没有。

分享按钮放在文章底部、上一篇/下一篇上面，一行三个：复制链接、微博、X。复制链接用 `navigator.clipboard`，不支持的浏览器回退到老式的 `execCommand` 方案，点完按钮文字会变成"已复制 ✓"两秒，算是个小反馈。

评论选的是 Utterances，走 GitHub Issues，不用开 Discussions。选它而不是 Giscus，是查了仓库状态之后做的决定：

<table>
  <thead>
    <tr>
      <th>方案</th>
      <th>需要什么</th>
      <th>这个仓库的情况</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Giscus</td>
      <td>开 Discussions + 装应用 + 拿 repo ID 和分类 ID</td>
      <td>Discussions 没开，要多走两步</td>
    </tr>
    <tr>
      <td>Utterances</td>
      <td>开 Issues + 装应用，只需仓库名</td>
      <td>Issues 本来就是开着的</td>
    </tr>
  </tbody>
</table>

Utterances 的接入只有一段脚本，`issue-term` 用 `pathname`（按文章地址关联 issue），主题选 `github-dark` 跟深色博客统一：

```
<script src="https://utteranc.es/client.js"
        repo="leipengic/leipengic.github.io"
        issue-term="pathname"
        theme="github-dark"
        crossorigin="anonymous"
        async>
</script>
```

装应用只需要去 GitHub 的 Utterances 应用页点 Install，选这个仓库。装完打开文章页，底部就有评论区了，读者用 GitHub 账号登录就能留言。第一条评论会自动在仓库里建一个 issue，评论和 issue 是同一套东西。

![文章底部的分享按钮与评论区](/assets/img/blog-opt-03-share.png)

## 五、细节打磨：主题色与 favicon

这两个是小到容易被忽略、但每天都会看到的细节。

手机浏览器打开博客，顶栏还是默认的浅色，跟深色主题格格不入。加一行就解决：

```
<meta name="theme-color" content="#0d1117">
```

`#0d1117` 是主题的背景色，顶栏颜色跟页面融为一体。

favicon 之前直接用的头像 JPG，能显示，但不够规范。正确的做法是真正的 `favicon.ico`（多尺寸 16/32/48）和 `apple-touch-icon.png`（180x180，苹果设备添加到主屏幕时用）。头像原图是 1080x606 的横图，先居中裁成正方形再生成，浏览器标签页和手机主屏幕上的图标才不会变形。

## 六、几个真实踩过的坑

跟一期一样，真正花时间的是下面这些。

**1. 插件装了，本地构建却说找不到。** `jekyll-feed` 和 `jekyll-sitemap` 明明用 gem 装好了，`jekyll build` 却报 `cannot load such file -- jekyll-feed`。排查发现是直接跑 `jekyll` 命令时，Jekyll 只认 Gemfile 里声明的 gem。把两个插件写进 Gemfile，再用 `bundle exec jekyll build`，立刻正常。教训：本地构建永远走 `bundle exec`，别直接跑 `jekyll`。

**2. 改了一个没人用的文件。** 阅读时长一开始加到了 `_includes/post_list.html`，构建完首页却没有显示。查了半天才发现这个 include 根本没被任何页面引用——首页用的是 `home.html` 里内联的循环，归档用的是 `archive.html` 里内联的循环，`post_list.html` 是个没人用的孤儿文件。改对地方之后，首页和归档才都显示出来。教训：改之前先确认这段代码真的在跑，不要凭文件名猜。

**3. 图片缓存又作祟。** 二期换了几张图之后，线上还是旧的。跟一期的教训一样：浏览器和 CDN 都缓存了旧版本。这次直接给图片地址加版本参数，强制重新拉取。静态资源改完不见效，先怀疑缓存，再怀疑代码。

**4. 二进制文件不能走文本接口。** favicon.ico 和苹果触屏图标是二进制文件，GitHub 的 API 推送工具只接受 UTF-8 文本，传 base64 会被再编码一次，存下来的是 base64 文本而不是图片，浏览器显示裂图。正确做法是走 GitHub 网页上传（Add file → Upload files），或者用带 token 的 git 命令。传完一定要从线上下载回来验证：能用图片工具打开、尺寸正确，才算真的传上去了，光看"文件存在"不算数。

**5. Utterances 和 Giscus 别凭印象选。** 一开始想当然觉得 Giscus 更新、更流行，差点直接上了。查了仓库 API 才发现 Discussions 根本没开，Giscus 要多开 Discussions、装应用、拿两个 ID 三步；Utterances 只需要 Issues（本来就开着）加装应用。先查现状再选方案，比先选方案再补条件省事得多。

## 七、配套仓库

二期的改动同样同步到了 `introduce-yourself`，示例博客保持脱敏：

- `_config.yml` / `Gemfile` —— 插件配置，示例值不变
- `_includes/head.html` —— 分享卡片、主题色、favicon 引用
- `_layouts/post.html` —— 目录、分享、评论、阅读时长
- `_layouts/home.html` / `_layouts/archive.html` —— 卡片阅读时长
- `assets/css/main.css` / `assets/js/main.js` —— 目录、分享、回到顶部的样式与脚本
- `blog/assets/img/favicon.ico` / `apple-touch-icon.png` —— 模板示例图标

同步只动代码和结构，不动真实文章和个人信息。规则跟一期定下来的一样：主站发生代码上的改变（除开推送文章），就同步到模板。

## 八、结语

一期解决的是"博客能不能上线"，二期解决的是"博客好不好用"。两期加起来，成本还是零服务器、零运维：域名、解析、托管、评论，全部用的免费服务，唯一的代价是接受静态站点的边界。

搭完这两期，博客该有的样子基本齐了：能被发现、能被读完、能被分享、能被留言。接下来真正剩下的事，跟一期结尾说的一样——往里写东西。
