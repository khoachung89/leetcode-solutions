const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3573, Best Time to Buy and Sell Stock V. Short selling just adds one more state. For each number of finished trades keep the best money while free, while holding stock, and while owing stock, and update all three from yesterday's values. Viewers play, pause, step or scrub, switch language, change speed and try random prices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 7, 9, 8, 2, 5], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 7, 9, 8, 2], 2] },
    ex1: { name: ["Giá đứng yên", "Flat prices"], input: [[3, 3, 3, 3], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); return [arr(n, () => r(1, 12)), r(1, Math.min(3, Math.floor(n / 2)))];
  },
  code: [
    ["rảnh[0] = 0,   mọi trạng thái khác = −∞", "free[0] = 0,   every other state = −∞"],
    ["với mỗi giá p,   mọi j,   chỉ đọc giá trị hôm qua:", "for each price p,   every j,   reading only yesterday's values:"],
    ["    rảnh[j] = max(rảnh[j],   giữ[j − 1] + p,   nợ[j − 1] − p)      (đóng giao dịch)", "    free[j] = max(free[j],   hold[j − 1] + p,   owe[j − 1] − p)      (close a trade)"],
    ["    giữ[j] = max(giữ[j],   rảnh[j] − p)      (mua)", "    hold[j] = max(hold[j],   free[j] − p)      (buy)"],
    ["    nợ[j] = max(nợ[j],   rảnh[j] + p)      (bán khống)", "    owe[j] = max(owe[j],   free[j] + p)      (sell short)"],
    ["return max(rảnh)", "return max(free)"],
  ],

  record([P, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, NG = -Infinity, tr = n <= 30, mk = (v, t) => ({ v, t }); let F = [mk(0, []), ...Array.from({ length: k }, () => mk(NG, []))], H = Array.from({ length: k + 1 }, () => mk(NG, [])), S = Array.from({ length: k + 1 }, () => mk(NG, [])); const T = [], sn = () => [F, H, S].map((q) => q.slice(0, 5).map((x) => (x.v === NG ? null : x.v))); const t0 = sn(); P.forEach((p, d) => { const o = sn(), nf = F.map((f, j) => { if (!j) return f; let b = f; const a = H[j - 1].v + p, c = S[j - 1].v - p; if (a > b.v) b = mk(a, tr ? [...H[j - 1].t.slice(0, -1), [H[j - 1].t.at(-1)?.[0], d, 1]] : []); if (c > b.v) b = mk(c, tr ? [...S[j - 1].t.slice(0, -1), [S[j - 1].t.at(-1)?.[0], d, 0]] : []); return b; }), nh = H.map((h, j) => (j < k && F[j].v - p > h.v ? mk(F[j].v - p, tr ? [...F[j].t, [d]] : []) : h)), ns = S.map((h, j) => (j < k && F[j].v + p > h.v ? mk(F[j].v + p, tr ? [...F[j].t, [d]] : []) : h)); F = nf; H = nh; S = ns; if (d < 14) { const b = F.reduce((a, c) => (c.v > a.v ? c : a)); T.push({ d, p, s: sn(), o, tr: b.t, b: b.v }); } }); const bf = F.reduce((a, c) => (c.v > a.v ? c : a)), answer = bf.v, w = bf.t.filter((t) => t.length === 3 && P[t[0]] !== P[t[1]]);
    push(0, ["Hai kiểu giao dịch", "Two kinds of trade"], ["Thường: <b>mua rồi bán</b>. Bán khống: <b>bán trước, mua lại sau</b>, lãi khi giá giảm.", "Normal: <b>buy, then sell</b>. Short: <b>sell first, buy back later</b>, which gains when the price falls."], { tr: w });
    push(0, [`Nhiều nhất ${num(k)} giao dịch: lãi ${num(answer)}`, `At most ${numE(k)} trade${es(k)}: profit ${numE(answer)}`], ["Các giao dịch không chồng nhau, kể cả <b>chung một ngày</b>.", "Trades may not overlap, not even by <b>sharing a day</b>."], { tr: w });
    push(1, ["Ăn hết mọi lần lên xuống?", "Ride every rise and fall?"], [`Đúng nếu không giới hạn. Ở đây chỉ có <b>${num(k)}</b> lần, và hai giao dịch không được chung ngày.`, `Fine without limits. Here there ${k === 1 ? "is" : "are"} only <b>${numE(k)}</b>, and two trades cannot share a day.`], {});
    push(1, ["Thử mọi cặp ngày?", "Try every pair of days?"], ["Phải ghép nhiều cặp với nhau, <b>quá nhiều tổ hợp</b>.", "Several pairs must be combined: <b>too many combinations</b>."], {});
    push(2, ["Mỗi lúc chỉ có ba tình trạng", "Only three situations at any time"], ["<b>Rảnh</b>, <b>đang giữ</b> cổ phiếu, hoặc <b>đang nợ</b> cổ phiếu. Mỗi cột là số giao dịch đã xong.", "<b>Free</b>, <b>holding</b> stock, or <b>owing</b> stock. Each column is the number of finished trades."], { s: t0, lines: [0] });
    T.forEach((t) => push(2, [`Ngày ${t.d}, giá ${num(t.p)}`, `Day ${t.d}, price ${numE(t.p)}`], [`Các ô viền đậm vừa tốt hơn. Rảnh tay thì lãi nhiều nhất là <b>${num(t.b)}</b>.`, `Thick cells just improved. While free the best profit is <b>${numE(t.b)}</b>.`], { d: t.d, s: t.s, o: t.o, tr: t.tr.filter((x) => x.length === 3 && P[x[0]] !== P[x[1]]), lines: [1, 2, 3, 4] }));
    end([`Lãi nhiều nhất: <b>${num(answer)}</b>.`, `The largest profit: <b>${numE(answer)}</b>.`], ["Mỗi ngày cập nhật k cột: <b>O(n · k)</b>.", "Each day updates k columns: <b>O(n · k)</b>."], ["Thêm luật mới? Thường chỉ cần thêm <b>một trạng thái</b> vào bảng cũ.", "A new rule? Often it only takes <b>one more state</b> in the old table."], { s: T.at(-1).s, tr: w, lines: [5] });
    return { answer, steps, P, k, n };
  },

  draw(st, g, { P, k, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const sg = (v) => (v == null ? "−∞" : String(v).replace("-", "−")); if (n > 16) note("b", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]); else { const mc = Math.min(50, (W - 10) / n), big = Math.max(...P) > 9999; y += 26; const inT = (i) => (st.tr || []).find((t) => i >= t[0] && i <= t[1]), q = bars("b", P, 96, (v, i) => { const t = inT(i); return (t ? (t[2] ? "g2" : "g1") : "") + (i === st.d ? "!" : st.d != null && i > st.d ? "-" : ""); }, { max: mc, size: big ? 7 : undefined }); (st.tr || []).forEach((t, i) => g.line("t" + i, q.X(t[0]), q.Y(P[t[0]]) - 5, q.X(t[1]), q.Y(P[t[1]]) - 5, { c: t[2] ? "g2" : "g1", w: 3, arrow: true, layer: 2 })); if (st.tr) note("n", ["xanh: mua rồi bán; cam: bán khống", "green: buy, sell; orange: short sale"], { size: 13 });
    if (st.s) { y += 4; const m = st.s[0].length; table("s", st.s.map((r1) => r1.map(sg)), (v, i, j) => (v === "−∞" ? "-" : ["g4", "g2", "g1"][i] + (st.o && st.o[i][j] !== st.s[i][j] ? "!" : "")), { side: [["rảnh", "free"], ["đang giữ", "holding"], ["đang nợ", "owing"]], top: Array.from({ length: m }, (_, j) => [`${j} xong`, `${j} done`]), sw: 74, max: 66, h: 30, size: big ? 8 : 16 }); } }
    if (st.done) ans([`lãi ${answer}`, `profit ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
