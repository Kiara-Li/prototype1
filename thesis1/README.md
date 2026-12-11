# Thesis 1 Final Presentation

本地：`http://localhost:8765/thesis1/`（根目录起 `python3 -m http.server 8765`）
线上：`https://kiara-li.github.io/prototype1/thesis1/`

操作：`←` `→` / 空格 / 滚轮翻页 · `F` 全屏 · `N` 讲稿（只有讲的人看得见，投影上也会显示，所以上台前先确认是不是关着的）
地址后面加 `#field` `#book` `#cards` `#p2c` `#spring` 等可以直接跳到某一屏（id 见下表）。

## 字号只有三种

改的时候守住这条，别加第四种：

| | class | 用在哪 |
|---|---|---|
| A | `.t1` | 标题，一屏一个 |
| B | `.t2` | 一句话（Thesis 2 那两屏的陈述） |
| C | `.body` | 正文、图注、mono 小标签、时间线 |

要做区别就改**字重**（300 / 500）、改**字体**（sans / Everett Mono）、改**灰度**（白 / `--mut` 灰），不要改字号。
图片里本来就排好的字不算在内。

## 十四屏

| # | id | 功能小标题 | 标题 | 下面放什么 |
|---|----|------|------|----|
| 0 | `cover` | — | Thesis 1 Final Presentation | 整份 deck 只有这一屏用展示字号 `--t0` |
| 1 | `field` | Research for the 256 Book | Field Research | 一张大图，图里原来那两句说明已裁掉 |
| 2 | `book` | Outcome of the field research | 256 Book | 40 页扫描件自己翻（`img/pages`），1.2 秒一页 |
| 3 | `survey` | Research for the website | Line-Drawing Survey | 两张原始 TRACE 问卷，**反色**（Adelaide / Yakutsk），英文的 |
| 4 | `prototype1` | Outcome of the survey | Prototype 1 | 左：手框那张原图；右：01–05 五个页面那一条 |
| 5 | `feather` | Bringing people to the site | Paper Feather | 三块底边对齐、一块比一块高：折纸步骤在转 / 街上那组慢慢切 / 鸽子和羽毛的视频 |
| 6 | `cards` | Toward Prototype 2 | A Card Game | 两张，裁成同一比例，正好把下半屏铺满 |
| 7 | `p2b` | Prototype 2.b | Improve the Model for Everyone | 三张底边对齐往上走：FUCK AI / Updated Terms / Nancy，一块比一块大 |
| 8 | `p2c` | Prototype 2.c · Final | Pull to Refresh | 只有视频，放中间 |
| 9 | `archive` | — | — | `/thesis-living-archive/#play` 几乎满屏，没有标题也没有地址栏；右下角 ← BACK / NEXT → |
| 10 | `inquiry` | Thesis 2 · 01 | Inquiry and position | 三句话并排、底边对齐 + 右上角 Nintendo Labo |
| 11 | `make` | Thesis 2 · 02 | What I plan to make and test | 三句话并排、底边对齐 + 右上角鹦鹉研究 |
| 12 | `spring` | Thesis 2 · 03 | Spring schedule | 七个节点的时间线 |

12/9 office hours 之后：**Look Up 和 Prototype 2 那几屏的句子全删了**，只留功能小标题 + 标题，图放到最大。
Pascal 说这几页你人就在旁边讲，文字没人读；Thesis 2 那三屏是未来、还没有图，所以留文字。
原来的 `p2a` NOTICE 整屏删掉了（他也同意那页讲的是另一个问题）。

Thesis 2 三屏的标题直接用老师作业里的说法（inquiry and position / what you plan to make and test / your spring schedule）。

视频和 Theme Race 都只有在当前这一屏才会加载，翻走就卸掉，所以每次翻到都是从头开始（视频静音自动播，race 从 W01 重新跑）。**这三样都要联网**，教室 wifi 不稳的话先在课前把页面打开放一遍。

Living Archive 那一屏是真的把 `#play` 开在 deck 里，占掉几乎整屏，网站按投影的尺寸自己排版，上面只留一行地址。

两件事靠「deck 和 Living Archive 同源」才成立（线上都在 `kiara-li.github.io`，本地也在同一个端口）：

- **静音**：挂 iframe 之前 deck 先写 `localStorage['la-sound'] = 'off'`，网站右上角会直接显示 Sound off。不用改 Living Archive 那个仓库。
- **键盘**：点进网站里之后键盘事件落在 iframe 里，原来就翻不了页了。现在把同一个 keydown 也挂进 iframe 的 document，所以在里面拖完照样能按 ← →。网站自己只用 Esc，不冲突。

## 讲稿（页面里按 N 也能看到）

**1 · Field Research** — 鸽子停在为人造的东西上：壁灯、路灯、防火梯、路灯横臂，城市的每个高度上都有。我把纽约各处拍到的鸽子按停留高度排序，再和城市自己的街道设施安装标准对照。高度是人和鸽子共用的那一个量度。

**2 · 256 Book** — 书的结构就是城市的结构：章节和页码跟着安装高度走，每翻一页就往上走一层。每个跨页把一张人的有名照片和一只用同一结构、在同一高度的鸽子放在一起。

**3 · Line-Drawing Survey** — 书用的是别人的有名照片。我想要离眼前的人更近的东西，所以做了问卷：把你在每座城市的时间画成一条线，再写下你记得的动物和植物。项目从有名的图像转向个人对城市的记忆。记起物种最多的那位朋友，是在那座城市最开心的。

**4 · Prototype 1** — 网站用两个动作来走：用双手框住一只鸽子把它收下来，抬头往上爬。你一直往上穿过这座城市。路上网站会问你一些事，你自己打字回答——窗外能看见什么、上一次抬头时天是什么颜色——这样你自己的记忆被带回来，也看见那些你从没决定过、却一直和鸽子共享的地方。

**5 · Paper Feather** — 问题是：只有我站在旁边讲的时候网站才成立。除了改界面，我还得回答人怎么自己找到它。所以我把邀请折成一只纸羽毛，散在城市里——车上、花坛里、地铁格栅上、鸽子旁边。展开它就能看到网址。

**6 · A Card Game** — 一副关于我们在城市里不加思索做出的判断的牌：一张动作牌（reach、hover、look for、read），一张条件牌（hands full、in a hurry、using a second language），再加一件街上的东西。四个人在没有规则的情况下玩，发明了四种不同的玩法。留给我的是：这些判断全都建立在有一个身体上。如果我们谁都变不成鸽子，凭什么觉得 AI 能变成我们？Prototype 2 就从这个问题开始。

**7 · Prototype 2.a · NOTICE** — 让公司拿我们分享的东西训练 AI 的那个开关，埋在好几层设置里，没人会直接告诉你。NOTICE 是一个 Chrome 插件，你浏览时它去读这个网站公开的数据政策；网站只要说了可能把你的数据用于 AI 训练，页面上立刻出现一块黄色警告牌，点一下就跳到公司自己写这句话的那一页。想法来自实体空间：CCTV 的告示是法律要求必须明显的。我想把那种明显搬到屏幕上。

**8 · Prototype 2.b · Improve the Model for Everyone** — 这个才是对那个问题的直接回答：如果那些靠肌肉记忆、想都不想就做的动作，比如爬楼梯，被明确宣布要拿去训练 AI，人会怎么反应？我把 ChatGPT 的 "Improve the model for everyone" 这个设置连同它的界面一字不差地复制下来，做成 CCTV 告示贴在 2 West 二楼的楼梯间。在 ChatGPT 里这个选项在 Settings → Data Controls，默认是开的。我看到的是：有人很快读成一种对 AI 的讽刺，还有人直接在告示上写了回应。

**9 · Prototype 2.c · Pull to Refresh** — 要真的教 AI 我们的手势，我就得去训练一个模型，那时意义就不再来自设计了。但这些手势本身还是抓着我，所以我顺着其中一个往回走。Pull to refresh 是为一个 Twitter 客户端发明的，今天到处都是，哪怕 app 自己就会更新，我们还是拉，因为拉着舒服。往回追，这个动作要老得多。这是一台纸做的手机，七层，每拉一次露出这个动作更早的一次生命——MUJI 的 CD 机、拉链、老虎机、卷帘、火警拉闸、卷轴、摘苹果的那只手。上面每一句都是文章、专利或判决书里的原文，没有一句是我自己写的。我把一个已经被翻译进数字世界的动作带回实体，然后问：如果这个翻译失败了会怎样。

## Thesis 2 三页的来源

文字是你给的定稿，一个字没改（第 1 页三句含 Q13 的 position，第 2 页三句含测试那句）。
时间线按你 Living Archive 上那张 Spring 2027 Schedule 表细分成七个节点：
Week of Jan 5（纸板 + 手机传感器测试，下面用 mono 列了 gyroscope / accelerometer / camera / mic）、
Jan 12–21（拍朋友的宠物、联系 Harpreet Sareen）、Jan 22 Kickoff、Feb 5–12（第一个动物原型 + Thesis Exchange）、
Feb 19–Mar 5（第二个物种、人的版本、带回家的纸板套件、视觉系统）、Mar 12–26（dry submission + catalog）、
Apr 16–23（终评 + Thesis Fair）。老师定死的日子和你自己的计划写在一起，第一根刻度是白的。

## 还没做的

Living Archive 本身的更新（Thesis 2 Proposal 拆成 Q1–Q15 的 node、Schedule 单独一个 node、Q4 配图）也还没动。

## 素材来源

- `img/field.jpg` `img/book.jpg` `img/survey.jpg` `img/proto1.jpg`：从 `初版/Kexin-Kiara-Li_MADE_Portfolio.pdf` 第 1、2 页按 3 倍（5760 × 3240）切出来的，原文件里的斜体小标题已经涂掉，标题用页面自己的字重排。
- `img/fold-1…5.png`：`look-up/assets/fold/` 的 step1 / 2 / 4 / 6 / 12。
- `img/feather-city-1…4.jpg`：`桌面/final lookup/yaosilei/` 的 IMG_7831、7869、7865、7855 原图（作品集里那四张是它们的裁切版）。
- `img/cards-1.jpg` `img/cards-2.jpg` `img/p2c-objects.jpg`：你在对话里发的三张（1466×1100、1464×1084、1326×1806）。如果有更大的原图，换掉会更锐。
- `img/pages/f01…f40.jpg`：Living Archive 的 `assets/img/256-pages/full/`，缩到 1500 宽（11 MB → 4.6 MB）。网站上是 2 秒一页，这里 1.2 秒。
- `img/ref-labo.jpg` `img/ref-parrot.jpg`：Living Archive Q4 参考里的 `t2-refs/5-labo`、`t2-refs/4-parrot`，缩到 1200 宽。
- `img/p2b-1…3.jpg`：Living Archive 的 `assets/img/p2b-show/full/` 里 img-6160、6151、6164，原图 2800×1867，缩到 1800 宽。

## 字体

Neue Haas Grotesk（45 Light 正文 / 65 Medium 标题）在这台电脑上没找到字体文件，页面里写的是「本机装了就用，没装退回 Helvetica Neue」。Helvetica Neue 是它的同源字体，形状最接近，投影上几乎看不出差别。如果你手上有 NHG 的 woff2 / otf，丢进 `fonts/` 我再接上去。
TWK Everett Mono Thin 已经从 `~/Downloads/TWKEverettMono.zip` 取了 woff2 放进 `fonts/`，小标签用的就是它。


## 两个要记住的坑

**阶梯那两行（`.cols.stair`，Paper Feather 和 2.b）**
高度写在行内 `style="--h: 23"`，单位是网格 `--u`，不是百分比。用百分比会和行高互相依赖，整行会撑爆、图全部跑到屏幕外。
类名也别再叫 `step`：`.step` 是「每一屏」的类名，撞上之后整行会被当成一张幻灯片拿到 `position:absolute; opacity:0`，直接消失。
三块的宽度加起来不能超过 85u（左右两条边距之间），现在 2.b 是 84.5u，已经顶到头了——这就是为什么上面还空着一截，没有别的办法，除非把图裁得更方。

**Archive 那一屏的键盘**
在嵌进来的网站里点过之后，焦点就落在 iframe 里，`←` `→` 不一定还能翻页。做了四层保险：
往网站写 `localStorage['la-sound'] = 'off'` 顺手静音；把 deck 自己的 `keydown` 塞进 iframe 的 document（同源才行，线上和本地都是同源）；鼠标移出 iframe 就 `window.focus()`；
最后是右下角那两个按钮 ← BACK / NEXT →，键盘再怎么失灵，点它一定能走。讲的时候记得有这两个按钮。

滚轮翻页的门槛调得很高（要连着滚一大段才算一次），现场手蹭到触控板不会跳页。
