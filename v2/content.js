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
          <p>想加个新功能？用大白话描述，这里会生成一段<b>可以直接粘给 AI</b> 的提示词。</p>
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
        icon: '📦',
        title: '把它变成你自己的',
        html: `
          <p>现在这个页面挂在我的账号下。如果你想让它永远属于你，可以搬到自己的 GitHub。</p>

          <div class="step"><div class="no">1</div><div class="tx">在首页点「<b>打包带走</b>」，下载一个 JSON 备份文件，里面是你的日记、照片、书签、旅途和桌宠设置。</div></div>
          <div class="step"><div class="no">2</div><div class="tx">去 <b>github.com</b> 注册一个账号（如果还没有）。</div></div>
          <div class="step"><div class="no">3</div><div class="tx">新建仓库，名字随便，比如 <code>cat-home</code>。</div></div>
          <div class="step"><div class="no">4</div><div class="tx">把网站文件传上去（网页上可以直接拖拽）。</div></div>
          <div class="step"><div class="no">5</div><div class="tx">Settings → Pages → Source 选 <code>main</code> / <code>/root</code>，保存。</div></div>
          <div class="step"><div class="no">6</div><div class="tx">等 1 分钟，你的地址是：<code>https://你的名字.github.io/cat-home/</code></div></div>
          <div class="step"><div class="no">7</div><div class="tx">打开新地址，点「<b>导入</b>」，把刚才的 zip 放进去。数据就搬过来了。</div></div>
        `
      },
      {
        icon: '⌨',
        title: '几个小操作',
        html: `
          <p><b>首页</b></p>
          <p>· 点猫窝：开关选项</p>
          <p>· 左右拖背景：画面会跟着动一点</p>
          <p>· 右上角 ⛶：全屏</p>

          <p style="margin-top:14px"><b>旅途</b></p>
          <p>· 点一下，猫走到下一站</p>
          <p>· 走到最后，点「再走一次」</p>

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
            <p>如果你读到了这里——</p>
            <p>这个网站是用代码一行一行写出来的，没有用现成的模板。房间是 AI 画的，猫是别人送的素材，字是我打的。</p>
            <p>它不完美。按钮可能挤，动画可能卡，有些地方还空着。</p>
            <p>但它是给你的。</p>
            <p class="hl">你可以随便改它。</p>
            <p>如果你用 AI 来改，代码里藏了一段给 AI 的话；它读到了，会对你温柔一点。</p>
            <p>你走到哪里，这里都有一盏灯。</p>
          </div>
        `
      }
    ]
  },

  /* ─────────── 8. 各处小提示 ─────────── */
  misc: {
    hintLongPress: '长 按 奔 跑',
    hintSwipe: '轻 触 继 续'
  }

};
