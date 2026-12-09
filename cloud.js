/* ═══════════════════════════════════════════════════════════════
   猫窝 · 云端同步（Supabase）
   ─────────────────────────────────────────────────────────────
   这两个是「可公开」的 key（配合 RLS 策略），放前端没问题。
   ═══════════════════════════════════════════════════════════════ */

window.CLOUD = (function () {
  'use strict';

  const URL = 'https://efhmtvxyszqogtjhzbnm.supabase.co';
  const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVmaG10dnh5c3pxb2d0amh6Ym5tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4MjMyMjksImV4cCI6MjExMjM5OTIyOX0.K6l1k2CmSCXfyJ6SWhTtvxYX8wc8r9S02Cxj7MyBuAo';

  const ROOM_KEY = 'cat-home-room';

  // ⚠ 固定房间码：所有设备默认用这个，自动同步，不用手输
  // 想换的话改这里（字母+数字，8~24 位）
  const DEFAULT_ROOM = 'cathome-qiran-2026';

  function headers(extra) {
    return Object.assign({
      'apikey': KEY,
      'Authorization': 'Bearer ' + KEY,
      'Content-Type': 'application/json'
    }, extra || {});
  }

  function getRoom() {
    try { return localStorage.getItem(ROOM_KEY) || DEFAULT_ROOM; } catch (e) { return DEFAULT_ROOM; }
  }
  function setRoom(r) {
    try { localStorage.setItem(ROOM_KEY, r); } catch (e) {}
  }
  function makeRoom() {
    // 8 位随机码，够用
    const s = 'abcdefghijkmnpqrstuvwxyz23456789';
    let out = '';
    for (let i = 0; i < 8; i++) out += s[Math.floor(Math.random() * s.length)];
    return out;
  }


  /* 前端 camelCase ↔ 数据库 snake_case */
  function toDb(obj) {
    const o = Object.assign({}, obj);
    if ('createdAt' in o) { o.created_at = o.createdAt; delete o.createdAt; }
    return o;
  }
  function fromDb(row) {
    if (!row) return row;
    const o = Object.assign({}, row);
    if ('created_at' in o) { o.createdAt = o.created_at; delete o.created_at; }
    return o;
  }

  async function req(method, path, body, extra) {
    const opt = { method, headers: headers(extra) };
    if (body !== undefined) opt.body = JSON.stringify(body);
    const r = await fetch(URL + '/rest/v1/' + path, opt);
    if (r.status === 204) return null;
    const txt = await r.text();
    if (!r.ok) throw new Error('Cloud ' + r.status + ': ' + txt.slice(0, 200));
    return txt ? JSON.parse(txt) : null;
  }

  return {
    url: URL,
    key: KEY,
    defaultRoom: DEFAULT_ROOM,
    getRoom, setRoom, makeRoom,

    /* 读一张表的全部数据 */
    async list(table, room) {
      const rows = await req('GET', table + '?select=*&room=eq.' + encodeURIComponent(room || getRoom()));
      return (rows || []).map(fromDb);
    },

    /* 新增一条 */
    async add(table, obj, room) {
      const body = toDb(Object.assign({}, obj, { room: room || getRoom() }));
      delete body.id;
      const rows = await req('POST', table, body, { 'Prefer': 'return=representation' });
      return (Array.isArray(rows) && rows.length) ? fromDb(rows[0]) : rows;
    },

    /* 删除一条 */
    async del(table, id) {
      return await req('DELETE', table + '?id=eq.' + encodeURIComponent(id));
    },

    /* 更新一条（目前只用于未来卡的 done） */
    async patch(table, id, patchObj) {
      return await req('PATCH', table + '?id=eq.' + encodeURIComponent(id), patchObj, { 'Prefer': 'return=representation' });
    },

    /* 清空一个房间 */
    async clearRoom(table, room) {
      return await req('DELETE', table + '?room=eq.' + encodeURIComponent(room || getRoom()));
    },

    /* 健康检查 */
    async ping() {
      const r = await fetch(URL + '/rest/v1/diary?select=id&limit=1', { headers: headers() });
      return r.ok;
    }
  };
})();
