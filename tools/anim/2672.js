const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2672, Number of Adjacent Elements With the Same Color. Cells painted with colours, equal neighbours joined by a bridge. Painting one cell can only touch the two pairs next to it, so remove the old bridges there and add the new ones. Viewers play, pause, step or scrub, switch language, change speed and try random a short row and a list of paint orders.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [[1, 2], [3, 2], [2, 2], [5, 1], [4, 1], [2, 1], [3, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[0, 2], [1, 2], [3, 1], [1, 1], [2, 1]]] },
    ex1: { name: ["Tô lại đúng màu cũ", "The same colour again"], input: [3, [[1, 3], [1, 3], [0, 3], [2, 3], [1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 8); return [n, arr(r(3, 8), () => [r(0, n - 1), r(1, 3)])];
  },
  code: [
    ["cặp = 0,     màu = toàn 0          (0: chưa tô)", "pairs = 0,     colour = all 0          (0: not painted)"],
    ["với mỗi lệnh (i, c):", "for each order (i, c):"],
    ["    ô bên cạnh cùng màu cũ của i (khác 0):   cặp −= 1", "    a neighbour has i's old colour (not 0):   pairs −= 1"],
    ["    ô bên cạnh có màu c:   cặp += 1", "    a neighbour has colour c:   pairs += 1"],
    ["    màu[i] = c,     ghi cặp vào đáp án", "    colour[i] = c,     append pairs to the answer"],
    ["trả về đáp án", "return answer"],
  ],

  record([n, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const c = Array(n).fill(0), answer = [], T = [], sm = n <= 11 && Q.length <= 9 && Q.every((q) => q[1] <= 5); let s = 0; for (const [i, v] of Q) { const o = c[i]; let l = 0, w = 0; for (const j of [i - 1, i + 1]) if (j >= 0 && j < n) { if (o && c[j] === o) l++; if (c[j] === v) w++; } s += w - l; const was = [...c]; c[i] = v; answer.push(s); if (sm) T.push({ i, v, o, l, w, s, c: [...c], was }); }
    const lastS = answer[answer.length - 1];
    push(0, ["Tô từng ô, đếm cặp kề cùng màu", "Paint cells, count equal neighbours"], ["Sau <b>mỗi lần tô</b>, có bao nhiêu cặp kề nhau cùng màu? Ô chưa tô không tính.", "After <b>each paint</b>, how many neighbouring pairs share a colour? Unpainted cells do not count."], {});
    push(0, ["Đáp án là một dãy số", "The answer is a list"], [sm ? `Sau từng lần tô: <b>${answer.join(", ")}</b>.` : `Sau lần tô cuối có <b>${num(lastS)}</b> cặp.`, sm ? `After each paint: <b>${answer.join(", ")}</b>.` : `After the last paint: <b>${numE(lastS)}</b> pair${es(lastS)}.`], sm ? { c: [...c], q: Q.length - 1, k: Q.length } : {});
    push(1, ["Đếm lại cả hàng sau mỗi lần?", "Recount the row each time?"], ["Tốn <b>O(n · q)</b>, trong khi mỗi lần chỉ có <b>một ô</b> thay đổi.", "It costs <b>O(n · q)</b>, though only <b>one cell</b> changes each time."], {});
    push(2, ["Chỉ hai cặp bị ảnh hưởng", "Only two pairs are affected"], ["Tô ô i chỉ động tới cặp <b>(i − 1, i)</b> và <b>(i, i + 1)</b>. Mọi cặp khác giữ nguyên.", "Painting cell i touches only the pairs <b>(i − 1, i)</b> and <b>(i, i + 1)</b>. All others stay."], { lines: [0] });
    T.forEach((t, z) => push(2, [`Tô ô ${t.i} màu ${t.v}: ${t.s} cặp`, `Paint cell ${t.i} with ${t.v}: ${t.s} pair${es(t.s)}`], t.l || t.w ? [`Mất ${t.l} cặp cũ, thêm ${t.w} cặp mới: <b>${t.s}</b>.`, `Lose ${t.l} old, gain ${t.w} new: <b>${t.s}</b>.`] : ["Hai bên không có gì thay đổi.", "Nothing changes on either side."], { c: t.c, was: t.was, q: z, k: z + 1, cur: t.i, lines: [1, ...(t.l ? [2] : []), ...(t.w ? [3] : []), 4] })); if (!T.length) push(2, ["Cập nhật từng lần tô", "Update after each paint"], ["Trừ cặp cũ, cộng cặp mới.", "Take off old pairs, add new ones."], { lines: [1, 2, 3, 4] });
    end([sm ? `Đáp án: <b>${answer.join(", ")}</b>.` : `Đã trả lời <b>${num(Q.length)}</b> lần tô.`, sm ? `The answer: <b>${answer.join(", ")}</b>.` : `Answered <b>${numE(Q.length)}</b> paints.`], ["Mỗi lần tô O(1): <b>O(n + q)</b>.", "O(1) per paint: <b>O(n + q)</b>."], ["Thay đổi nhỏ? Chỉ cập nhật <b>phần bị chạm</b>, đừng tính lại từ đầu.", "A small change? Update only <b>what it touches</b>, not everything."], sm ? { c: [...c], q: Q.length - 1, k: Q.length, lines: [5] } : { lines: [5] });
    return { answer, steps, n, Q, sm, answer };
  },

  draw(st, g, { n, Q, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(too much data to draw)"]); else { const c = st.c || Array(n).fill(0), kd = ["", "g0", "g3", "g4", "g2", "red"]; y += 20; const top = y, C = cells("a", c.map((v) => v || "·"), (_, i) => kd[c[i]] + (i === st.cur ? "!" : ""), { max: 44 }); for (let i = 1; i < n; i++) { const on = c[i] && c[i] === c[i - 1], wo = st.was && st.was[i] && st.was[i] === st.was[i - 1], tch = st.cur === i || st.cur === i - 1; if (on) g.line("b" + i, C.X(i - 1), top - 2, C.X(i), top - 2, { c: tch && !wo ? "g1" : "ink", w: tch && !wo ? 3.4 : 2.4, bend: 13 }); else if (wo) g.line("b" + i, C.X(i - 1), top - 2, C.X(i), top - 2, { c: "red", w: 2.4, bend: 13, dash: true }); } note("n", st.cur != null ? ["cam: cặp mới, đỏ đứt: cặp mất", "orange: new pair, dashed red: lost"] : ["cầu nối: hai ô kề cùng màu", "bridge: two equal neighbours"], { size: 12.5 }); table("q", [Q.map((q) => `${q[0]}:${q[1]}`), answer.map((v, i) => (i < (st.k || 0) ? v : ""))], (v, i, j) => (v === "" ? "~" : i ? (j === st.q ? "g2!" : "g2") : j === st.q ? "g1" : j < (st.k || 0) ? "-" : ""), { side: [["ô:màu", "cell:col"], ["cặp", "pairs"]].map((q) => g.t(q)), sw: 54, max: 40, h: 28, size: 13 }); }
    if (st.done) ans(sm ? answer.join(", ") : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
