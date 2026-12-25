const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3853, Merge Close Characters. Strings are short, so replay the process honestly. Scanning i from the left and j outward finds the pair the rules ask for, and after each merge distances shrink, so scan again. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cabbdac", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abca", 3] },
    ex1: { name: ["Không có cặp nào gần", "No close pair"], input: ["abab", 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 10); return [arr(n, () => "abcd"[r(0, 3)]).join(""), r(1, Math.min(n, 4))];
  },
  code: [
    ["lặp lại:", "repeat:"],
    ["    với i từ trái sang phải:", "    for i from left to right:"],
    ["        với j = i + 1 → i + k:", "        for j = i + 1 → i + k:"],
    ["            nếu s[i] = s[j]:   xóa s[j],  quét lại từ đầu", "            if s[i] = s[j]:   delete s[j],  scan again from the start"],
    ["    không tìm thấy cặp nào:   return s", "    no pair found:   return s"],
  ],

  record([S, k]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let s = [...S].map((c, i) => [c, i]); const log = []; while (true) { let hit = null; for (let i = 0; i < s.length && !hit; i++) for (let j = i + 1; j <= i + k && j < s.length; j++) if (s[i][0] === s[j][0]) { hit = [i, j]; break; } if (!hit) break; const was = s, far = s[hit[1]][1] - s[hit[0]][1] > k; s = s.filter((_, q) => q !== hit[1]); log.push({ was, i: hit[0], j: hit[1], s, far }); }
    const answer = s.map((c) => c[0]).join(""), t = (q) => q.map((c) => c[0]).join(""), s0 = [...S].map((c, i) => [c, i]), late = log.find((l) => l.far);
    let fp = null; for (let i = 0; i < s.length && !fp; i++) for (let j = i + 1; j < s.length; j++) if (s[i][0] === s[j][0]) { fp = [i, j]; break; }
    push(0, [`Hai chữ giống nhau, cách nhau tối đa ${k}`, `Equal letters at most ${k} apart`], ["Cặp như vậy gọi là gần. Chữ bên phải <b>nhập vào</b> chữ bên trái, tức là biến mất.", "Such a pair is close. The right letter <b>merges into</b> the left one, that is, it vanishes."], { s: s0 });
    push(0, ["Lặp tới khi hết cặp gần", "Repeat until no close pair is left"], [`Luôn chọn cặp có <b>trái nhỏ nhất, rồi phải nhỏ nhất</b>. Kết quả: <b>${answer}</b>.`, `Always take the pair with <b>the smallest left, then right, index</b>. Result: <b>${answer}</b>.`], { s: s0 });
    push(1, ["Tìm hết các cặp rồi xóa một lượt?", "Find all pairs, delete at once?"], late ? [`Sai. Sau khi xóa, các chữ phía sau <b>dịch sang trái</b>. Hai chữ ${late.was[late.i][0]} vốn cách nhau ${late.was[late.j][1] - late.was[late.i][1]} sẽ thành gần.`, `Wrong. After a deletion the rest <b>shift left</b>. The two ${late.was[late.i][0]}s that were ${late.was[late.j][1] - late.was[late.i][1]} apart become close.`] : ["Sai. Sau khi xóa, các chữ phía sau <b>dịch sang trái</b>, cặp đang xa có thể thành gần.", "Wrong. After a deletion the rest <b>shift left</b>, so a far pair may become close."], { s: s0 });
    push(1, ["Cần cấu trúc dữ liệu thông minh?", "Need a clever data structure?"], ["Chuỗi chỉ dài tối đa <b>100</b>. Mô phỏng đúng từng bước là đủ nhanh.", "The string has at most <b>100</b> letters. Honest simulation is fast enough."], { s: s0 });
    push(2, ["Thứ tự quét chính là luật chọn", "The scan order is the rule"], ["i đi từ trái, j đi từ gần ra xa: cặp gặp <b>đầu tiên</b> đúng là cặp đề yêu cầu.", "i goes from the left, j from near to far: the <b>first</b> pair met is the one required."], { s: s0, lines: [0, 1, 2] });
    log.slice(0, 8).forEach((l) => push(2, [`Hai chữ ${l.was[l.i][0]} ở ${l.i} và ${l.j}`, `Two ${l.was[l.i][0]}s at ${l.i} and ${l.j}`], [`Cách nhau ${l.j - l.i} ≤ ${k}${l.far ? ", nhờ các lần xóa trước" : ""}. Xóa chữ ở ${l.j}, còn <b>${t(l.s)}</b>.`, `They are ${l.j - l.i} ≤ ${k} apart${l.far ? ", thanks to earlier deletions" : ""}. Delete place ${l.j}, leaving <b>${t(l.s)}</b>.`], { s: l.was, i: l.i, j: l.j, nx: l.s, lines: [3] }));
    push(2, ["Quét hết mà không thấy cặp nào", "A full scan finds nothing"], fp ? [`Hai chữ ${s[fp[0]][0]} cách nhau ${fp[1] - fp[0]} > ${k}, <b>không gần</b>. Dừng.`, `The two ${s[fp[0]][0]}s are ${fp[1] - fp[0]} > ${k} apart: <b>not close</b>. Stop.`] : ["Không còn chữ nào lặp lại: <b>dừng</b>.", "No letter repeats any more: <b>stop</b>."], { s, far: fp, lines: [4] });
    end([`Kết quả: <b>${answer}</b>.`, `Result: <b>${answer}</b>.`], [`Mỗi lần nhập xóa một chữ, nên tối đa <b>99 lần quét</b>.`, "Each merge removes one letter, so at most <b>99 scans</b>."], ["Dữ liệu nhỏ và luật rõ ràng? <b>Cứ mô phỏng</b>, để thứ tự vòng lặp lo việc ưu tiên.", "Small data and clear rules? <b>Just simulate</b> and let the loop order handle priority."], { s, lines: [4] });
    return { answer, steps, k, S, U: [...new Set(S)].sort() };
  },

  draw(st, g, { k, S, U, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const pal = ["g0", "g1", "g2", "g3", "g4"], K = (c) => pal[U.indexOf(c) % 5]; chips("k", [`k = ${k}`], () => "g3"); if (st.i != null || st.far) y += 24;
    note("sn", ["chuỗi hiện tại", "the current string"], { size: 13 }); const c = cells("s", st.s.map((q) => q[0]), (v, i) => (i === st.j ? "red!" : K(v) + (i === st.i ? "!" : st.i != null && i > st.i && i <= st.i + k ? "" : st.i != null ? "-" : "")), { max: 46, h: 40 });
    const p = st.far || (st.i != null ? [st.i, st.j] : null); if (p) g.line("a", c.X(p[1]), c.y - 21, c.X(p[0]), c.y - 21, { bend: -26, c: st.far ? "soft" : "red", w: 2.5, arrow: !st.far, dash: !!st.far, layer: 2 });
    if (st.nx) { note("nn", ["sau khi nhập", "after the merge"], { size: 13 }); cells("n", st.nx.map((q) => q[0]), (v) => K(v), { max: 46, h: 40 }); } if (st.done) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
