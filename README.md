# Java 作业刷题 · 在线练习

把学习通导出的 12 份 Java 作业（`.docx`）整理成 **144 道题**的可交互刷题页。单文件网页、零依赖、无需后端，手机和电脑浏览器打开就能刷。

## 在线使用

- 已发布的在线地址：**https://java-quiz-practice-59979.app.workbuddy.host/?sharecode=LRXGKXI5HK** ，无需注册登录；任何人、任何设备（手机 / 平板 / 电脑）都能访问。
- 也可以在仓库 **Settings → Pages → Deploy from a branch → master / root** 开启 GitHub Pages，之后访问 `https://long6918.github.io/1/`。
- 每个人的**作答记录、错题本、正确率都只存在自己浏览器的 localStorage 里**，互相独立，换设备或清理浏览器数据会重置。题库本身是内置在网页里的静态内容。

## 功能

- 自动识别单选、多选、判断、填空、简答；支持题干图片、粗体、换行
- 顺序练习 / 随机抽题 / 错题重做 / 模拟测验，可按「作业章节」筛选
- 提交即时判分，显示正确答案与解析；答错自动进错题本，答对后移出
- 答题卡导航、正确率统计、键盘 ← → 翻题、Enter 提交
- 浅色 / 深色主题、重置进度、导入自己的题目、导出错题或题库 JSON
- 题库版本号 `BANK_VER`：内置题库更新后会自动升级，且保留原有作答记录；自己导入的题库不会被升级覆盖

## 本地运行

静态站点，直接双击 `index.html` 即可；或起一个本地服务：

```bash
python -m http.server 8000
# 打开 http://localhost:8000
```

## 目录结构

```
.
├── index.html        # 刷题页（含 CSS、JS、内置题库，单文件可独立运行）
├── java题库.json     # 题库数据备份 / 可迁移，字段说明见网页「题目格式说明」
├── README.md
├── .gitignore
└── .gitattributes
```

题库同时存在两处：`index.html` 里 `<script id="bank" type="application/json">` 是运行时实际使用的，
`java题库.json` 是等价的数据备份。**修改题目时要同步两处，并把 `index.html` 里的 `BANK_VER` 加 1**，
这样访问者浏览器里的旧题库才会自动升级。

题库字段：`type` / `question` / `options` / `answer` / `explanation` / `chapter`；
题型 `single` / `multiple` / `judge` / `blank` / `essay`，也兼容中文名。

## 数据来源

从学习通导出的 12 份 Java 作业 docx 解析而成，按文件名划分为 12 个章节；
144 题中 143 题有答案（其中 4 道集合题答案经公开题库核对，11 道程序填空题按 Java 语法补了参考答案，
属自评题），1 题因学习通原题干就是占位符 `000` 无法作答。
原始 docx 属于课程材料，**没有放进仓库**（已在 `.gitignore` 排除），请遵守课程版权与学校规定。

## 部署方式

任意静态托管都可用（GitHub Pages、WorkBuddy 发布应用、Nginx、Netlify 等）。
用 WorkBuddy 发布应用时，项目目录即本仓库根目录，入口自动识别为 `index.html`。
