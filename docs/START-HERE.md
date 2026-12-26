# 接手猫窝 · 从这里开始

> 你是新主人。你不需要重新画网站，也不用重新写前端。  
> 按下面顺序做：**新数据库 → 新网站 → 导入备份 → 重写 NFC**。  
> 如果要让 AI 帮你操作，先把本文件、`MANUAL.md`、`AI-HANDOFF.md`、`supabase-schema.sql` 一起给它。

---

## 0. 先准备

你需要：

- 一个 GitHub 账号
- 一个 Supabase 账号
- 解压后的交接包
- 两张 NFC 卡和 NFC 写卡工具

交接包里：

- `site/`：网站前端壳子
- `docs/`：本文件、使用手册、AI 交接文档、建表 SQL
- `backup/`：旧网站的完整数据备份

**注意：`backup/` 里有私人内容，绝对不要上传到公开的 GitHub 仓库。**

---

## 1. 建新的数据库

1. 打开 supabase.com，新建一个项目。
2. 进入 **SQL Editor**。
3. 打开 `docs/supabase-schema.sql`，把全部内容粘贴进去并运行。
4. 成功后项目里应该有四张表：
   - `diary`
   - `future`
   - `gallery`
   - `books`
5. 在 Settings / API 里复制：
   - **Project URL**
   - **anon public key**

不要用 `service_role` key。网站的公开前端只能使用 anon key。

---

## 2. 建新的网站

1. 在 GitHub 新建一个仓库，比如 `cat-home`。
2. 把 `site/` 里面的**全部内容**上传到仓库根目录。
3. 确认仓库根目录能看到：
   - `index.html`
   - `cat-home.html`
   - `content.js`
   - `cloud.js`
   - `apply-content.js`
   - `journey-v2.html`
   - `journey-data.js`
   - `journey-store.js`
   - `journey-editor.html`
   - `assets/`
   - `docs/`
4. 仓库 **Settings → Pages → Source** 选 `main` / `/root`，保存。
5. 等待一两分钟，打开新地址，通常是：

```text
https://你的GitHub用户名.github.io/cat-home/
```

---

## 3. 让网站连接你的新数据库

用文本编辑器打开 `site/cloud.js`，找到：

```js
const URL = '...';
const KEY = '...';
const DEFAULT_ROOM = 'cathome-qiran-2026';
```

改成：

- `URL` = 你的新 Supabase Project URL
- `KEY` = 你的新 Supabase anon public key
- `DEFAULT_ROOM` = 可以保持原值，也可以改成你喜欢的房间码

改完重新上传到 GitHub，等 Pages 更新，刷新新网站。

---

## 4. 导入旧数据

打开新网站：

**自定义 → 打包带走 / 放回来 → 放回来**

选择 `backup/` 里的 JSON 备份。

会弹出确认：导入会覆盖当前房间的数据；确认后等待恢复和页面刷新。

然后检查：

- 日记有内容
- 未来有内容
- 展厅图片能显示
- 旅途站数正确，能点「编辑」
- 桌宠设置是否有恢复

> 如果交接包里的备份是早先导出的，桌宠的本地设置可能是默认值；不影响云端内容。原主人用自己浏览器重新导出的备份会更完整。

---

## 5. 马上再备份一次

导入成功、检查完后，立刻再点一次：

**自定义 → 打包带走 / 放回来 → 打包带走**

把新的 JSON 保存到你的电脑或云盘。

以后每次大改前都先备份。

---

## 6. 重写两张 NFC 卡

1. 新网站地址确定后，打开 NFC 写卡工具。
2. 把新网址写成 NDEF URL。
3. 两张卡写同一个地址。
4. **先写一张，用手机实际碰一下确认能打开，再写第二张备用。**
5. 网站地址变了，两张都重写。

NFC 卡只存网址，不存数据、不存照片。

---

## 7. 以后让 AI 帮你改

把交接包里的文档和网站文件交给 AI，先让它读：

- `docs/START-HERE.md`（本文件）
- `docs/MANUAL.md`
- `docs/AI-HANDOFF.md`
- `docs/supabase-schema.sql`

可以直接说：

> 请先读 `docs/START-HERE.md`、`docs/MANUAL.md`、`docs/AI-HANDOFF.md` 和 `docs/supabase-schema.sql`。  
> 这是纯 HTML/CSS/JS + Supabase 的静态网站，没有构建工具。  
> 我要改的是：<写出你的想法>。  
> 请先说明你准备改哪些文件、为什么；不要动无关功能；不要引入框架；不要暴露密钥或我的数据；改完给我本地验证清单。

---

## 8. 验收清单

- [ ] 新网站地址能打开
- [ ] 4 张表都有数据
- [ ] 日记、未来、书签正常
- [ ] 展厅照片能显示
- [ ] 旅途站数正确，编辑能保存
- [ ] 桌宠菜单、隐藏、纯净模式正常
- [ ] 自定义设置能打开
- [ ] 能再导出一次备份
- [ ] 两张 NFC 卡都测试过
- [ ] 旧网站和旧数据库先保留，确认后再决定是否关闭

---

## 9. 房间码提醒

- 房间码只切换 **日记、未来、展厅、书签**
- **旅途和桌宠设置不会跟着房间切换**
- 换房间前先备份
- 房间码不是密码，不是安全锁

详细利弊见 `MANUAL.md` 第 6 节。

---

## 10. 遇到问题

先看 `MANUAL.md` 的“出问题时怎么找回”。

如果是 AI 要改代码，让它先读 `AI-HANDOFF.md`；里面写了文件结构、数据格式、不能碰的东西和测试方法。
