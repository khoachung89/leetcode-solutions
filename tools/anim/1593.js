const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1593, Split a String Into the Max Number of Unique Substrings. The string is short, so every way to cut it can be tried. Take a piece, go on with the rest, then put it back. Give up a branch as soon as it cannot beat the best result. Viewers play, pause, step or scrub, switch language, change speed and try random short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abacb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["ababccc"] },
    ex1: { name: ["Toàn chữ giống nhau", "All the same letter"], input: ["aaaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => "abc"[r(0, r(0, 2))]).join("")];
  },
  code: [
    ["thử(vị trí, số đoạn):", "go(position, pieces):"],
    ["    số đoạn + số chữ còn lại ≤ tốt nhất → bỏ nhánh này", "    pieces + letters left ≤ best → drop this branch"],
    ["    hết chuỗi → tốt nhất = số đoạn", "    end of string → best = pieces"],
    ["    với mỗi đoạn bắt đầu ở vị trí     mà chưa dùng:", "    for each piece starting at position     and not used yet:"],
    ["        đánh dấu đã dùng,     thử tiếp phần sau,     rồi bỏ dấu", "        mark it used,     go on with the rest,     then unmark"],
    ["trả về tốt nhất", "return best"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, LF = []; let answer = 0, bestP = [], cnt = { full: 0, dead: 0, prune: 0 }; const cur = [], add = (t, st, v) => { cnt[t]++; const keep = t === "full" || (t === "dead" ? cnt.dead <= 1 : cnt.prune <= 2); if (keep && LF.length < 40) LF.push({ t, P: cur.slice(), st, v }); }; const dfs = (st) => { if (cur.length + n - st <= answer) { add("prune", st, answer); return; } if (st === n) { answer = cur.length; bestP = cur.slice(); add("full", st, answer); return; } let any = false; for (let e = st + 1; e <= n; e++) { const p = s.slice(st, e); if (!cur.includes(p)) { any = true; cur.push(p); dfs(e); cur.pop(); } } if (!any) add("dead", st, answer); }; dfs(0); const gP = []; let gs = 0; while (gs < n) { let e = gs + 1; while (e <= n && gP.includes(s.slice(gs, e))) e++; if (e > n) break; gP.push(s.slice(gs, e)); gs = e; } const gv = gP.length, sm = n <= 10, show = LF.length > 8 ? LF.filter((l) => l.t !== "full").concat(LF.filter((l) => l.t === "full").slice(-5)).sort((a, b) => LF.indexOf(a) - LF.indexOf(b)) : LF, J = (P) => P.join(" | "), rest = cnt.full + cnt.dead + cnt.prune - show.length;
    push(0, ["Cắt thành nhiều đoạn khác nhau", "Cut into many different pieces"], [`Cắt <b>${s}</b> thành các đoạn liền nhau, <b>không đoạn nào trùng nhau</b>. Được nhiều nhất mấy đoạn?`, `Cut <b>${s}</b> into consecutive pieces with <b>no two alike</b>. How many at most?`], { P: [s] });
    push(0, [`Nhiều nhất ${num(answer)} đoạn`, `At most ${numE(answer)} piece${es(answer)}`], [`${J(bestP)}.`, `${J(bestP)}.`], { P: bestP, ok: true });
    push(1, ["Luôn cắt đoạn ngắn nhất chưa dùng?", "Always cut the shortest unused piece?"], gv < answer ? [`Ra ${J(gP)}${gs < n ? `, còn thừa ${s.slice(gs)} đã dùng rồi, phải gộp vào` : ""}: chỉ <b>${gv}</b> đoạn. Dùng một đoạn sớm có thể <b>chặn cách tốt hơn</b>.`, `That gives ${J(gP)}${gs < n ? `, and the leftover ${s.slice(gs)} is taken and must be merged` : ""}: only <b>${gv}</b>. Using a piece early may <b>block a better way</b>.`] : ["Ở đây ra đủ, nhưng dùng một đoạn sớm có khi <b>chặn mất cách tốt hơn</b>.", "It works here, but using a piece early may <b>block a better way</b>."], { P: gs < n ? gP.concat(s.slice(gs)) : gP, bx: gs < n ? gP.length : null, bad: gv < answer });
    push(2, ["Chuỗi ngắn: thử hết, nhưng bỏ sớm", "Short string: try all, but quit early"], [`Nhiều nhất 16 chữ nên có tối đa 2^15 cách cắt. Thử một đoạn, đi tiếp, rồi <b>trả lại</b>. Nếu cắt vụn phần còn lại cũng <b>không vượt được</b> kết quả tốt nhất thì bỏ.`, `At most 16 letters means at most 2^15 ways. Take a piece, go on, then <b>put it back</b>. If even single letters for the rest <b>cannot beat</b> the best, quit.`], { P: [s], lines: [0] });
    if (sm) show.forEach((l) => push(2, l.t === "full" ? [`Hết chuỗi: ${l.v} đoạn`, `End reached: ${l.v} piece${es(l.v)}`] : l.t === "dead" ? ["Kẹt: không đoạn nào dùng được", "Stuck: no usable piece"] : ["Bỏ nhánh sớm", "Quit this branch early"], l.t === "full" ? [`<b>${J(l.P)}</b>. Kỷ lục mới.`, `<b>${J(l.P)}</b>. A new best.`] : l.t === "dead" ? [`Còn ${s.slice(l.st)}, mà mọi đoạn bắt đầu ở đó đều <b>đã dùng</b>. Quay lại.`, `${s.slice(l.st)} is left, but every piece starting there is <b>already used</b>. Go back.`] : [`Đang có ${l.P.length} đoạn, còn ${n - l.st} chữ: tối đa ${l.P.length} + ${n - l.st} = ${l.P.length + n - l.st}, <b>không hơn ${l.v}</b>.`, `${l.P.length} piece${es(l.P.length)} so far, ${n - l.st} letter${es(n - l.st)} left: at most ${l.P.length} + ${n - l.st} = ${l.P.length + n - l.st}, <b>not above ${l.v}</b>.`], { P: l.st < n ? l.P.concat(s.slice(l.st)) : l.P, bx: l.st < n ? l.P.length : null, ty: l.t, lines: l.t === "full" ? [0, 2] : l.t === "dead" ? [0, 3, 4] : [0, 1] }));
    if (rest > 0) push(2, [`Còn ${num(rest)} nhánh nữa`, `${numE(rest)} more branch${rest === 1 ? "" : "es"}`], ["Không nhánh nào cho kết quả tốt hơn, phần lớn bị bỏ sớm.", "None does better, and most are dropped early."], { P: bestP, ok: true, lines: [1] });
    end([`Nhiều nhất <b>${num(answer)}</b> đoạn.`, `At most <b>${numE(answer)}</b> piece${es(answer)}.`], ["Trường hợp xấu nhất <b>O(2^n · n)</b>, nhưng bỏ sớm giúp nhanh hơn nhiều.", "Worst case <b>O(2^n · n)</b>, but quitting early makes it much faster."], ["Giới hạn nhỏ như 16? Đó là lời mời <b>quay lui</b>: thử, đi tiếp, trả lại.", "A tiny limit like 16 invites <b>backtracking</b>: try, go on, undo."], { P: bestP, ok: true, lines: [5] });
    return { answer, steps, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const C = ["g0", "g1", "g3", "g4"], P = st.P, gp = 9, u = Math.min(38, (W - 12 - gp * (n - 1)) / n), tot = n * u + (P.length - 1) * gp; let x = W / 2 - tot / 2, i = 0; const y0 = y + 26; P.forEach((p, q) => { const bx = st.bx === q; for (const c of p) { g.box("c" + i, x + u / 2, y0, u - 2, 42, { t: c, size: 21, bold: true, r: 6, c: bx ? (st.ty === "prune" ? "line" : "red") : P.length === 1 && !st.ok && !st.ty ? "line" : st.bad ? "red" : C[q % 4], fill: bx && st.ty === "prune" ? "pane" : P.length === 1 && !st.ok && !st.ty ? "pane" : "tint", dash: bx }); x += u; i++; } x += gp; }); y = y0 + 32; if (P.length > 1 || st.ok || st.ty) { const L = st.bx != null ? P.slice(0, st.bx) : P; if (L.length) { note("ul", ["đã dùng:", "used:"], { size: 14 }); chips("us", L, (v, q) => (st.bad ? "red" : C[q % 4]), { size: 16, h: 29, min: 30 }); } } }
    if (st.done) ans([`${out} đoạn`, `${outE} piece` + (answer === 1 ? "" : "s")]);
    g.text("floor", 0, y, "");
  },
};
