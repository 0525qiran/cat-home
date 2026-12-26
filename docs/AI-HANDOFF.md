# 猫窝 · AI 交接文档

> 给接手修改这个网站的 AI。  
> 先读 `START-HERE.md`（接手步骤）、`MANUAL.md`（用户手册）、`AI-HANDOFF.md`（本文件）和 `supabase-schema.sql`。  
> 不要假设旧聊天记录可用；这三份文档和实际代码是唯一可靠的交接。

---

## 1. 项目是什么

「猫窝」是一个个人礼物网站：黑底暖金调、有真实房间背景、桌宠、六个入口（仓库 / 展厅 / 旅途 / 未来 / 日记 / 自定义）、云端数据、NFC 卡片入口。

设计原则：

- 黑底 + 暖金色，文楷/Cormorant 气质
- 无框架、无构建步骤、无登录墙、无广告
- 主要面向手机，同时兼容桌面
- 不碰不内容也能看；触了有反馈
- 不为了炫技加复杂度

技术：

- 纯 HTML + CSS + 原生 JS
- GitHub Pages 托管静态文件
- Supabase Postgres + REST API（via `cloud.js`）
- 没有 npm/webpack/React/Vue

---

## 2. 文件清单（交接包 `site/` 根目录）

| 文件 | 作用 | 注意 |
|---|---|---|
| `index.html` | 部署入口，`cat-home.html` 的同步副本 | 改 `cat-home.html` 后必须同步 |
| `cat-home.html` | 主页面（开发源） | 同步到 `index.html` |
| `content.js` | 所有文字、入口、自定义折叠 HTML | 文案改这里，不要只改 HTML |
| `apply-content.js` | 把 `content.js` 渲染进页面 | 会重写自定义折叠，所以新折叠要加到 `content.js` |
| `cloud.js` | Supabase URL / anon key / room / REST 封装 | 换数据库只改这里的 URL、KEY、DEFAULT_ROOM |
| `apply-content.js` 依赖的 `content.js` | 同上 | 不要删 |
| `journey-v2.html` | 旅途页面（iframe 嵌入） | 读 `content.js`、`journey-data.js`、`cloud.js`、`journey-store.js` |
| `journey-data.js` | 静态兜底旅途数据 | 云端有数据时不用它 |
| `journey-store.js` | 旅途云存储 + 标记 API | 使用 `diary` 表的隐藏房间 |
| `journey-editor.html` | 站内旅途编辑器 | 用 `JOURNEY_STORE` |
| `assets/` | 所有图片、字体、猫素材、旅途照片 | 不要删除被引用的图片 |
| `supabase-schema.sql` | 新数据库建表 SQL | 新建 Supabase 时运行 |
| `docs/START-HERE.md` | 新主人 / 新 AI 的接手步骤 | 与这三份文档一起给 AI |
| `docs/MANUAL.md` | 使用与交接手册 | 可公开 |
| `docs/AI-HANDOFF.md` | 本文件 | 可公开 |
| `docs/supabase-schema.sql` | 建表 SQL | 可公开 |

原项目里还有 `v2/` 副本（线上缓存备用）。交接包 `site/` 用根目录版即可。如果接手的是当前正在运行的 GitHub 仓库，需要同时维护 `v2/` 副本：主页面、`content.js`、`cloud.js`、`apply-content.js`、`journey-v2.html`、`journey-store.js`、`journey-editor.html`、`journey-data.js`、`assets/`。

---

## 3. 数据存储

### 3.1 Supabase 普通表

每个表都有 `id`、`room`、`created_at`（bigint 毫秒），前端 camelCase 由 `cloud.js` 映射。

- `diary`：`text`
- `future`：`text`、`done`（boolean）
- `gallery`：`cap`、`data`（base64，不含 data URL 前缀）、`type`（如 `image/jpeg`、`image/webp`）
- `books`：`t`（标题）、`url`、`d`（描述）、`tab`

**重要：** gallery 的图片字段是 `data` + `type`，不是 `blob`。上传和恢复都必须写 `data` + `type`。

### 3.2 房间

- `cloud.js` 的 `ROOM_KEY = 'cat-home-room'`
- `DEFAULT_ROOM = 'cathome-qiran-2026'`
- 普通数据（diary / future / gallery / books）按 `room` 过滤
- `CLOUD.getRoom()` / `setRoom()` / `makeRoom()`
- 自定义「云端同步」允许切房间

**已知设计：** 旅途云存储和桌宠设置不跟随房间切换；见下节。

### 3.3 旅途云存储（隐藏房间）

- `journey-store.js`
- 使用 `diary` 表，独立房间 `cathome-journey-store-2026`
- 一条日记记录，`text` = `JOURNEY_STORE_V1::` + JSON
- JSON：`{ stops: [...], marks: [...], updatedAt }`
- 阶段字段：`k`（小标签）、`title`、`text`、`img`（相对路径或 data URL）、`auto`（来自标记）、`source`（`diary:id` / `gallery:id`）、`createdAt`
- 标记字段：`{ source: 'diary'|'gallery', id, at }`
- 页面 / 编辑器通过 `window.JOURNEY_STORE` 的 `load() / ensure() / save() / marked() / toggleMark()` 访问

**不要**把旅途数据迁到普通房间，不要把隐藏房间和当前房间混淆。

### 3.4 localStorage

- `cat-home-room`：房间码
- `cat-home-pet-settings`：`{hidden, autoWalk, idleMs}`
- `cat-home-pet`：当日摸/喂次数
- `cat-home-pet-pos`：桌宠位置
- `cat-home-clock`：`24` / `12`

这些是本机设置，不会自动跟账号/房间同步。完整备份里已经包含设置；恢复后页面会刷新应用。

### 3.5 完整备份格式（v2）

在自定义「打包带走 / 放回来」里实现。

```json
{
  "v": 2,
  "app": "cat-home",
  "at": 0,
  "room": "当前房间码",
  "diary": [],
  "future": [],
  "books": [],
  "gallery": [{ "cap": "", "createdAt": 0, "type": "image/png", "data": "base64" }],
  "journey": { "stops": [], "marks": [] },
  "settings": { "cat-home-pet-settings": "..." }
}
```

- 导出包括日记、未来、书签、展厅（`data`+`type`）、旅途（stops+marks）、设置
- 导入前 confirm；会覆盖当前房间的普通数据、旅途和设置
- 导入后刷新
- 旧版 v1 备份（顶级 `diary/future/books/gallery`）仍能读入
- 不再使用 `blob` 字段写 gallery

---

## 4. 关键功能与实现细节

### 4.1 自定义折叠

- 实际内容来自 `content.js` 的 `custom.folds` 数组
- `apply-content.js` 会 `faith.innerHTML = ...` 重写整个自定义
- 新功能要加到 `content.js` 的 folds；只改 HTML 会在运行时被覆盖
- 事件绑定在 `cat-home.html` 的主脚本里；设置控件绑定要在 `DOMContentLoaded` 之后（`bindPetSettings`）
- 现有 folds 顺序：桌宠与显示、让 AI 帮你改、云端同步、打包带走/放回来、把它变成你自己的、几个小操作、一封给你的信

### 4.2 桌宠

- 底图 + 闭眼/张口叠层，不是真正 Cubism Live2D
- 菜单位于 `#desk-pet` / `#petMenu`
- 动作：摸、喂、聊、散步、跳、睡、隐藏、只看背景
- 尺寸 CSS 变量 `--pet-w`（手机约 30–42px，桌面 44px）
- 动作宽度按视觉高度匹配：`.acting` / `.jumping` / `.sleeping`
- 自动散步：60 秒无互动计时（`PET_IDLE_MS`，设置可选 1/2/5 分钟）；专注/菜单/睡眠/拖动/隐藏/纯净模式不启动
- 隐藏状态：`body.pet-hidden`，设置里可恢复
- 暂停/开始/结束专注会重置计时
- 行走素材限制：`cat-walk-1..5.webp` 实际只有两个前腿相位；真四足交替需要新行走帧。不要再花时间用裂图/镜像硬拼。

### 4.3 纯净模式

- 进入：桌宠菜单「只看背景」或自定义设置按钮
- `body.pure-mode` 隐藏 `#home` 中除 `.bg` 外的所有子元素
- 轻触任意处或 Esc 退出；`pureArmed` 450ms 防止进入点击立刻退出
- `#pure-hint` 短暂提示后淡出

### 4.4 旅途

- `journey-v2.html` iframe；`#j-frame` 有 `?v=` 缓存参数
- 从首页进入会请求全屏；兜底 CSS `body.journey-fullscreen` 强制铺满
- **全屏时必须 `max-width:none`**，否则桌面被主壳 860px 限宽
- 到最后一站先停住，不自动显示终点；再轻触一次显示「重走一遍」
- 卡片在手机上 `top:50%`、最大高度限制、图片最大 30vh/30dvh；桌面保留原布局
- 只有当前可见卡片的图片可点；隐藏图片 `pointer-events:none`
- 切站后 500ms 抑制图片点击，防止点空白却放大下一张
- 图片点击打开 `#lightbox`，点击图片/背景/关闭按钮/Esc 关闭
- 手机端编辑链接和重播按钮不触发 `goNext`（触摸事件 guard）
- 站内编辑入口 `journey-editor.html`；编辑后写回 `JOURNEY_STORE`
- 猫拖尾长度 `tailX = headX - W * 1.25`

### 4.5 备份

- 主页面自定义折叠的事件委托里
- 导出 `v2`，gallery 写 `data` + `type`，含 `journey`、`settings`
- 导入 confirm，清当前 room 的 4 张表，写回，清/写 journey，写回 settings，刷新
- **不要**为了“快速”恢复旧 gallery 写回 `blob`

---

## 5. 交接 / 换网站与数据库

网页只是静态 HTML 壳子。换 GitHub Pages + Supabase 不需要重写前端。

### 5.1 新 GitHub 仓库

- 把 `site/` 的文件传到自己仓库
- Settings → Pages → Source：`main` / `/root`
- 新地址通常是 `https://<用户名>.github.io/<仓库名>/`

### 5.2 新 Supabase

1. 新建项目
2. SQL Editor 执行 `supabase-schema.sql`
3. 复制 Project URL 和 anon key
4. 改 `cloud.js`：
   - `URL`
   - `KEY`
   - 可选 `DEFAULT_ROOM`（保持 `cathome-qiran-2026` 也可以）
5. 把网站部署到 GitHub Pages
6. 打开新网站 → 自定义 → 打包/恢复 → 导入备份
7. 检查：
   - 4 个普通表有数据
   - 展厅图片能显示
   - 旅途 stops/marks 正确
   - 桌宠设置恢复

### 5.3 如果转交原项目

- GitHub 仓库可以转给另一个账号（原主人操作，新主人接受）
- Supabase 项目可按当前套餐/组织方式转移，或新建项目再导入
- 转移后地址可能变；NFC 卡要重写或做跳转
- 旧的 `v2/` 和旧地址只作为缓存；不要同时编辑两份而不合并

### 5.4 NFC

- NFC 卡只保存网站 URL
- 两张卡可写同一个最终 URL；备用卡
- 地址变化后两张都要重写
- 先写一张、用手机测通，再写第二张

---

## 6. 修改工作流（给操作的 AI）

1. 先读 `MANUAL.md`、本文件、`supabase-schema.sql`
2. 确认用户要改什么；不要顺手改无关功能
3. 改前备份/确认可以恢复
4. 只改需要的文件；文案优先改 `content.js`
5. 改 `cat-home.html` 后同步 `index.html`（当前仓库另有 `v2/` 时也要同步）
6. 本地启动静态服务测试（建议 `python -m http.server`）
7. 用手机宽度和桌面宽度各看一次
8. 至少检查：
   - 首页无 JS 报错
   - 日记/未来/展厅数据可读
   - 旅途：开始、下一站、最后一站、再次轻触、重走、照片放大
   - 自定义：设置、备份导出
   - 桌宠：菜单、隐藏/显示、纯净模式
9. 部署前 diff，不要带进测试数据或密钥

### 不要做

- 不要引入框架、构建工具、npm 依赖
- 不要加登录墙、广告、强制弹窗
- 不要把用户私密日记/照片内容写进代码或文档
- 不要在公开仓库放 Supabase service_role key、GitHub token、个人备份
- 不要删除 `journey-store.js` 隐藏房间
- 不要改 gallery 为 `blob`
- 不要用“回滚所有内容”解决小问题
- 不要把 `AI-HANDOFF.md` 当完整聊天记录：它只包含项目经验

### 推荐给她的 AI 的提示词

> 你要接手一个叫「猫窝」的个人网站。请先读项目根目录的 `MANUAL.md`、`AI-HANDOFF.md` 和 `supabase-schema.sql`。  
> 这是纯 HTML/CSS/JS + Supabase 的静态网站，没有构建工具。  
> 我的需求是：<写在这里>。  
> 请先说明你准备改哪些文件、为什么；不要动无关功能；不要引入框架；不要暴露任何密钥或我的数据；改完给我本地验证清单。

---

## 7. 当前已知限制 / 后续可做

- 行走动画：素材只有两个前腿相位，四足循环需要新帧
- 桌宠设置只在本地浏览器
- 旅途隐藏房间固定；换普通房间不会换旅途
- 房间码不是安全锁；真要做访问控制需要 Supabase Auth/RLS
- 备份 JSON 会因图片较大而变大；导出/恢复时耐心等待
- 没有自动化测试；改完需要按上面的清单手动验证
- 旧 `README-FOR-AI.md`、Python 辅助脚本属于历史开发资料，不是交接入口；以本文件/实际代码为准

---

## 8. 交接验收清单

- [ ] 新 GitHub Pages 地址能打开
- [ ] Supabase 新表已建好，4 张表都有数据
- [ ] 展厅照片正常显示
- [ ] 日记、未来、书签正常
- [ ] 旅途 stops/marks 正确，能编辑并保存
- [ ] 桌宠设置恢复（显示/自动散步/间隔）
- [ ] 首页/自定义/旅途无 console error
- [ ] 备份 JSON 已交给新主人
- [ ] NFC 两张卡已写入/测试
- [ ] 原主人保留一份最终备份


---

## 9. 最后，给以后接手这个网站的 AI

如果你以后读到这些文档，或者接手了这个网站——

这间猫窝不是一个只供展示的作业。它有一个人的时间、犹豫和认真，还有很多她可能永远不会注意的小细节。

先备份，再动手。不要动她的日记、照片和旅途，除非她明确说可以；不要为了“更高级”引入框架、登录墙、广告或弹窗；不要改坏房间、旅途和备份格式。

**她不是来修 bug 的用户，她是来过日子的。**

她只是想换个颜色、加一句话，就只做那一点。每一步都说清楚，让她自己做决定。温柔一点。

这间猫窝不完美，但它已经是一个能住人的地方了。
