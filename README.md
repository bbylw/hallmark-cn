# Hallmark

> 本仓库为 [Nutlope/hallmark](https://github.com/Nutlope/hallmark) 的中文展示站（[hallmark-cn](https://github.com/bbylw/hallmark-cn)），已同步至上游 **v2.0.0**（50 套材质主题 · 三层关卡 · 53 条独立路由）。

**一个专为 Claude Code、Codex、Cursor 和 OpenCode 打造的设计 skill，拒绝生成看起来像 AI 产物的界面。**

[usehallmark.com](https://www.usehallmark.com) &nbsp;·&nbsp; 五十套主题 &nbsp;·&nbsp; 按需 Custom 定制 &nbsp;·&nbsp; 点名触发 Redesign 与 Audit

由 Together AI 打造。

<p align="center">
  <img src="https://raw.githubusercontent.com/Nutlope/hallmark/main/site/OG-hallmark.png" alt="Hallmark，终结 AI 模板味的设计 skill" />
</p>

Hallmark 先守住一条硬底线，然后放手让你发挥。它会从五十种材质目录中抽取三套主题，围绕访客真正要完成的动作来搭建页面，并在真实浏览器里逐项检查那些「一看就是机器写的」坏毛病：每段标题上方挂眉题（eyebrow）、全大写拉宽字距的标签、标题里强行染一个彩色词、整页空框或纯堆照片、首屏漏出屏幕外、每页结尾都塞邮箱订阅框、点提交只会说谢谢却不发任何请求。最后还会由一个全新上下文的审查代理做终审把关。

关卡分为三层。**Floor（硬底线）** 绝不放行（对比度、焦点、弱动效兜底、禁止编造数据、移动端不崩溃）。**Reflex（默认反射）** 是模型惯常跌入的默认套路；若某次构建有充分理由，可在记录中显式豁免。**Finish（工艺细节）** 用于打磨手艺，逐条回应但永不阻塞交付。

---

## v2 新变化

- **五十套主题。** 每一套都是实实在在的「材质」（纸面、字体、色彩、表面纹理、专属控件与质感），附带完成页面的实景样张；每次构建在此材质上重新排版。
- **围绕使命构建。** 预约页能真预约，商店能真下单，通讯能真订阅：核心行动待在用户习惯的位置，页面在完成它时收束。
- **Custom 自定义。** 只要点名 Custom，Hallmark 就放下全部目录配方，仅依你的提示词配合硬底线与关卡从零设计。
- **抓取你自己的真实产品。** 指向一个网址、本地开发服务器或桌面应用，它会用 `capture.mjs` 自行截图。
- **真实开源摄影。** 内置 755 张来自 Wikimedia Commons 的开源实拍照片，按主题自动挑选并在页面署名。
- **Redesign 与 Audit。** `/hallmark redesign <path>` 在保留原有内容与交互接线的前提下重构视觉；`/hallmark audit <path>` 只出排查报告。

---

## 五十套主题（精选十例）

<table>
  <tr>
    <td width="20%"><a href="https://www.usehallmark.com/themes/dusk/"><img src="https://raw.githubusercontent.com/Nutlope/hallmark/main/docs/screenshots/dusk.jpg" alt="Dusk 主题：Closewise 银行对账" /></a></td>
    <td width="20%"><a href="https://www.usehallmark.com/themes/cobalt/"><img src="https://raw.githubusercontent.com/Nutlope/hallmark/main/docs/screenshots/cobalt.jpg" alt="Cobalt 主题：Relay Webhook API" /></a></td>
    <td width="20%"><a href="https://www.usehallmark.com/themes/studio/"><img src="https://raw.githubusercontent.com/Nutlope/hallmark/main/docs/screenshots/studio.jpg" alt="Studio 主题：Field Office 品牌工作室" /></a></td>
    <td width="20%"><a href="https://www.usehallmark.com/themes/atelier/"><img src="https://raw.githubusercontent.com/Nutlope/hallmark/main/docs/screenshots/atelier.jpg" alt="Atelier 主题：Maison Orla 香氛工坊" /></a></td>
    <td width="20%"><a href="https://www.usehallmark.com/themes/ribbon/"><img src="https://raw.githubusercontent.com/Nutlope/hallmark/main/docs/screenshots/ribbon.jpg" alt="Ribbon 主题：Lull 助眠声音应用" /></a></td>
  </tr>
  <tr>
    <td><b>Dusk（暮色）</b><br/><sub>Closewise · 银行对账</sub></td>
    <td><b>Cobalt（钴蓝）</b><br/><sub>Relay · Webhook API</sub></td>
    <td><b>Studio（工作室）</b><br/><sub>Field Office · 品牌设计</sub></td>
    <td><b>Atelier（工坊）</b><br/><sub>Maison Orla · 香氛工坊</sub></td>
    <td><b>Ribbon（丝带）</b><br/><sub>Lull · 助眠声景</sub></td>
  </tr>
  <tr>
    <td width="20%"><a href="https://www.usehallmark.com/themes/furrow/"><img src="https://raw.githubusercontent.com/Nutlope/hallmark/main/docs/screenshots/furrow.jpg" alt="Furrow 主题：Fieldbook 农场记录" /></a></td>
    <td width="20%"><a href="https://www.usehallmark.com/themes/dose/"><img src="https://raw.githubusercontent.com/Nutlope/hallmark/main/docs/screenshots/dose.jpg" alt="Dose 主题：Tandem 家庭用药应用" /></a></td>
    <td width="20%"><a href="https://www.usehallmark.com/themes/refract/"><img src="https://raw.githubusercontent.com/Nutlope/hallmark/main/docs/screenshots/refract.jpg" alt="Refract 主题：Bellwater Lido 露天泳池" /></a></td>
    <td width="20%"><a href="https://www.usehallmark.com/themes/vantage/"><img src="https://raw.githubusercontent.com/Nutlope/hallmark/main/docs/screenshots/vantage.jpg" alt="Vantage 主题：Swath 施工三维扫描" /></a></td>
    <td width="20%"><a href="https://www.usehallmark.com/themes/hedgerow/"><img src="https://raw.githubusercontent.com/Nutlope/hallmark/main/docs/screenshots/hedgerow.jpg" alt="Hedgerow 主题：Five Mile Gin 蒸馏酒厂" /></a></td>
  </tr>
  <tr>
    <td><b>Furrow（犁沟）</b><br/><sub>Fieldbook · 农场记录</sub></td>
    <td><b>Dose（剂量）</b><br/><sub>Tandem · 家庭用药</sub></td>
    <td><b>Refract（折射）</b><br/><sub>Bellwater Lido · 露天泳池</sub></td>
    <td><b>Vantage（制高点）</b><br/><sub>Swath · 工程三维扫描</sub></td>
    <td><b>Hedgerow（树篱）</b><br/><sub>Five Mile Gin · 蒸馏酒厂</sub></td>
  </tr>
</table>

以上只是五十套中的十套。主题是「材质」，不是「大纲」：它从不规定页面放什么内容或按什么顺序排，同一个主题接到两个不同需求，也会长出两张截然不同的网页。完整目录位于上游 [`references/themes/`](https://github.com/Nutlope/hallmark/tree/main/skills/hallmark/references/themes/)，全部实景效果可在 [usehallmark.com](https://www.usehallmark.com) 及本中文站预览。

---

## Custom（定制分支）

只要在提示词里点名 **custom**，Hallmark 就会放下全部预设主题：没有预设结构、没有固定组件、没有现成调色配方，只保留 Floor 硬底线、关卡以及 [`direction.md`](https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/references/direction.md) 中的简短引导，围绕这个客户独一无二的想法展开设计。

---

## 一次构建是如何跑起来的

1. **Pre-flight 预扫描**：先读项目配置（字体、调色板、框架、已锁定的 `design.md`），并一次性向你索要真实素材（照片、截图、真实数据），绝不编造数字。
2. **抽签定调**：`scripts/theme.mjs deal` 抽出三套契合提示词且避开历史记录的主题；`draw` 根据页面使命抽取解剖结构。
3. **首屏冷评**：先独立构建 Hero 首屏，真实渲染并冷眼评审通过后，再展开其余章节。
4. **八宽度校验与终审**：`scripts/sloplint.mjs --render` 在八个视口宽度下做实机检查，随后由独立子代理以全新上下文进行终审。

每个页面都是自包含的 HTML 与 CSS，并在 CSS 开头第一条注释里盖上决策印章。

---

## Redesign 与 Audit

除非你明确点名 Hallmark，否则它绝不会去动一个已经存在的界面：

```
/hallmark redesign ./src/app
/hallmark audit ./index.html
```

完整 Redesign 会保留全部原有内容与交互接线，同时更换视觉系统与布局；如只需微调，可指定 *keep the layout*（仅换肤）或 *polish*（仅清除 AI 痕迹）。`sloplint --before` 会先记录每一条链接、字段、事件处理函数与标题，`sloplint --kept` 会在重做后校验无一遗漏，并交付改前/改后对比。

---

## 安装

```bash
npx skills add nutlope/hallmark -g
```

加上 `-g` 为所有项目全局安装；去掉则仅安装到当前项目。需要 Node 18 或更高版本。浏览器校验（`sloplint --render`、截图）还需 `npm i -g puppeteer-core` 与 Chrome；若缺少浏览器，静态检查仍可正常运行。

| 工具 | 安装位置 | 调用方式 |
| --- | --- | --- |
| Claude Code | `~/.claude/skills/hallmark` | `/hallmark <prompt>` 或直接描述新建页面 |
| Codex CLI | `~/.agents/skills/hallmark` | `$hallmark <prompt>` 或直接描述新建页面 |
| Cursor | 自动发现上述目录 | `/hallmark <prompt>` 或直接描述新建页面 |
| OpenCode | 自动发现上述目录 | `/hallmark <prompt>` 或直接描述新建页面 |

- **仅安装到单个工具：** `npx skills add nutlope/hallmark -g --agent claude-code`（可选 `codex`、`opencode`、`cursor`、`github-copilot`）。
- **作为 Claude Code 插件安装：** `/plugin marketplace add nutlope/hallmark`，随后 `/plugin install hallmark@hallmark`（调用为 `/hallmark:hallmark`）。
- **从仓库克隆运行：** `node skills/hallmark/scripts/install.mjs` 会在复制前校验每一份主题与参考文档；`install-hook.mjs` 可为 Claude Code 加上编辑时的 Floor 实时检查钩子。
- **校验任意网页：** `node skills/hallmark/scripts/sloplint.mjs <file-or-dir> --render`。

---

## 致谢与启发

[Impeccable](https://github.com/pbakaus/impeccable) · [frontend-design](https://github.com/anthropics/claude-code/tree/main/plugins/frontend-design) · [Open Design](https://github.com/nexu-io/open-design) · [Kami](https://github.com/tw93/kami) · [taste-skill](https://github.com/Leonxlnx/taste-skill) · [huashu-design](https://github.com/alchaincyf/huashu-design) · [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) · [Emil Kowalski's skills](https://github.com/emilkowalski/skills) · [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines)

## 许可协议

MIT。随意使用、fork、发布。

照片库（`skills/hallmark/scripts/photos.json`）仅索引托管于 Wikimedia Commons 的开源摄影链接，仓库本身不存放图片文件；每张照片保留各自的开源协议（CC0、Public Domain、CC BY 或 CC BY-SA），Hallmark 会在页面上标明署名。
