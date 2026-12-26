/* 猫窝 · 旅途云存储（不新增数据库表）
 * 用 diary 表里一个独立房间保存旅途 JSON：阶段、配图、待确认标记。
 * 普通日记房间看不到这条记录。
 */
(function () {
  'use strict';

  var ROOM = 'cathome-journey-store-2026';
  var PREFIX = 'JOURNEY_STORE_V1::';
  var row = null;
  var data = null;

  function fallback() {
    var stops = [];
    if (Array.isArray(window.JOURNEY_STOPS)) {
      stops = window.JOURNEY_STOPS.map(function (s) {
        return { k: s.k || '', title: s.title || '', text: s.text || '', img: s.img || '' };
      });
    }
    return { stops: stops, marks: [] };
  }

  function normalize(d) {
    d = d && typeof d === 'object' ? d : {};
    if (!Array.isArray(d.stops)) d.stops = [];
    if (!Array.isArray(d.marks)) d.marks = [];
    return d;
  }

  async function load(force) {
    if (!force && data) return data;
    if (!window.CLOUD || typeof CLOUD.list !== 'function') return null;
    try {
      var rows = await CLOUD.list('diary', ROOM);
      var found = (rows || []).filter(function (r) {
        return typeof r.text === 'string' && r.text.indexOf(PREFIX) === 0;
      })[0] || null;
      row = found;
      if (found) {
        try { data = normalize(JSON.parse(found.text.slice(PREFIX.length))); }
        catch (e) { data = null; }
      } else {
        data = null;
      }
    } catch (e) {
      return null;
    }
    return data;
  }

  async function ensure() {
    var d = await load();
    if (!d) {
      d = fallback();
      data = d;
    }
    return data;
  }

  async function save(next) {
    if (!window.CLOUD) throw new Error('CLOUD 还没加载');
    data = normalize(next || data || fallback());
    data.updatedAt = Date.now();
    var text = PREFIX + JSON.stringify(data);
    if (row && row.id) {
      await CLOUD.patch('diary', row.id, { text: text });
    } else {
      row = await CLOUD.add('diary', { text: text, createdAt: Date.now() }, ROOM);
    }
    return data;
  }

  function marked(source, id) {
    return !!(data && (data.marks || []).some(function (m) {
      return m.source === source && String(m.id) === String(id);
    }));
  }

  async function toggleMark(source, id) {
    var d = await ensure();
    var i = d.marks.findIndex(function (m) {
      return m.source === source && String(m.id) === String(id);
    });
    if (i >= 0) d.marks.splice(i, 1);
    else d.marks.push({ source: source, id: id, at: Date.now() });
    await save(d);
    return i < 0;
  }

  async function toggleAndReload(source, id) {
    await load(true);
    var d = await ensure();
    return toggleMark(source, id);
  }

  window.JOURNEY_STORE = {
    ROOM: ROOM,
    fallback: fallback,
    load: load,
    ensure: ensure,
    save: save,
    marked: marked,
    toggleMark: toggleMark,
    toggleAndReload: toggleAndReload,
    raw: function () { return data; }
  };
})();
