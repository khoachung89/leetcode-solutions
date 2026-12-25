const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3849, Maximum Bitwise XOR After Rearrangement. Rearranging t keeps only its number of 0s and 1s. The leftmost bit outweighs all others together, so from the left always spend the opposite digit while it lasts. Viewers play, pause, step or scrub, switch language, change speed and try random bits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1011010", "1101010"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["101", "011"] },
    ex1: { name: ["Được toàn số 1", "All ones"], input: ["0101", "1001"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), f = () => arr(n, () => "01"[r(0, 1)]).join(""); return [f(), f()];
  },
  code: [
    ["một = số chữ 1 của t,   không = số chữ 0 của t", "ones = number of 1s in t,   zeros = number of 0s in t"],
    ["với mỗi chữ c của s, từ trái sang phải:", "for each digit c of s, left to right:"],
    ["    cần chữ ngược với c", "    we want the opposite of c"],
    ["    còn:    dùng nó,  ghi 1", "    available:    spend it,  write 1"],
    ["    hết:    dùng chữ còn lại,  ghi 0", "    used up:    spend the other one,  write 0"],
    ["return các bit đã ghi", "return the bits written"],
  ],

  record([S, T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, ct = [0, 0]; for (const c of T) ct[+c]++; const c0 = [...ct], out = [], put = [], log = []; [...S].forEach((c, i) => { const w = 1 - +c, ok = ct[w] > 0, use = ok ? w : 1 - w; ct[use]--; put.push(use); out.push(ok ? 1 : 0); if (i < 10) log.push({ i, c, w, ok, use, ct: [...ct] }); }); const answer = out.join(""), P = put.join("");
    push(0, ["XOR: khác nhau thì được 1", "XOR: different digits give 1"], ["Được xếp lại các chữ số của t tùy ý, s giữ nguyên. Muốn <b>s XOR t lớn nhất</b>.", "The digits of t may be rearranged freely; s stays. We want <b>s XOR t as large as possible</b>."], { t0: true });
    push(0, [`Lớn nhất là ${answer}`, `The largest is ${answer}`], [`Xếp t thành <b>${P}</b>.`, `Rearrange t into <b>${P}</b>.`], { k: n });
    push(1, ["Thử mọi cách xếp t?", "Try every arrangement of t?"], ["Quá nhiều. Xếp lại thì chỉ còn một điều quan trọng: t có <b>mấy số 1 và mấy số 0</b>.", "Far too many. After rearranging, just one thing matters: <b>how many 1s and 0s</b> t has."], { t0: true });
    push(1, ["Để dành chữ số cho bit sau?", "Save a digit for a later bit?"], ["Không bao giờ lợi. Một bit bên trái nặng hơn <b>mọi bit bên phải cộng lại</b>.", "Never worth it. One bit on the left outweighs <b>all bits to its right together</b>."], { t0: true });
    push(2, ["Đổ t vào kho", "Turn t into a supply"], [`Kho có <b>${c0[1]}</b> số 1 và <b>${c0[0]}</b> số 0.`, `The supply has <b>${c0[1]}</b> one${es(c0[1])} and <b>${c0[0]}</b> zero${es(c0[0])}.`], { k: 0, ct: c0, lines: [0] });
    log.forEach((l) => push(2, l.ok ? [`Vị trí ${l.i}: s là ${l.c}, đặt ${l.use}`, `Place ${l.i}: s has ${l.c}, put ${l.use}`] : [`Vị trí ${l.i}: hết số ${l.w}`, `Place ${l.i}: out of ${l.w}s`], l.ok ? [`Khác nhau nên bit này là <b>1</b>. Kho còn ${l.ct[1]} số 1, ${l.ct[0]} số 0.`, `They differ, so this bit is <b>1</b>. Left: ${l.ct[1]} one${es(l.ct[1])}, ${l.ct[0]} zero${es(l.ct[0])}.`] : [`Đành đặt ${l.use}, giống s, nên bit này là <b>0</b>.`, `We must put ${l.use}, the same as s, so this bit is <b>0</b>.`], { k: l.i + 1, at: l.i, ct: l.ct, lines: l.ok ? [1, 2, 3] : [1, 2, 4] }));
    end([`Kết quả: <b>${answer}</b>.`, `Result: <b>${answer}</b>.`], ["Một lượt từ trái sang: <b>thời gian tuyến tính</b>.", "One pass from the left: <b>linear time</b>."], ["So hai số nhị phân cùng độ dài: <b>bit trái nhất khác nhau quyết định</b>. Vậy tham lam từ trái.", "Comparing equal-length binary numbers: <b>the leftmost different bit decides</b>. So be greedy from the left."], { k: n, ct: [0, 0], lines: [5] });
    return { answer, steps, S, T, put, out, n };
  },

  draw(st, g, { S, T, put, out, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const C = (v) => (String(v) === "1" ? "g0" : "g3"), o = { max: 46, h: 36, idx: false }; note("sn", ["s (giữ nguyên)", "s (fixed)"], { size: 13 }); cells("s", [...S], (v, i) => C(v) + (i === st.at ? "!" : ""), { ...o, idx: true });
    if (st.t0) { note("tn", ["t (được xếp lại)", "t (may be rearranged)"], { size: 13 }); cells("t", [...T], C, o); }
    if (st.k != null) { note("pn", ["t sau khi xếp", "t rearranged"], { size: 13 }); cells("p", put.map((v, i) => (i < st.k ? v : "")), (v, i) => (v === "" ? "" : C(v) + (i === st.at ? "!" : "")), o); note("on", ["s XOR t", "s XOR t"], { size: 13 }); cells("o", out.map((v, i) => (i < st.k ? v : "")), (v, i) => (v === "" ? "" : (v ? "g2" : "red") + (i === st.at ? "!" : "")), o); }
    if (st.ct && !st.done) chips("c", [[`số 1 còn: ${st.ct[1]}`, `1s left: ${st.ct[1]}`], [`số 0 còn: ${st.ct[0]}`, `0s left: ${st.ct[0]}`]], (v, i) => (i ? "g3" : "g0")); if (st.done) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
