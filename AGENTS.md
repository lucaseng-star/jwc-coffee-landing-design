# 给 AI 的规则：JWC 咖啡周末班三页设计版

这是设计稿网站，不是正式网站。推到 `main` 后，那个仓库的线上网页会自动更新，通常一两分钟。
你在帮设计师改画面。用设计师的语言回答，少用技术词。

## 开始前：你能不能推到这个仓库？

- 能推：直接改，推到 `main`。
- 不能推（多数情况）：不用等权限，复制一份来改。
  1. 用设计师自己的 GitHub 账号 fork 这个仓库。
  2. 在 fork 里打开 GitHub Pages：Settings → Pages → Deploy from a branch → `main`，文件夹选 `/ (root)`。
  3. 改 fork 里的文件，推到 fork 的 `main`。
  4. 线上网址是 `https://<设计师的用户名>.github.io/jwc-coffee-landing-design/`。确认打得开，再把网址给设计师，由设计师发给 Lucas。
- 设计师没有 GitHub 账号：下载 https://github.com/lucaseng-star/jwc-coffee-landing-design/archive/refs/heads/main.zip ，在电脑上改，用浏览器打开 HTML 看效果，改完把整个文件夹压缩后发给 Lucas。

## 文件

| 要改什么 | 改哪里 |
|---|---|
| 零基础页的文字、照片 | `beginner.html` |
| 在家咖啡页的文字、照片 | `home-coffee.html` |
| 拉花页的文字、照片 | `latte-art.html` |
| 颜色、字体、大小、留白、排版（三页一起变） | `design.css` |
| 照片 | `assets/` |

`base.css` 和 `assets/site-tailwind.css` 是网站原本的底层样式，不要改。要盖过它们，就写在 `design.css`。
`page.js` 管点击和底部价钱栏，`wrap.js` 让中文词语不被拆成两行，通常都不用动。
没有安装步骤，也不用编译，直接改文件就行。

## 段落编号（设计师会用编号讲）

第一个数字是页：1 = 零基础，2 = 在家咖啡，3 = 拉花。第二个数字是段落：

| 编号 | 段落 | 在 HTML 里找 |
|---|---|---|
| x-1 | 首屏 | `class` 含 `a-hero` |
| x-2 | 老师怎么解决 | `id="jv-solution-now"` |
| x-3 | 学生证明 | `id="jv-proof"` |
| x-4 | 课堂上会做到什么 | `id="jv-solution"` |
| x-5 | 老师 | `id="jv-teachers"` |
| x-6 | 保证 | `id="jv-guarantee"` |
| x-7 | 价钱 | `id="contact"` |
| x-8 | 选日期报名 | `id="book-date-section"` |

## 可以改

- 照片、排版、留白、字的大小、颜色、字体
- 文字可以缩短，意思不要变
- 三页保持同一个版型，这样才比得出哪一页效果好

## 不要改

- 价钱、日期、付款方式、报名栏位的内容（外观可以改）
- 数字：80%、8 堂、3 人一组、每班最多 12 人
- 每个段落的 `id`，删了就接不回正式网站
- 保证的条件：下一期免费跟，缺课补课依当期名额
- V60 手冲套装要写明「8 堂全套一起报」才送
- 不要写「每人一台机」或「每人亲手做 52 款」，这两句不是事实
- 不要编学生评价、数字或奖项
- 不要加付款、表单提交、追踪代码、密码或金钥

设计师要求改上面这些时，先告诉设计师要问 Lucas。

## 改完要做

1. 用手机宽 390 和电脑宽 1440 各看一次：没有左右滑动，字没有被切掉，照片有出来。
2. 新照片先压到 400 KB 以下，宽度不超过 1600，放进 `assets/`，文件名用英文。只用有权使用的照片。
3. 标题用的字体只收了页面现有的字。换了新字后，如果有几个字看起来不一样，把 `design.css` 里的标题字体改成 Google Fonts 的 Noto Serif SC。
4. commit 讯息写清楚改了哪一段，例如「1-2 照片换大」，然后推到 `main`。
5. 把线上网址给设计师看。改坏了就用 `git revert` 退回。

原版线上网址：https://lucaseng-star.github.io/jwc-coffee-landing-design/
