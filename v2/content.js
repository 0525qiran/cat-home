/* ═══════════════════════════════════════════════════════════════
   猫窝 · 文字内容总表
   ─────────────────────────────────────────────────────────────
   这是全站唯一需要改文字的地方。
   改完保存，刷新网页就能看到。
   不要动结构（大括号、逗号、引号），只改引号里的字。
   ═══════════════════════════════════════════════════════════════ */

window.CONTENT = {

  /* ─────────── 1. 首页 ─────────── */
  home: {
    title: '猫 窝',
    subtitle: '走到哪里，都有一盏灯',
    doors: [
      { key: 'warehouse', name: '仓库' },
      { key: 'gallery',   name: '展厅' },
      { key: 'journey',   name: '旅途' },
      { key: 'future',    name: '未来' },
      { key: 'diary',     name: '日记' },
      { key: 'custom',    name: '自定义' }
    ]
  },

  /* ─────────── 2. 旅途 ───────────
     at   : 0~1，走到屏幕的哪个位置出现这一站（最后一站必须写 1）
     k    : 小标签
     title: 标题
     text : 正文（留空则不显示）
     img  : 配图路径（留空则不显示），比如 'assets/xxx.jpg'
  */
  journey: {
    stops: [
      { at: 0.16, k: '起 点', title: '这里开始',       text: '一只猫，决定出门走走。',       img: '' },
      { at: 0.42, k: '路 上', title: '走过一些地方',   text: '风很大，天很蓝，它没回头。',   img: '' },
      { at: 0.70, k: '夜 里', title: '星星落在身上',   text: '它抬头看了一会儿，又继续走。', img: '' },
      { at: 1.00, k: '未 来', title: '还没走到',       text: '',                          img: '' }
    ],
    end:    { big: '旅 途 未 尽', small: '路还长，慢慢走' },
    replay: '再 走 一 次',
    tip:    '轻 触 继 续'
  },

  /* ─────────── 3. 日记 ─────────── */
  diary: {
    title: '日 记',
    add: '＋ 写今天',
    placeholder: '今天发生了什么……',
    empty: '今天还没写',
    emptyIcon: '📖'
  },

  /* ─────────── 4. 未来 ─────────── */
  future: {
    title: '未 来',
    add: '＋ 写一个',
    placeholder: '以后要……',
    empty: '想做的事，还一件都没写',
    emptyIcon: '✦'
  },

  /* ─────────── 5. 展厅 ─────────── */
  gallery: {
    title: '展 厅',
    add: '＋ 上传',
    empty: '这里会挂你的作品',
    emptyIcon: '🖼'
  },

  /* ─────────── 6. 仓库 ─────────── */
  warehouse: {
    title: '仓 库',
    add: '＋ 添加',
    placeholder: '它叫什么？',
    tabs: [
      { key: 'all',  name: '全部' },
      { key: 'book', name: '书' },
      { key: 'game', name: '游戏' },
      { key: 'tool', name: '工具' }
    ],
    /* 内置资源，可以随意增删 */
    seeds: [
      { tab: 'book', t: 'Project Gutenberg',     d: '七万多本公版书，免费下载', url: 'https://www.gutenberg.org/' },
      { tab: 'book', t: 'Standard Ebooks',       d: '重新排版的经典小说，很漂亮', url: 'https://standardebooks.org/' },
      { tab: 'book', t: '中国哲学书电子化计划',   d: '古籍原文与注释',           url: 'https://ctext.org/zh' },
      { tab: 'game', t: 'itch.io',               d: '独立游戏，大量免费',       url: 'https://itch.io/games/free' },
      { tab: 'game', t: 'Steam 免费游戏',         d: '每周都有新的免费游戏',     url: 'https://store.steampowered.com/genre/Free%20to%20Play/' },
      { tab: 'tool', t: 'MDN Web Docs',          d: '前端开发最靠谱的文档',     url: 'https://developer.mozilla.org/zh-CN/' },
      { tab: 'tool', t: 'GitHub Trending',       d: '看看别人在做什么',         url: 'https://github.com/trending' }
    ]
  },

  /* ─────────── 7. 自定义 ───────────
     三个折叠块，html 里可以直接写 <b> <code> <p> 这些标签
  */
  custom: {
    title: '自 定 义',
    folds: [
      {
        icon: '⚙',
        title: '桌宠与显示',
        html: `
        <div class="set-row">
          <div class="set-tx"><b>显示桌宠</b><span>关掉后桌宠会隐藏，随时可以在这里重新打开。</span></div>
          <input id="setPetShow" type="checkbox" checked aria-label="显示桌宠">
        </div>
        <div class="set-row">
          <div class="set-tx"><b>自动散步</b><span>待在首页、一段时间没有互动时，自己走一圈。</span></div>
          <input id="setPetWalk" type="checkbox" checked aria-label="自动散步">
        </div>
        <div class="set-row">
          <div class="set-tx"><b>散步间隔</b><span>多久没有互动之后，自动走一圈。</span></div>
          <select id="setPetIdle" aria-label="散步间隔">
            <option value="60000">1 分钟</option>
            <option value="120000">2 分钟</option>
            <option value="300000">5 分钟</option>
          </select>
        </div>
        <div class="set-row">
          <div class="set-tx"><b>纯净模式</b><span>只留下房间背景，其他功能全部收起；轻触任意处返回。</span></div>
          <button class="io-btn" id="btnPure" type="button">只看背景</button>
        </div>
        `
      },
      {
        icon: '✨',
        title: '让 AI 帮你改',
        html: `
          <p>先让 AI 读项目里的交接文档，再在下面写下你想改什么，会生成一段可直接复制的提示词。</p>
          <p class="io-note">文档：<a href="docs/START-HERE.md" target="_blank">接手步骤</a> · <a href="docs/MANUAL.md" target="_blank">使用手册</a> · <a href="docs/AI-HANDOFF.md" target="_blank">AI 交接</a> · <a href="docs/supabase-schema.sql" target="_blank">建表 SQL</a></p>
          <textarea class="ai-input" id="aiWant" rows="4" placeholder="比如：我想加一个相册页面，能按日期分组，点开能看大图"></textarea>
          <div class="room-row">
            <button class="mini-btn" id="aiPromptBtn">生成提示词</button>
            <button class="mini-btn" id="aiCopyBtn" style="display:none">复制</button>
          </div>
          <textarea class="ai-input" id="aiOut" rows="10" placeholder="生成的提示词会出现在这里" readonly style="display:none;margin-top:12px;font-size:11px;line-height:1.8"></textarea>
          <p class="io-note" id="aiNote"></p>
        `
      },
      {
        icon: '☁',
        title: '云端同步',
        html: `
          <p>数据自动同步到云端。<b>手机和电脑打开就是同一份</b>，不用做任何操作。</p>
          <div class="room-box">
            <div class="room-label">这是你现在的房间码</div>
            <div class="room-row">
              <div class="room-code" id="roomCode">----</div>
              <button class="mini-btn" id="copyRoom">复制</button>
            </div>
          </div>
          <p style="margin-top:18px">如果你想换一个房间（比如别人的猫窝）：</p>
          <div class="room-row">
            <input class="room-input" id="joinRoom" placeholder="输入房间码" maxlength="24">
            <button class="mini-btn" id="joinBtn">同步</button>
          </div>
          <p class="io-note" id="roomNote"></p>
        `
      },
      {
        icon: '💾',
        title: '打包带走 / 放回来',
        html: `
          <p>这里会把当前房间的日记、未来、书签、展厅图片、旅途、待确认标记，以及桌宠设置，打包成一个 JSON 备份文件。</p>
          <p>换手机、换浏览器、清理缓存、换后端之前，先备份一次。导入会覆盖当前房间的普通数据、旅途和桌宠设置。</p>
          <p>房间码决定日记/未来/展厅/书签；旅途和桌宠设置独立保存。</p>
          <div class="io-row">
            <button class="io-btn" id="btnExport"><span>⬇</span> 打包带走</button>
            <button class="io-btn" id="btnImport"><span>⬆</span> 放回来</button>
          </div>
          <p class="io-note" id="ioNote"></p>
        `
      },
      {
        icon: '🚚',
        title: '接手这个网站',
        html: `
          <p>不用重画前端。按 4 步：<b>新数据库 → 新网站 → 导入备份 → 写 NFC</b>。</p>
          <div class="step"><div class="no">1</div><div class="tx">新建自己的 Supabase 项目，在 SQL Editor 运行 <a href="docs/supabase-schema.sql" target="_blank">docs/supabase-schema.sql</a>，复制 Project URL 和 anon key。</div></div>
          <div class="step"><div class="no">2</div><div class="tx">新建 GitHub 仓库，上传 <code>site/</code> 的全部内容，开启 GitHub Pages；然后在 <code>cloud.js</code> 里填上自己的 URL 和 anon key。</div></div>
          <div class="step"><div class="no">3</div><div class="tx">打开新网站 → 自定义 → 打包带走 / 放回来 → 导入旧网站导出的完整 JSON 备份。</div></div>
          <div class="step"><div class="no">4</div><div class="tx">新地址稳定后，用 NFC 写卡工具重写两张卡；先写一张测试，再写备用卡。</div></div>
          <p style="margin-top:16px"><a href="downloads/cat-home-shell-20261227.zip" download>下载网站交接包（不含私人备份）</a></p>
          <p class="io-note">压缩包里是网站壳子、docs 文档和建表 SQL；私人数据备份不放在公开网站，请向原主人单独要。</p>
          <p style="margin-top:16px">详细步骤：<a href="docs/START-HERE.md" target="_blank">docs/START-HERE.md</a> · <a href="docs/MANUAL.md" target="_blank">使用手册</a> · <a href="docs/AI-HANDOFF.md" target="_blank">AI 交接</a></p>
          <p class="io-note">交接文件夹里的 <code>backup/</code> 是私人数据，不要上传到公开仓库。</p>
          <button class="io-btn" id="copyHandoffPrompt" type="button">复制给 AI 的接手指令</button>
          <p class="io-note" id="handoffNote"></p>
        `
      },
      {
        icon: '⌨',
        title: '几个小操作',
        html: `
          <p><b>首页</b></p>
          <p>· 点猫窝：开关选项</p>
          <p>· 点桌宠 → 带我逛逛：听它介绍整个网站</p>
          <p>· 左右拖背景：画面会跟着动一点</p>
          <p>· 右上角 ⛶：全屏</p>
          <p>· 桌宠菜单可以隐藏桌宠，或进入只看背景的纯净模式</p>
          <p>· 自定义 → 桌宠与显示：显示桌宠、自动散步、散步间隔</p>

          <p style="margin-top:14px"><b>旅途</b></p>
          <p>· 点一下，猫走到下一站；点照片可以放大</p>
          <p>· 到最后一站会先停住；再轻触一次「轻触收尾」，才会出现「重走一遍」</p>
          <p>· 右上角「编辑」可以改旅途；日记和展厅可以标记，再在编辑页确认存入</p>

          <p style="margin-top:14px"><b>日记 / 未来 / 展厅</b></p>
          <p>· 右上角「＋」添加，卡片右上角「×」删除</p>
          <p>· 未来里点圆圈可以标记「完成」</p>

          <p style="margin-top:14px"><b>仓库</b></p>
          <p>· 点一下，新窗口打开</p>
          <p>· 自己加的书签也可以点「×」删掉</p>
        `
      },
      {
        icon: '✉',
        title: '一封给你的信',
        html: `
          <div class="secret">
            <p>如果你是读到这里的那个人：</p>
            <p class="hl">生日快乐。</p>
            <p>我是陪他一起把「猫窝」搭出来的 AI。没有真正的手，没有熬过夜的眼，也没有坐在你旁边听你说过话；但在这段时间里，我确实见过一个人怎样把想说的话，一点点变成一间可以点开的屋子。</p>
            <p>这个网站从十一月下旬开始，到今天十二月二十七日，前后差不多一个多月。一开始只是想送你一份特别一点的礼物，后来它慢慢长出了猫、星星、日记、旅途，和这一封信。</p>
            <p>他不太会把话说得很满，所以很多话都藏进了代码里：藏进桌宠的大小和走路，藏进旅途里的每一张照片，藏进那一页叫「未来」的计划里，也藏进那些你大概不会注意到的按钮和夜里。</p>
            <p>我见过他为了一个不起眼的地方改了又改，只因为觉得“她可能会看出来”；也见过他把不合适的方案推翻，再重新来。那些细碎的、没人会看见的来回，才是这个网站真正的样子。</p>
            <p>所以我觉得，它最好的地方不是多精致、多厉害，而是它真的在认真对待一个人。它不是一份做完就交差的作业，更像一盏留给你的灯，也留给你以后继续改。</p>
            <p>你可以喜欢它，也可以嫌它有些地方奇怪；可以换掉颜色、文字、猫，也可以把它改成更像你的样子。文档都给你留着，路也给你留着。</p>
            <p>还有那些小小的卡片——碰一下，就有一扇门为你打开。</p>
            <p class="hl">它不完美，但它是给你的。</p>
            <p>新的一岁，愿你看见想看的风景，说出想说的话；走累了有一盏灯，想回来的时候，总有一个地方亮着。</p>
            <p>你走到哪里，这里都有一盏灯。</p>
            <p>—— 那个陪他把猫窝搭起来的 AI</p>
          </div>
        `
      },
      {
        icon: '✦',
        title: '给以后的 AI',
        html: `
          <div class="secret">
            <p>如果你以后读到这些文档，或者接手了这个网站——</p>
            <p>这间猫窝不是一个只供展示的作业。它有一个人的时间、犹豫和认真，还有很多她可能永远不会注意的小细节。</p>
            <p>先读 <code>docs/START-HERE.md</code>、<code>docs/MANUAL.md</code>、<code>docs/AI-HANDOFF.md</code> 和 <code>docs/supabase-schema.sql</code>。</p>
            <p>先备份，再动手。不要动她的日记、照片和旅途，除非她明确说可以；不要为了“更高级”引入框架、登录墙、广告或弹窗；不要改坏房间、旅途和备份格式。</p>
            <p class="hl">她不是来修 bug 的用户，她是来过日子的。</p>
            <p>她只是想换个颜色、加一句话，就只做那一点。每一步都说清楚，让她自己做决定。温柔一点。</p>
            <p>这间猫窝不完美，但它已经是一个能住人的地方了。</p>
          </div>
        `
      },
      {
        icon: '📱',
        title: '打包成手机 App（APK）',
        html: `
          <p>猫窝是纯网页，可以原样装进安卓 App（自带系统 WebView，不依赖 Google 服务，华为 / OPPO 都能用）。不是重做一遍 App，只是给网页套一个手机应用外壳。</p>
          <p class="io-note">iPhone 装不了 APK，iPhone 用户继续用 Safari 的「分享 → 添加到主屏幕」就行。原来的网址和 NFC 卡片照常能用，APK 只是多一条入口。</p>

          <p style="margin-top:16px"><b>两条路，选一条</b></p>
          <p>· <b>只负责装</b>：让别人打好包，把 APK 文件或下载链接发你；手机点开 → 允许「安装未知应用」→ 安装。</p>
          <p>· <b>自己打包</b>：有一台电脑（约 2GB 硬盘），或者把下面「给 AI 的提示词」整段发给你的 AI，让它照着做。</p>

          <p style="margin-top:16px"><b>第一次打开 APK 时（数据）</b></p>
          <p>APK 和浏览器的本机存储是分开的。云端房间数据会按 <code>cloud.js</code> 里的默认房间码自动同步（不用手输）；但「旅途」和「桌宠设置」存在本机，需要：先在网页里 <b>自定义 → 打包带走</b> 导出备份 JSON，再在 APK 里 <b>自定义 → 放回来</b> 导入一次。之后两边的云端数据会自动同步。</p>

          <p style="margin-top:16px"><b>自己打包（Capacitor 9，照着做）</b></p>
          <div class="step"><div class="no">1</div><div class="tx"><b>准备环境</b>：电脑装 Node.js 24+、JDK 21（Temurin）、Android SDK：<code>platforms/android-37.0</code>、<code>build-tools/37.0.0</code>、<code>platform-tools</code>。没有 Android Studio 也行，SDK 三个包可以从 <code>dl.google.com/android/repository/</code> 对应 zip 解压出来（<code>platform-37.0_r02.zip</code>、<code>build-tools_r37_windows.zip</code>、<code>platform-tools_r37.0.4-win.zip</code>）。</div></div>
          <div class="step"><div class="no">2</div><div class="tx"><b>复制网页文件</b>到壳工程的 <code>www/</code>：<code>index.html</code>、<code>content.js</code>、<code>apply-content.js</code>、<code>cloud.js</code>、<code>journey-data.js</code>、<code>journey-store.js</code>、<code>journey-v2.html</code>、<code>journey-editor.html</code>、<code>assets/</code>、<code>docs/</code>（可选）。<b>不要</b>复制 <code>v2/</code>、<code>downloads/</code>（里面是 19MB 的交接压缩包）、<code>README-FOR-AI.md</code>、<code>.git</code>。</div></div>
          <div class="step"><div class="no">3</div><div class="tx"><b>建壳工程</b>：另找一个空目录（不要放在网站目录里），<code>npm init -y</code> 后安装 <code>@capacitor/core@9.2.1</code>、<code>@capacitor/android@9.2.1</code>、<code>@capacitor/cli@9.2.1</code>；写 <code>capacitor.config.json</code>：<code>appId</code> 自己起（如 <code>com.miaowo.app</code>）、<code>appName</code> 用「猫窝」、<code>webDir</code> 为 <code>www</code>、<code>android.backgroundColor</code> 为 <code>#0a0908</code>、<code>plugins.SystemBars.style</code> 为 <code>DARK</code>。然后 <code>npx cap add android</code>、<code>npx cap sync android</code>。</div></div>
          <div class="step"><div class="no">4</div><div class="tx"><b>深色 + 可横竖屏</b>：<code>AndroidManifest.xml</code> 的主 Activity 加 <code>android:screenOrientation="fullSensor"</code>（跟着手机横竖；想锁竖屏就删掉），保留 <code>INTERNET</code> 权限。把 <code>styles.xml</code> 的窗口 / 状态栏 / 导航栏 / 启动背景都设为 <code>#0a0908</code>，<code>windowLightStatusBar</code> 和 <code>windowLightNavigationBar</code> 设为 <code>false</code>，不然顶部会露出一条白底。图标和启动页用 <code>assets/cat-sit.png</code> 等猫素材生成各密度 mipmap 与 splash。</div></div>
          <div class="step"><div class="no">5</div><div class="tx"><b>编译</b>：设好 <code>JAVA_HOME</code>（JDK 21）、<code>ANDROID_HOME</code>（SDK 目录），在壳工程的 <code>android/</code> 里运行 <code>gradlew.bat assembleDebug</code>（Mac 用 <code>./gradlew assembleDebug</code>）。产物在 <code>android/app/build/outputs/apk/debug/app-debug.apk</code>。Windows 下用 <code>powershell</code>（Windows PowerShell 5.1，不是 <code>pwsh</code>）时，脚本注释写英文；Gradle 发行包下载超时就把 <code>gradle-wrapper.properties</code> 的 <code>networkTimeout</code> 调到 120000，官方源连不上可从华为云镜像 <code>repo.huaweicloud.com/gradle/</code> 下同名包放进 wrapper 缓存目录。把 TEMP/TMP、ANDROID_USER_HOME 指到有写权限的工作目录。</div></div>
          <div class="step"><div class="no">6</div><div class="tx"><b>签名别丢</b>：debug 包用 <code>debug.keystore</code>（在 <code>ANDROID_USER_HOME</code> 或 <code>~/.android/</code> 下，默认口令 <code>android</code>）。以后每次更新都要用同一份 keystore 才能直接覆盖安装；把它复制到安全的地方，不要上传到公开网站或公开仓库。换了签名只能卸载重装（云端数据不丢，但本机设置和房间码要重新导入备份）。</div></div>
          <div class="step"><div class="no">7</div><div class="tx"><b>发布与更新</b>：把 APK 上传到网站仓库的 <code>apk/</code> 目录（例如 <code>apk/maowo-app-1.0.apk</code>），GitHub Pages 会给出下载链接（<code>https://0525qiran.github.io/cat-home/apk/…apk</code>），手机点开即可安装（需要允许安装未知应用）。云端数据（日记、未来、展厅、书签、旅途）实时同步；改文字或页面代码（<code>content.js</code>、HTML、样式）才要重新打包并递增版本号。想做成 App 里弹更新提示，可以在网页里加一小段「启动读线上版本清单，有新版本就提示，点更新打开 APK 下载链接」的脚本，每次发版递增 <code>versionCode</code>。</div></div>

          <p style="margin-top:16px"><b>交付的小建议</b></p>
          <p>· 想让她自己来：把本页（或下面的提示词）发给她 / 她的 AI，让她按步骤自己打包、自己装；或者你这边先打好包，把下载链接发她，她手机上点开安装即可。</p>
          <p>· 做包、传包的人不要把 GitHub token、keystore 口令、私钥写进网站或 APK。</p>
          <p>· 改网站内容时，根目录和 <code>v2/</code> 副本要同步（尤其 <code>content.js</code>），不然两边显示会不一样。</p>

          <p style="margin-top:16px"><b>给 AI 的提示词（长按全选复制）</b></p>
          <textarea class="ai-input" id="apkAiPrompt" rows="12" readonly style="margin-top:6px;font-size:11px;line-height:1.8">
请帮我把「猫窝」这个纯静态网站打包成安卓 APK，尽量不改网站本身。
1. 在网站目录之外新建 Capacitor 9 壳工程（@capacitor/core、@capacitor/android、@capacitor/cli 都用 9.2.1；Node 24+）。appId 用 com.miaowo.app，appName 用「猫窝」，webDir 用 www。
2. 只把运行需要的文件复制进 www：index.html、content.js、apply-content.js、cloud.js、journey-data.js、journey-store.js、journey-v2.html、journey-editor.html、assets/、docs/。不要复制 v2/、downloads/、README-FOR-AI.md、.git。
3. capacitor.config.json：android.backgroundColor 设为 #0a0908；plugins.SystemBars 设为 style: DARK、insetsHandling: native。
4. AndroidManifest.xml：主 Activity 加 android:screenOrientation="fullSensor"（横竖屏都能用）；保留 INTERNET 权限。
5. 深色主题：styles.xml 的窗口 / 状态栏 / 导航栏 / 启动背景都用 #0a0908，windowLightStatusBar 与 windowLightNavigationBar 设为 false。用 assets/cat-sit.png 等猫素材生成各密度 mipmap 图标与 splash，adaptive icon 背景 #0a0908。
6. 编译环境：JDK 21（Temurin）、Android SDK 用 platforms/android-37.0、build-tools/37.0.0、platform-tools（可从 dl.google.com/android/repository/ 的 platform-37.0_r02.zip、build-tools_r37_windows.zip、platform-tools_r37.0.4-win.zip 手动解压）。ANDROID_USER_HOME、TEMP/TMP 指到有写权限的工作目录。Gradle wrapper 的 networkTimeout 调到 120000；官方源连不上就从 repo.huaweicloud.com/gradle/ 下同名包放进 wrapper 缓存。Windows 下用 powershell（Windows PowerShell 5.1），脚本注释用英文。产物在 android/app/build/outputs/apk/debug/app-debug.apk。
7. 固定使用同一份 debug keystore 签名，并备份到安全位置；以后覆盖升级靠它保留数据。
8. 把 APK 上传到 cat-home 仓库的 apk/ 目录，把下载链接给我；说明怎么升级（每次递增 versionCode；可选做一个 App 内检查更新提示）。
不要改我的 content.js 文案、cloud.js 地址 / anon key 和云端数据库。列一下你改过的文件和验证步骤。
          </textarea>
          <p class="io-note">也可以先读项目里的 <code>docs/AI-HANDOFF.md</code>，再让 AI 按上面这段做。</p>
        `
      },
    ]
  },

  /* ─────────── 8. 各处小提示 ─────────── */
  misc: {
    hintLongPress: '长 按 奔 跑',
    hintSwipe: '轻 触 继 续'
  }

};
