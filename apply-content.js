/* ═══════════════════════════════════════════════════════════════
   把 content.js 里的文字填进页面
   这个文件不用改。
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const C = window.CONTENT;
  if (!C) { console.warn('[content] content.js 未加载'); return; }

  function waitDom(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  waitDom(function () {

    /* ---------- 首页 ---------- */
    if (C.home) {
      const doors = document.getElementById('doors');
      if (doors && Array.isArray(C.home.doors)) {
        doors.innerHTML = C.home.doors.map(function (d) {
          return '<div class="door" data-go="' + d.key + '">'
               +   '<div class="n">' + d.name + '</div>'
               +   '<div class="ar">›</div>'
               + '</div>';
        }).join('');
      }
      const h1 = document.querySelector('#home .brand h1');
      const p  = document.querySelector('#home .brand p');
      if (h1 && C.home.title) h1.textContent = C.home.title;
      if (p  && C.home.subtitle) p.textContent = C.home.subtitle;
    }

    /* ---------- 各页面标题 / 按钮 / 空态 ---------- */
    const MAP = [
      { id: 'diary',     c: C.diary },
      { id: 'future',    c: C.future },
      { id: 'gallery',   c: C.gallery },
      { id: 'warehouse', c: C.warehouse },
      { id: 'custom',    c: C.custom }
    ];
    MAP.forEach(function (m) {
      if (!m.c) return;
      const sec = document.getElementById(m.id);
      if (!sec) return;
      const t = sec.querySelector('.page-title');
      if (t && m.c.title) t.textContent = m.c.title;
      const add = sec.querySelector('.add-btn');
      if (add && m.c.add) add.textContent = m.c.add;
    });

    /* ---------- 自定义：三个折叠块 ---------- */
    if (C.custom && Array.isArray(C.custom.folds)) {
      const faith = document.querySelector('#custom .faith');
      if (faith) {
        faith.innerHTML = C.custom.folds.map(function (f) {
          return '<div class="fold">'
               +   '<div class="fold-hd">'
               +     '<div class="ico">' + (f.icon || '·') + '</div>'
               +     '<div class="tt">' + f.title + '</div>'
               +     '<div class="ar">›</div>'
               +   '</div>'
               +   '<div class="fold-bd"><div class="inner">' + (f.html || '') + '</div></div>'
               + '</div>';
        }).join('');
        // 绑定折叠
        faith.querySelectorAll('.fold-hd').forEach(function (hd) {
          hd.addEventListener('click', function () {
            const fold = hd.parentElement;
            const wasOpen = fold.classList.contains('open');
            faith.querySelectorAll('.fold').forEach(function (f) { f.classList.remove('open'); });
            if (!wasOpen) fold.classList.add('open');
          });
        });
      }
    }

    /* ---------- 空态文字 ---------- */
    const empties = [
      { sel: '#diaryList .empty',     c: C.diary },
      { sel: '#futureList .empty',    c: C.future },
      { sel: '#galleryList .empty',   c: C.gallery }
    ];
    // 空态是动态渲染的，这里只在已存在时改一次
    empties.forEach(function (e) {
      const el = document.querySelector(e.sel);
      if (el && e.c && e.c.empty) {
        const big = el.querySelector('.big');
        el.innerHTML = (big ? '<div class="big">' + (e.c.emptyIcon || '·') + '</div>' : '') + e.c.empty;
      }
    });

    console.log('[content] 文字已从 content.js 填入');
  });
})();
