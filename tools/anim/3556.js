const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3556, Sum of Largest Prime Substrings. Ten digits give only 55 substrings, so list them all. Grow each value one digit at a time, test for primes by trial division up to the square root, and keep distinct ones in a set. Viewers play, pause, step or scrub, switch language, change speed and try random digit strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["31379"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["12234"] },
    ex1: { name: ["Có số 0 ở đầu", "Leading zeros"], input: ["0002"] },
    ex2: { name: ["Lặp lại một số nguyên tố", "The same prime twice"], input: ["111"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(0, 9)).join("")];
  },
  code: [
    ["P = tập rỗng", "P = empty set"],
    ["với mỗi điểm đầu i:   giá trị = 0", "for each start i:   value = 0"],
    ["    với j = i … cuối:   giá trị = giá trị · 10 + chữ số j", "    for j = i … end:   value = value · 10 + digit j"],
    ["        nếu giá trị nguyên tố      (chia thử tới căn bậc hai):   thêm vào P", "        if value is prime      (trial division up to the square root):   add to P"],
    ["return tổng ba số lớn nhất trong P", "return the sum of the three largest in P"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, ip = (x) => { if (x < 2) return false; if (x % 2 === 0) return x === 2; for (let i = 3; i * i <= x; i += 2) if (x % i === 0) return false; return true; }, P = new Set(), G = [], T = []; for (let i = 0; i < n; i++) { let v = 0; const w = Array(n).fill(null), nw = []; for (let j = i; j < n; j++) { v = v * 10 + Number(s[j]); const p = P.has(v) || ip(v); w[j] = [v, p]; if (p && !P.has(v)) { P.add(v); nw.push(v); } } G.push(w); T.push({ i, nw, P: [...P].sort((a, b) => b - a), c: w.filter((q) => q && q[1]).length }); } const L = [...P].sort((a, b) => b - a), tp = L.slice(0, 3), answer = tp.reduce((a, b) => a + b, 0), cn = n * (n + 1) / 2;
    push(0, ["Đọc mọi chuỗi con thành một số", "Read every substring as a number"], ["Giữ lại các <b>số nguyên tố khác nhau</b>, rồi cộng ba số lớn nhất.", "Keep the <b>distinct primes</b>, then add the three largest."], {});
    push(0, [`Tổng: ${num(answer)}`, `The sum: ${numE(answer)}`], tp.length ? [`${tp.map((v) => num(v)).join(" + ")}${tp.length > 1 ? ` = <b>${num(answer)}</b>` : ""}.`, `${tp.map((v) => numE(v)).join(" + ")}${tp.length > 1 ? ` = <b>${numE(answer)}</b>` : ""}.`] : ["Không có số nguyên tố nào.", "There are no primes."], { r: n, P: L, tp });
    push(1, ["Dùng sàng nguyên tố?", "Use a prime sieve?"], ["Giá trị có thể gần <b>10 tỉ</b>, sàng không nổi. Chỉ vài chục số nên chia thử là đủ.", "Values may reach <b>10 billion</b>, too big for a sieve. For a few dozen numbers, trial division is fine."], {});
    push(1, ["Cẩn thận hai điều", "Two things to watch"], ["Số 0 ở đầu <b>tự biến mất</b>. Một số xuất hiện hai lần chỉ <b>tính một lần</b>.", "Leading zeros <b>vanish by themselves</b>. A number found twice <b>counts once</b>."], {});
    push(2, [`Chỉ có ${cn} chuỗi con`, `Only ${cn} substring${es(cn)}`], ["Hàng là chỗ bắt đầu, cột là chỗ kết thúc. Sang phải một ô là <b>nhân 10 rồi cộng chữ số</b>.", "Rows are starts, columns are ends. One cell to the right means <b>times 10 plus the digit</b>."], { r: 0, P: [], lines: [0] });
    T.forEach((t) => push(2, [`Bắt đầu từ vị trí ${t.i}`, `Starting at position ${t.i}`], t.nw.length ? [`Số nguyên tố mới: <b>${t.nw.map((v) => num(v)).join(", ")}</b>.`, `New prime${es(t.nw.length)}: <b>${t.nw.map((v) => numE(v)).join(", ")}</b>.`] : t.c ? ["Có số nguyên tố, nhưng <b>đã có rồi</b>.", "There are primes, but <b>already known</b>."] : ["Không có số nguyên tố nào.", "No primes here."], { r: t.i + 1, i: t.i, P: t.P, nw: t.nw, lines: [1, 2, 3] }));
    end([`Tổng: <b>${num(answer)}</b>.`, `The sum: <b>${numE(answer)}</b>.`], ["Nhiều nhất 55 số, mỗi số khoảng 100.000 phép chia.", "At most 55 numbers with about 100,000 divisions each."], ["Nhìn <b>giới hạn</b> trước: chuỗi ngắn thì liệt kê hết là được.", "Check the <b>limits</b> first: with a short string, listing everything is fine."], { r: n, P: L, tp, lines: [4] });
    return { answer, steps, s, n, G };
  },

  draw(st, g, { s, n, G, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.r == null) cells("s", [...s], () => "", { max: 46, h: 40, size: 18 }); else { if (n <= 7) { const c = Math.min(64, (W - 40) / n), sz = Math.max(8, Math.min(15, (c - 6) / (n * .58))); table("g", G.map((w) => w.map((q) => (q ? q[0] : null))), (v, i, j) => (i >= st.r ? "-" : G[i][j][1] ? "g2" + (i === st.i ? "!" : "") : i === st.i ? "g1" : ""), { max: 64, h: 30, size: sz, side: G.map((_, i) => s[i]), sw: 24, top: [...s] }); note("n", ["xanh: số nguyên tố", "green: prime"], { size: 13 }); } if (st.P.length) { note("pn", ["các số nguyên tố, lớn trước", "the primes, largest first"], { size: 13 }); chips("z", st.P.slice(0, 12), (v, i) => (st.tp ? (i < 3 ? "g2!" : "-") : "g2" + (st.nw && st.nw.includes(v) ? "!" : "")), { size: 14, h: 27 }); } }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
