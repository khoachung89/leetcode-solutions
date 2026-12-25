const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2271, Maximum White Tiles Covered by a Carpet. The carpet may always begin at the left end of some white stretch, moving it there never loses a tile. So test one start per stretch and slide along, adding and removing whole stretches. Viewers play, pause, step or scrub, switch language, change speed and try random a few white stretches and a carpet.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[9, 13], [2, 4], [15, 16], [6, 7]], 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 5], [10, 11], [12, 18], [20, 25], [30, 32]], 10] },
    ex1: { name: ["Thảm rất ngắn", "A very short carpet"], input: [[[1, 2], [4, 5], [7, 8]], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const t = []; let p = r(1, 3); for (let q = r(1, 5); q--;) { const l = r(1, 4); if (p + l - 1 > 20) break; t.push([p, p + l - 1]); p += l + r(0, 3); } for (let i = t.length - 1; i > 0; i--) { const j = r(0, i); [t[i], t[j]] = [t[j], t[i]]; } return [t, r(1, 9)];
  },
  code: [
    ["sắp xếp các đoạn trắng;     phủ = 0,     j = 0", "sort the white stretches;     covered = 0,     j = 0"],
    ["với mỗi đoạn i:     thảm bắt đầu ở đầu đoạn i,   hết ở cuối", "for each stretch i:     the carpet starts at its left end and stops at last"],
    ["    khi đoạn j nằm trọn trong thảm:     phủ += dài đoạn j,     j += 1", "    while stretch j lies fully under it:     covered += its length,     j += 1"],
    ["    nhất = max(nhất,   phủ + phần đoạn j bị phủ dở)", "    best = max(best,   covered + the part of stretch j that is under it)"],
    ["    phủ −= dài đoạn i          (trượt sang đoạn kế)", "    covered −= length of stretch i          (slide on)"],
    ["trả về nhất", "return best"],
  ],

  record([Z, L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...Z].sort((a, b) => a[0] - b[0]), n = S.length, cnt = (a) => S.reduce((q, [x, y]) => q + Math.max(0, Math.min(y, a + L - 1) - Math.max(x, a) + 1), 0); let best = 0, bi = 0; const T = []; if (n <= 400) S.forEach(([x], i) => { const c = cnt(x), up = c > best; if (up) { best = c; bi = i; } if (n <= 9) T.push({ i, x, c, up, best }); }); else { let j = 0, cv = 0; for (let i = 0; i < n; i++) { const e = S[i][0] + L - 1; while (j < n && S[j][1] <= e) { cv += S[j][1] - S[j][0] + 1; j++; } const q = cv + (j < n ? Math.max(0, e - S[j][0] + 1) : 0); if (q > best) { best = q; bi = i; } if (j > i) cv -= S[i][1] - S[i][0] + 1; else j = i + 1; } } const answer = best, lo = S[0][0], hi = S[n - 1][1], sm = hi - lo <= 34 && n <= 9, tot = S.reduce((a, s) => a + s[1] - s[0] + 1, 0);
    push(0, ["Phủ thảm lên nhiều ô trắng nhất", "Cover the most white tiles"], [`Có ${num(tot)} ô trắng (màu xanh). Tấm thảm dài <b>${num(L)}</b> ô, đặt ở đâu cũng được.`, `There are ${numE(tot)} white tile${es(tot)} (shown blue). The carpet is <b>${numE(L)}</b> long and may go anywhere.`], {});
    push(0, [`Phủ được ${num(answer)} ô trắng`, `${numE(answer)} white tile${es(answer)} covered`], [`Đặt thảm từ ô ${num(S[bi][0])} tới ô ${num(S[bi][0] + L - 1)}.`, `Lay it from tile ${numE(S[bi][0])} to tile ${numE(S[bi][0] + L - 1)}.`], { a: S[bi][0], w: true });
    push(1, ["Thử mọi chỗ đặt?", "Try every position?"], ["Toạ độ lên tới <b>1 tỉ</b>, không thể thử từng ô một.", "Positions go up to <b>1 billion</b>; we cannot test them all."], {});
    push(2, ["Chỉ cần bắt đầu ở đầu một đoạn trắng", "Start only where a stretch starts"], ["Thảm bắt đầu ở chỗ khác thì <b>dịch về đầu đoạn</b> không bao giờ mất ô trắng nào. Vậy chỉ có " + num(n) + " chỗ cần thử.", "From any other place, <b>shifting to the start of a stretch</b> never loses a tile. So only " + numE(n) + ` place${es(n)} to test.`], { mk: true, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Bắt đầu ở ${t.x}: phủ ${t.c} ô`, `Start at ${t.x}: ${t.c} covered`], [`Thảm nằm từ ${t.x} tới ${t.x + L - 1}. ${t.up ? "<b>Kỷ lục mới</b>." : `Kỷ lục vẫn là ${t.best}.`}`, `The carpet lies from ${t.x} to ${t.x + L - 1}. ${t.up ? "<b>A new record</b>." : `The record stays ${t.best}.`}`], { a: t.x, mk: true, rec: t.best, lines: [1, 2, 3, 4] })); else push(2, ["Trượt sang từng đoạn", "Slide from stretch to stretch"], ["Mỗi đoạn vào và ra cửa sổ một lần.", "Each stretch enters and leaves once."], { lines: [1, 2, 3, 4] });
    end([`Phủ nhiều nhất <b>${num(answer)}</b> ô trắng.`, `At most <b>${numE(answer)}</b> white tile${es(answer)}.`], ["Sắp xếp rồi trượt một lượt: <b>O(n log n)</b>.", "Sort, then slide once: <b>O(n log n)</b>."], ["Vô số chỗ đặt? Tìm <b>vài chỗ đáng thử</b>.", "Endless positions? Find the <b>few worth testing</b>."], { a: S[bi][0], w: true, lines: [5] });
    return { answer, steps, S: sm ? S : [], L0: L, lo, hi, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, L0, lo, hi, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(các đoạn quá dài để vẽ)", "(stretches too long to draw)"]); else { const N = hi - lo + 1, cw = Math.min(24, (W - 16) / N), x0 = W / 2 - (N * cw) / 2, X = (v) => x0 + (v - lo + 0.5) * cw, yc = y + 34, e = st.a != null ? st.a + L0 - 1 : 0; let k = 0; for (let v = lo; v <= hi; v++) { const wh = S.some((s) => v >= s[0] && v <= s[1]), un = st.a != null && v >= st.a && v <= e; if (wh && un) k++; g.box("c" + v, X(v), yc, cw - 2, 28, { c: wh ? (un ? (st.w ? "g2" : "g1") : "g0") : "line", fill: wh ? "tint" : "none", r: 3, on: wh && un, dash: !wh }); } S.forEach((s, i) => { const ct = st.a === s[0]; if (st.mk) g.text("m" + i, X(s[0]), yc - 24, "▼", { size: 12, c: ct ? "g1" : "soft" }); g.text("l" + i, X(s[0]), yc + 25, String(s[0]), { size: 12, c: ct ? "g1" : "soft", bold: ct }); }); y = yc + 40; if (st.a != null) { const a = X(st.a) - cw / 2, b = Math.min(W - 3, X(e) + cw / 2); g.box("cp", (a + b) / 2, y + 12, b - a - 2, 20, { t: b - a > 66 ? [`thảm ${L0}`, `carpet ${L0}`] : String(L0), size: 12.5, bold: true, c: st.w ? "g2" : "g1", fill: "solid", r: 5 }); } y += 34; if (st.a != null && !st.done) chips("k", [[`phủ: ${k}`, `covered: ${k}`], ...(st.rec != null ? [[`kỷ lục: ${st.rec}`, `record: ${st.rec}`]] : [])], (_, i) => (i ? "g3" : st.w ? "g2" : "g1"), { size: 13.5, h: 27 }); }
    if (st.done) ans([`${out} ô trắng`, `${outE} tile${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
