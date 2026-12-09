# 猫窝 · 给 AI 的开发交接文档

> 如果你是一个 AI，正在帮这个网站的主人改东西——先读这一页。
> 读完之后，你会知道这个网站怎么搭的、踩过哪些坑、哪些地方别碰。

---

## 1. 这是什么

一个单页网页应用，名字叫「猫窝」。

- **入口**：`https://0525qiran.github.io/cat-home/`
- **实体**：一张 NFC 卡片，碰一下手机就打开这个网址
- **作者**：一个不太会画画的人，用代码一行行写的
- **主人**：一个学计算机的女生，喜欢猫

**设计原则**：

- 黑底 + 暖金色调（和实体卡一致）
- 不碰也能看，碰了有惊喜
- 没有菜单、没有教程、没有登录墙
- 数据归她自己

---

## 2. 技术栈

| 层 | 用什么 |
|---|---|
| 托管 | GitHub Pages（免费） |
| 前端 | 纯 HTML + CSS + 原生 JS（**没有框架、没有构建步骤**） |
| 数据 | Supabase（Postgres + REST API） |
| 文件结构 | 单页 + 几个外部 js |

**没有 npm、没有 webpack、没有 React。改完直接刷新就生效。**

---

## 3. 文件结构

```
cat-home/
├── index.html          主页面（= cat-home.html 的副本）
├── cat-home.html       主页面（开发用，部署时复制成 index.html）
├── content.js          ★ 所有文字都在这，改文字只改这个
├── cloud.js            ★ Supabase 连接 + 房间码
├── apply-content.js    把 content.js 的文字填进页面
├── journey-v2.html     旅途（iframe 嵌入）
├── cloud.js            ← 注意：要在主脚本之前加载
└── assets/
    ├── scene-morning.jpg    清晨
    ├── scene-afternoon.jpg  下午
    ├── scene-dusk.jpg       黄昏
    ├── scene-night.jpg      夜晚
    ├── home-bg.jpg          通用背景
    ├── cat-walk-1..4.png    猫的行走帧
    └── ...
```

---

## 4. 六个窗口

| 窗口 | 位置 | 数据表 | 说明 |
|---|---|---|---|
| 仓库 | `#warehouse` | `books` | 内置 7 个免费资源 + 自添加 |
| 展厅 | `#gallery` | `gallery` | 上传图片（base64 存云端） |
| 旅途 | `#journey` | 无 | iframe 嵌 `journey-v2.html` |
| 未来 | `#future` | `future` | 卡片 + 勾选完成 |
| 日记 | `#diary` | `diary` | 按时间倒序 |
| 自定义 | `#custom` | 无 | 云端/打包/教程/信 |

---

## 5. ★ 踩过的坑（重点，别重踩）

### 5.1 编码相关

**坑 1：PowerShell 写文件会加 BOM**

- 现象：JSON 解析失败、中文乱码
- 原因：`Set-Content -Encoding UTF8` 在 PS 5.1 加 BOM
- 解法：用 `[System.IO.File]::WriteAllText($p, $s, (New-Object System.Text.UTF8Encoding($false)))`

**坑 2：PowerShell 多行 Python 会被吃引号**

- 现象：`SyntaxError: unterminated string`
- 原因：`pwsh -c "python -c \"...\""` 多层引号嵌套
- 解法：**把 Python 写成 `.py` 文件再执行**，别用 `-c`

---

### 5.2 页面加载顺序（这里最坑）

**坑 3：脚本加载顺序**

- 现象：`CLOUD is not defined`
- 原因：`cloud.js` 的 `<script src>` 放在了主 `<script>` **后面**
- 解法：**`cloud.js` 必须在主内联脚本之前**

```html
<script src="cloud.js"></script>   ← 先
<script>
  // 主逻辑
</script>
```

**坑 4：DOM 还没生成就绑定事件**

- 现象：`Cannot read properties of null (reading 'addEventListener')`
- 原因：弹层 DOM 插在了 `<script>` 之后
- 解法：**动态生成的元素用事件委托**（`document.addEventListener('click', ...)`）

**坑 5：`apply-content.js` 会重写 `#custom`**

- 现象：自己加的按钮消失
- 原因：`apply-content.js` 用 `innerHTML` 重新渲染了自定义页面
- 解法：**要加的东西写进 `content.js` 的 `custom.folds`**，不要直接改 HTML

---

### 5.3 Supabase 相关

**坑 6：401 不是 key 错，可能是没授权**

- 现象：`401 Unauthorized`
- 原因：表建好了、RLS 开了，但没给 `anon` 角色 GRANT
- 解法：

```sql
grant select, insert, update, delete on public.diary to anon;
grant usage, select on all sequences in schema public to anon;
```

**坑 7：新版 key 不兼容旧代码**

- 现象：`sb_publishable_...` 用了 401
- 解法：用 **legacy anon key**（`eyJhbGci...`），在 Settings → API Keys → View legacy

**坑 8：字段名驼峰 vs 下划线**

- 现象：`Could not find the 'createdAt' column`
- 原因：前端用 `createdAt`，数据库是 `created_at`
- 解法：在 `cloud.js` 里做映射（`toDb` / `fromDb`）

**坑 9：DNS 解析失败**

- 现象：`DNS name does not exist`
- 原因：项目刚建，API 域名还没生效（等 5–10 分钟）
- 或者：项目 ref 抄错了（**一个字母都不能差**）

---

### 5.4 布局 / 显示相关

**坑 10：手机竖屏用横图必然糊**

- 原因：16:9 横图 cover 到 9:16 竖屏，必须放大 1.67 倍
- 解法：**用竖版图**，或者接受轻微糊

**坑 11：`100vh` 在手机浏览器不准**

- 现象：地址栏出现/消失时元素错位
- 解法：用 `100dvh`，或者 `env(safe-area-inset-*)`

**坑 12：华为浏览器会省流降画质**

- 现象：同样的网页，华为浏览器糊、Chrome 清晰
- 原因：华为浏览器默认开省流/无图模式
- 解法：**用户自己去设置里关掉**，网页改不了

**坑 13：`backdrop-filter` 旧内核不支持**

- 解法：`@supports not (backdrop-filter: blur(4px))` 降级成纯色

---

### 5.5 数据相关

**坑 14：IndexedDB 按「浏览器 + 域名」隔离**

- 现象：手机写的，电脑看不到；Chrome 写的，华为浏览器看不到
- 原因：浏览器安全设计，无法绕过
- 解法：**上云端**（Supabase），或者导出/导入

**坑 15：GitHub token 不能放前端**

- 原因：网页代码公开，F12 能看到 token
- 解法：Supabase 的 anon key 才是设计成公开的（配合 RLS）

---

### 5.6 Git 相关

**坑 16：`Remove-Item "$dst\*"` 会删掉 `.git`**

- 后果：git 向上找到工作区的仓库，`git add -A` 把整个工作区提交了
- 解法：**清空目录前先确认 `.git` 要不要留**

**坑 17：GitHub 直连被墙**

- 现象：`Could not resolve host: github.com`
- 解法：用 `gh-proxy.com` 代理（URL 里带 token）：

```
https://用户名:token@gh-proxy.com/https://github.com/用户名/仓库.git
```

**坑 18：`~/.gitconfig` 被锁**

- 现象：`could not lock config file`
- 解法：用 `GIT_CONFIG_GLOBAL` 指向临时文件，别动全局

---

### 5.7 素材相关

**坑 19：AI 生成的视频必然掉清晰度**

- 原因：视频是有损压缩 + 分辨率限制（480p/720p）
- 解法：**静态图 + 代码动效**（粒子、光斑、飞鸟），永远清晰

**坑 20：单张合成图不能动局部**

- 原因：图是死的像素
- 解法：分层图（窗帘/绿植/猫各一张透明 PNG），或者接受不动

---

## 6. 部署流程

```bash
# 1. 改完文件
# 2. 复制到部署目录
cp cat-home.html index.html
# 3. 推到 GitHub
git add -A
git commit -m "xxx"
git push
# 4. 等 1-2 分钟，GitHub Pages 自动构建
```

**注意**：`index.html` 是 `cat-home.html` 的副本，两个要同步。

---

## 7. 数据迁移（她要把网站搬走时）

**三种情况**：

| 情况 | 做法 |
|---|---|
| **换浏览器/设备** | 什么都不用做，云端自动同步（房间码固定） |
| **换 GitHub 账号** | 打包带走 → 新站点放回来 |
| **想用别人的猫窝** | 自定义 → 云端同步 → 输对方的房间码 |

**房间码**：`cathome-qiran-2026`（写死在 `cloud.js` 里，改它就能换房间）

---

## 8. 给 AI 的话

如果你在帮这个网站的主人改东西，请记住：

1. **别加广告、弹窗、登录墙**——这是个礼物，不是产品
2. **别把数据传到第三方**——数据只在她自己的 Supabase 里
3. **改文字去 `content.js`**——那是唯一需要改文字的地方
4. **改完先本地开浏览器看**——不要直接推
5. **她可能不熟悉这些**——解释要具体，别只给结论
6. **保留那个房间码**——改了会丢数据

如果她问"为什么这么设计"，告诉她：

> 因为这个网站是一个不懂画画的人，用代码一行一行写出来的。
> 它不完美，但每处都是故意的。

---

## 9. 已知未完成

| 项 | 说明 |
|---|---|
| 展厅照片同步 | 现在存 base64 在 `gallery` 表，大图会慢 |
| 旅途内容 | `content.js` 里是占位文案 |
| 第二张卡 | PCB 还没设计 |
| AI 助手 | 没接（API key 会暴露） |

---

*最后更新：2026-12-09*
