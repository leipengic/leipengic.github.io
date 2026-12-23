# 小雨田的博客（leipengic.github.io）

基于 **Jekyll 4** 构建的个人博客，采用**自研现代极简深色主题**（无第三方主题依赖），部署于 GitHub Pages，绑定自定义域名 **hyx.leipeng.us.kg**。

- 构建引擎：Jekyll（`Gemfile` 中仅一个依赖）
- 部署：GitHub Actions 自动构建并发布，push 到 `main` 分支即触发
- 内容：Markdown 写作，文章在 `_posts/`，导航页在 `_tabs/`

## 目录结构

```
leipengic.github.io/
├── .github/workflows/pages.yml   # GitHub Actions：构建 + 部署到 Pages
├── .gitignore                    # 忽略 Jekyll 构建产物
├── CNAME                         # 自定义域名 hyx.leipeng.us.kg
├── Gemfile                       # 依赖：jekyll（唯一依赖）
├── _config.yml                   # 站点配置（标题、社交链接、tabs 集合、文章链接规则）
├── _layouts/                     # 页面布局（自研主题核心）
│   ├── default.html              # 基础骨架（页头 + 内容 + 页脚）
│   ├── home.html                 # 首页（Hero + 最新文章）
│   ├── post.html                 # 文章页（标题、元信息、正文）
│   ├── page.html                 # 通用页面（关于等）
│   └── archive.html              # 归档页（按年份自动分组）
├── _includes/                    # 公共片段
│   ├── head.html                 # 元信息与样式引入
│   ├── header.html               # 页头导航
│   ├── footer.html               # 页脚社交链接
│   └── post_list.html            # 文章列表项
├── _posts/                       # 博客文章（Markdown，文件名 yyyy-mm-dd-slug.md）
├── _tabs/                        # 顶部导航静态页
│   ├── about.md                  # 关于页（中文），/about/
│   └── archive.md                # 归档页，/archive/
├── _templates/                   # 文章模板（Jekyll 不会构建此目录，仅供复制）
│   └── 新文章模板.md
├── assets/
│   ├── css/main.css              # 深色极简主题样式
│   ├── js/main.js                # 阅读进度条
│   └── img/avatar.jpg            # 头像 / 站点图标
├── index.md                      # 首页（layout: home）
├── index-en.md                   # 英文关于页，/index-en.html
└── README.md
```

## 写博客指南（像写 Word 一样写作、一键发布）

本站没有数据库，文章就是仓库里的 Markdown 文件。写作到发布共三步：

**1. 新建文章**
把 `_templates/新文章模板.md` 复制一份到 `_posts/`，重命名为 `日期-标题.md`，例如 `2026-12-22-我的新文章.md`。

**2. 像写 Word 一样写**
用任意编辑器打开这个 `.md` 文件直接写正文，推荐两种所见即所得的方式：

- **WebStorm**：打开 Markdown 文件后，右上侧开启 **Preview / 分屏预览**，边写边看渲染效果，格式所见即所得；
- **Typora**：直接编辑，实时渲染，最接近"写 Word"的体验。

文件顶部的 `title`、`date`、`categories`、`tags` 按模板填好即可，不用懂代码。

**3. 一键发布**
在仓库根目录执行：

```bash
git add _posts/你的新文章.md
git commit -m "新增文章：标题"
git push
```

push 成功后，GitHub Actions 自动构建并把文章发布上线，无需其他操作。

## 本地预览（可选）

需要本机装有 Ruby 环境时：

```bash
bundle install
bundle exec jekyll s -d "_site" --trace
# 浏览器打开 http://127.0.0.1:4000
```

## 部署说明

仓库 Pages 的 Build source 为 **GitHub Actions**。推送 `main` 后，Actions 自动执行 `bundle exec jekyll b -d "_site"` 并发布。

## 主题定制

- **配色 / 字体**：全部集中在 `assets/css/main.css` 顶部的 `:root` 设计变量中，改一个变量即换全局色调；
- **社交链接**：编辑 `_config.yml` 的 `social.links`（label 为显示文字，url 为链接）；
- **导航页**：在 `_tabs/` 新建 `.md` 并设置 `permalink`，然后在 `_includes/header.html` 加一行导航链接。

> 自定义域名 `hyx.leipeng.us.kg` 由 [nic.us.kg](https://nic.us.kg/) 提供。
> 文章中若引用他人内容，均在各篇 `front matter` 或正文注明出处。

## 特别鸣谢（Acknowledgments）

感谢以下项目与工具（图标均取自官方站点 / CDN）：

[![JetBrains](assets/img/thanks/jetbrains.png)  
**JetBrains**](https://www.jetbrains.com/)  
开发工具 [![us.kg](assets/img/thanks/uskg.png)  
**us.kg**](https://nic.us.kg/)  
域名注册 [![Cloudflare](assets/img/thanks/cloudflare.png)  
**Cloudflare**](https://www.cloudflare.com/)  
DNS 与 CDN [![GitHub](assets/img/thanks/github.png)  
**GitHub**](https://github.com/)  
源码与部署 [![WorkBuddy](assets/img/thanks/workbuddy.png)  
**WorkBuddy**](https://www.workbuddy.cn/)  
AI 辅助搭建

| 项目 / 服务 | 贡献 | 说明 |
|---|---|---|
| [JetBrains](https://www.jetbrains.com/) | 开发工具 | WebStorm 等编辑器，用于 Markdown 写作与站点维护 |
| [us.kg](https://nic.us.kg/)（DigitalPlat） | 域名注册 | 提供 `.us.kg` 域名，自定义域名 `hyx.leipeng.us.kg` 由此而来 |
| [Cloudflare](https://www.cloudflare.com/) | DNS 解析、SSL、CDN、安全防护 | 免费套餐，无需自建解析与安全设施 |
| [GitHub](https://github.com/) | 源码存储、Pages 托管、Actions 构建 | 仓库即版本备份，推送即发布 |
| [WorkBuddy](https://www.workbuddy.cn/) | AI 辅助搭建与内容整理 | 站点改造、页面截图与博文整理 |
