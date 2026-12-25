const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3561, Resulting String After Adjacent Removals. Removing a pair lets its two sides touch, just like matched brackets. Scan from the left with a stack: only the new letter and the top can form a pair, and that pair is always the leftmost. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["mkabzyldeh"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abc"] },
    ex1: { name: ["Xóa sạch", "Everything goes"], input: ["adcb"] },
    ex2: { name: ["Chữ giống nhau thì giữ", "Equal letters stay"], input: ["aa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 11), () => "abczyabcd"[r(0, 8)]).join("")];
  },
  code: [
    ["ngăn xếp = rỗng", "stack = empty"],
    ["với mỗi chữ c:", "for each letter c:"],
    ["    nếu có đỉnh và |đỉnh − c| = 1 hoặc 25:   bỏ đỉnh      (c cũng mất)", "    if there is a top and |top − c| = 1 or 25:   pop it      (c is gone too)"],
    ["    ngược lại:   đặt c lên ngăn xếp", "    otherwise:   push c"],
    ["return ngăn xếp đọc từ đáy lên", "return the stack read from the bottom"],
  ],

  record([s]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = [], T = [], pt = Array(n).fill(-1); for (let i = 0; i < n; i++) { const c = s[i], t = S.at(-1), d = t === undefined ? null : Math.abs(s.charCodeAt(t) - s.charCodeAt(i)), pop = d === 1 || d === 25; if (pop) { S.pop(); pt[i] = t; pt[t] = i; } else S.push(i); if (T.length < 18) T.push({ i, c, t: t === undefined ? null : s[t], ti: t, d, pop, S: S.slice(-14), len: S.length, pt: n <= 20 ? [...pt] : [] }); } const answer = S.map((i) => s[i]).join(""), sh = answer ? `"${answer.length > 14 ? answer.slice(0, 14) + "…" : answer}"` : null;
    push(0, ["Xóa hai chữ kề nhau liền nhau trong bảng chữ cái", "Remove neighbors that are consecutive letters"], ["Như <b>ab</b>, <b>dc</b>, và cả <b>az</b>. Luôn xóa cặp trái nhất, lặp tới khi hết.", "Such as <b>ab</b>, <b>dc</b>, and also <b>az</b>. Always the leftmost pair, until none is left."], {});
    push(0, sh ? [`Còn lại ${sh}`, `What remains: ${sh}`] : ["Xóa sạch cả chuỗi", "The whole string is removed"], ["Các cung nối những cặp xóa cùng nhau.", "The arcs join letters removed together."], { pt: n <= 20 ? pt : [], fin: true });
    push(1, ["Quét lại từ đầu sau mỗi lần xóa?", "Rescan after every removal?"], ["Tới n / 2 lần quét, mỗi lần n bước: <b>n²</b>.", "Up to n / 2 scans of n steps: <b>n²</b>."], {});
    push(1, ["Xóa một cặp là xong chỗ đó?", "Is a spot done after one removal?"], ["Không. Hai chữ hai bên giờ <b>chạm nhau</b> và có thể thành cặp mới.", "No. The letters on both sides now <b>touch</b> and may form a new pair."], {});
    push(2, ["Giống hệt dấu ngoặc triệt tiêu", "Just like matching brackets"], ["Ngăn xếp giữ phần đã xong, <b>không còn cặp nào</b>. Chữ mới chỉ có thể ghép với đỉnh.", "The stack holds the finished part with <b>no pairs left</b>. A new letter can only pair with the top."], { S: [], len: 0, i: -1, pt: [], lines: [0] });
    T.forEach((t) => push(2, t.pop ? [`${t.c} gặp ${t.t}: xóa cả hai`, `${t.c} meets ${t.t}: remove both`] : [`${t.c}: đặt lên ngăn xếp`, `${t.c}: push it`], t.pop ? [t.d === 25 ? "<b>a và z</b> cũng tính là liền nhau." : "Hai chữ <b>liền nhau</b> trong bảng chữ cái.", t.d === 25 ? "<b>a and z</b> also count as consecutive." : "They are <b>consecutive</b> in the alphabet."] : t.t == null ? ["Ngăn xếp đang rỗng.", "The stack is empty."] : t.d === 0 ? ["Hai chữ <b>giống nhau</b> không phải là liền nhau.", "<b>Equal</b> letters are not consecutive."] : [`Đỉnh là ${t.t}, <b>cách ${t.d}</b> chữ, không ghép được.`, `The top is ${t.t}, <b>${t.d} letters</b> away: no pair.`], { S: t.S, len: t.len, i: t.i, pop: t.pop, ti: t.ti, pt: t.pt, lines: t.pop ? [1, 2] : [1, 3] }));
    end(sh ? [`Còn lại <b>${sh}</b>.`, `What remains: <b>${sh}</b>.`] : ["Còn lại chuỗi <b>rỗng</b>.", "The <b>empty</b> string remains."], ["Mỗi chữ vào và ra ngăn xếp một lần: <b>O(n)</b>.", "Each letter goes in and out once: <b>O(n)</b>."], ["Xóa cặp kề nhau lặp đi lặp lại? Nghĩ tới <b>ngăn xếp</b>.", "Repeatedly removing adjacent pairs? Think of <b>a stack</b>."], { pt: n <= 20 ? pt : [], fin: true, lines: [4] });
    return { answer, steps, s, n };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 16) note("b", ["(chuỗi quá dài để vẽ)", "(too long to draw)"]); else { const mc = Math.min(48, (W - 10) / n); y += 40; const at = y + 2, pt = st.pt || [], go = (i) => pt[i] >= 0, q = cells("s", [...s], (v, i) => (i === st.i ? (st.pop ? "red!" : "g1!") : st.pop && i === st.ti ? "red!" : go(i) ? "red~-" : st.fin ? "g2!" : st.i != null && i < st.i ? "g0" : ""), { max: mc, h: 42, size: 19 }); pt.forEach((j, i) => { if (j > i) g.line("p" + i, q.X(i), at, q.X(j), at, { c: "red", w: j === st.i ? 3.5 : 2, bend: 8 + 3 * (j - i), dim: !(j === st.i || st.fin) }); });
    if (st.S) { note("n", ["ngăn xếp, đỉnh ở bên phải", "the stack, top on the right"], { size: 13 }); if (st.S.length) cells("t", st.S.map((i) => s[i]), (v, j) => (j === st.S.length - 1 && !st.pop ? "g1!" : "g0"), { max: mc, h: 38, size: 18, idx: false }); else { chips("te", [["rỗng", "empty"]], () => "-", { h: 38 }); y -= 4; } } }
    if (st.done) ans(answer ? answer.slice(0, 20) : ["(rỗng)", "(empty)"]);
    g.text("floor", 0, y, "");
  },
};
