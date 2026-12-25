const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3885, Design Event Manager. A heap cannot edit an entry in the middle, so push a new one and let the old one go stale; a map of current priorities tells real entries from stale ones when they reach the top. Viewers play, pause, step or scrub, switch language, change speed and try random calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["EventManager", "updatePriority", "pollHighest", "pollHighest", "updatePriority", "pollHighest", "pollHighest", "pollHighest"], [[[[5, 7], [2, 7], [9, 4], [4, 6]]], [5, 3], [], [], [9, 8], [], [], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["EventManager", "pollHighest", "updatePriority", "pollHighest", "pollHighest"], [[[[5, 7], [2, 7], [9, 4]]], [], [9, 7], [], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 4), L = new Map(); while (L.size < n) L.set(r(1, 9), r(1, 9)); const o = ["EventManager"], a = [[[...L].map((e) => [...e])]]; for (let q = r(4, 7); q--;) { if (L.size && r(0, 1)) { const k = [...L.keys()][r(0, L.size - 1)], v = r(1, 9); L.set(k, v); o.push("updatePriority"); a.push([k, v]); } else { const b = [...L].sort((x, y) => y[1] - x[1] || x[0] - y[0])[0]; if (b) L.delete(b[0]); o.push("pollHighest"); a.push([]); } } return [o, a];
  },
  code: [
    ["hiện_tại = {mã: ưu tiên},  đống = các cặp (ưu tiên, mã)", "now = {id: priority},  heap = pairs (priority, id)"],
    ["updatePriority(mã, p):", "updatePriority(id, p):"],
    ["    hiện_tại[mã] = p,   đẩy (p, mã) vào đống     (bản cũ thành rác)", "    now[id] = p,   push (p, id)     (the old entry goes stale)"],
    ["pollHighest():", "pollHighest():"],
    ["    lấy đỉnh đống (p, mã) ra", "    take the top (p, id) off the heap"],
    ["    nếu hiện_tại[mã] ≠ p:   là rác, lấy tiếp", "    if now[id] ≠ p:   it is stale, take the next one"],
    ["    xóa mã khỏi hiện_tại,   return mã", "    remove id from now,   return id"],
    ["    đống rỗng:   return −1", "    heap empty:   return −1"],
  ],

  record([ops, args]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const now = new Map(args[0][0].map((e) => [...e])), ord = (a, b) => b[1] - a[1] || a[0] - b[0], H = args[0][0].map((e) => [...e]).sort(ord), answer = [null], log = []; const snap = (x) => ({ H: H.slice(0, 12).map((e) => [e[0], e[1], now.get(e[0]) === e[1]]), N: [...now].slice(0, 9), ...x });
    const S0 = snap({});
    ops.forEach((op, q) => { if (!q) return; if (op === "updatePriority") { const [id, p] = args[q], old = now.get(id); now.set(id, p); H.push([id, p]); H.sort(ord); answer.push(null); if (q < 14) log.push(snap({ q, up: [id, p, old] })); } else { let out = -1; const skip = []; while (H.length) { const e = H[0]; if (now.get(e[0]) === e[1]) { if (q < 14) log.push(snap({ q, top: e, skip: [...skip] })); H.shift(); now.delete(e[0]); out = e[0]; break; } if (q < 14) log.push(snap({ q, junk: e })); skip.push(e); H.shift(); } answer.push(out); if (out < 0 && q < 14) log.push(snap({ q, none: true, skip })); } });
    push(0, ["Hàng đợi có thể đổi ưu tiên", "A queue whose priorities change"], ["<b>pollHighest</b> lấy ra sự kiện ưu tiên cao nhất, hòa thì mã nhỏ hơn. <b>updatePriority</b> đổi ưu tiên của một sự kiện.", "<b>pollHighest</b> removes the event with the highest priority, smaller id on ties. <b>updatePriority</b> changes one event's priority."], { ...S0, H: null, q: 0 });
    push(0, ["Hàng rỗng thì trả về −1", "An empty queue gives −1"], ["Mỗi ô là <b>mã: ưu tiên</b>. Các lệnh sẽ chạy lần lượt ở dưới.", "Each cell is <b>id: priority</b>. The calls below run one by one."], { ...S0, H: null, q: 0 });
    push(1, ["Duyệt cả danh sách mỗi lần lấy?", "Scan the whole list at each poll?"], ["100.000 lệnh trên 100.000 sự kiện: <b>10 tỉ</b> bước.", "100,000 calls on 100,000 events: <b>10 billion</b> steps."], { ...S0, H: null, q: 0 });
    push(1, ["Dùng đống rồi sửa ưu tiên?", "Use a heap and edit it?"], ["Đống chỉ cho nhìn <b>phần tử ở đỉnh</b>. Muốn sửa một phần tử ở giữa phải tìm nó trước, rất chậm.", "A heap only shows <b>its top</b>. Editing something in the middle means finding it first, which is slow."], { ...S0, q: 0 });
    push(2, ["Không sửa, chỉ đẩy thêm", "Do not edit, just push"], ["Bản ghi cũ cứ để đó thành <b>rác</b>. Bảng ưu tiên hiện tại giúp nhận ra rác khi nó <b>lên tới đỉnh</b>.", "Leave the old entry there as <b>junk</b>. The table of current priorities exposes it when it <b>reaches the top</b>."], { ...S0, q: 0, lines: [0] });
    log.forEach((l) => { if (l.up) push(2, [`Đổi ưu tiên của ${l.up[0]} thành ${l.up[1]}`, `Set the priority of ${l.up[0]} to ${l.up[1]}`], l.up[2] === l.up[1] ? ["Ưu tiên không đổi. Đẩy thêm một bản <b>giống hệt</b> cũng không sao.", "The priority is unchanged. Pushing an <b>identical</b> copy does no harm."] : [`Đẩy thêm bản mới. Bản cũ ${l.up[0]}: ${l.up[2]} giờ là <b>rác</b>.`, `Push a new entry. The old ${l.up[0]}: ${l.up[2]} is now <b>junk</b>.`], { ...l, lines: [1, 2] }); else if (l.junk) push(2, [`Đỉnh là ${l.junk[0]}: ${l.junk[1]}, là rác`, `The top is ${l.junk[0]}: ${l.junk[1]}, junk`], [`Bảng ${l.N.some((e) => e[0] === l.junk[0]) ? `ghi ưu tiên của ${l.junk[0]} là khác` : `không còn ${l.junk[0]}`}. <b>Vứt đi</b>, xem cái tiếp theo.`, `The table ${l.N.some((e) => e[0] === l.junk[0]) ? `holds another priority for ${l.junk[0]}` : `no longer has ${l.junk[0]}`}. <b>Throw it away</b> and look at the next.`], { ...l, lines: [4, 5] }); else if (l.top) push(2, [`pollHighest() → ${l.top[0]}`, `pollHighest() → ${l.top[0]}`], [`Đỉnh ${l.top[0]}: ${l.top[1]} khớp với bảng. <b>Lấy ra</b> và xóa khỏi bảng.`, `The top ${l.top[0]}: ${l.top[1]} matches the table. <b>Take it</b> and delete it from the table.`], { ...l, lines: [4, 6] }); else push(2, ["pollHighest() → −1", "pollHighest() → −1"], ["Đống không còn gì: <b>−1</b>.", "Nothing is left in the heap: <b>−1</b>."], { ...l, lines: [7] }); });
    end(["Mọi lệnh đã có câu trả lời.", "Every call is answered."], ["Mỗi bản ghi vào và ra đống <b>đúng một lần</b>: O(log n) mỗi lệnh.", "Each entry enters and leaves the heap <b>once</b>: O(log n) per call."], ["Khó xóa ngay? <b>Đánh dấu là rác</b>, tới lúc gặp mới bỏ.", "Hard to delete now? <b>Let it go stale</b> and drop it when you meet it."], { ...snap({}), q: 99, lines: [] });
    return { answer, steps, ops, args };
  },

  draw(st, g, { ops, args, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const m = (v) => String(v).replace("-", "−"); note("nn", ["bảng ưu tiên hiện tại (mã: ưu tiên)", "current priorities (id: priority)"], { size: 13 });
    chips("n", st.N.length ? st.N.map((e) => `${e[0]}: ${e[1]}`) : [["trống", "empty"]], (v, i) => (!st.N.length ? "-" : (st.up && st.up[0] === st.N[i][0]) || (st.top && st.top[0] === st.N[i][0]) ? "g0!" : "g0"));
    if (st.H) { note("hn", ["đống (đỉnh ở bên trái; nét đứt: rác)", "heap (top on the left; dashed: junk)"], { size: 13 }); let seen = false; chips("h", st.H.length ? st.H.map((e) => `${e[0]}: ${e[1]}`) : [["trống", "empty"]], (v, i) => { const e = st.H[i]; if (!e) return "-"; if (i === 0 && st.junk) return "red!"; if (i === 0 && st.top) return "g2!"; if (st.up && e[0] === st.up[0] && e[1] === st.up[1] && !seen) { seen = true; return "g1!"; } return e[2] ? "g2" : "red~"; }); }
    note("cn", ["các lệnh", "the calls"], { size: 13 }); chips("c", ops.slice(1).map((o, i) => (o === "pollHighest" ? `poll${st.q > i + 1 || ((st.top || st.none) && st.q === i + 1) ? " → " + m(answer[i + 1]) : ""}` : `${args[i + 1][0]} := ${args[i + 1][1]}`)), (v, i) => (i + 1 === st.q ? "g3!" : st.q > i + 1 ? (ops[i + 1] === "pollHighest" ? "g3" : "") : "-"), { size: 13.5, h: 26 });
    g.text("floor", 0, y, "");
  },
};
