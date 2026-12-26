---
layout: post
title: "折腾｜假如我有一个docker"
date: 2026-12-26 20:32:00 +08:00
tags: [技术实践]
---

> 来源：微信公众号「放牛班的Spring」2025-11-16《折腾｜假如我有一个docker》。整理录入：修正原文 OCR 误录字（"原拟化"→"轻量级虚拟化"、"DackerHub"→"Docker Hub" 等），未改动任何观点与操作步骤。

上一篇：[折腾｜如果我有一个NAS](/2026/12/26/ru-guo-wo-you-yi-ge-nas.html)

前文载明，NAS 的好处。现在说说当有了这个，我最想做的事情：使用 Docker 打包一些服务。

首先第一个，安装青龙面板。成品的 NAS 大多数都支持傻瓜式开箱。这里以群晖为栗子。

群晖的容器管理套件叫"Container Manager"，官方是这么介绍的：是一个轻量级虚拟化应用程序，它可让您在 DSM 上运行世界各地的开发人员创建的数千种容器应用程序。极受欢迎的内置映像存储库 Docker Hub，可让您获取其他才华洋溢的开发人员所共享的应用程序。

因为某些原因，安装好套件后并不能直接访问镜像仓库。

![群晖 Container Manager 套件界面](/assets/img/nas-container-manager.png)

但是，使用命令行却可以拉取镜像。打开群晖的终端机设置，启用 SSH 功能，配置好专属端口号以后防火墙放行流量。使用 ssh 协议登录群晖：

```bash
ssh XX@群晖IP -p 专属端口号
```

注意，登录后是普通账户，需要使用 `sudo -i` 切换为 root 账户，否则后面麻烦。

![启用群晖 SSH 功能](/assets/img/nas-ssh.png)

青龙面板：支持 Python3、JavaScript、Shell、Typescript 的定时任务管理平台。

```bash
docker run -dit \
  -v $PWD/ql/data:/ql/data \
  # 冒号后面的 5700 为默认端口，如果设置了 QlPort, 需要跟 QlPort 保持一致
  -p 5700:5700 \
  # 部署路径非必须，比如 /test
  -e QlBaseUrl="/" \
  # 部署端口非必须，当使用 host 模式时，可以设置服务启动后的端口，默认 5700
  -e QlPort="5700" \
  --name qinglong \
  --hostname qinglong \
  --restart unless-stopped \
  whyour/qinglong:latest
```

这是官方的部署代码，如果不清楚的话就改改端口号、路径，然后复制粘贴回车即可。官方文档：<https://qinglong.online/guide/introduction>

输入完毕回车，【群晖记得联网】这样你就得到了一个 Docker 入门里面的第一个集装箱：青龙面板。

![青龙面板部署完成](/assets/img/nas-qinglong.png)

接下来要用到一个巨硬网站：<https://github.com>

里面有许许多多好玩的项目，包括青龙面板，早上推送一日信息，BILItoolPro 等等项目，大家可以自行摸索。

但是想要上去这个网站，需要一点点 DNS 解析记录或者魔法上网的技能。而后者，有一定风险，害怕你打开潘多拉魔盒，不建议使用。需要百度下怎么修改电脑的【hosts】文件。
