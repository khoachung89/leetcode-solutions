const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3413, Maximum Coins From K Consecutive Bags. Slide the window and its sum changes at a constant rate until an edge meets the edge of a segment. So the best window starts at a segment's left end or finishes at a segment's right end. Viewers play, pause, step or scrub, switch language, change speed and try random rows of bags.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[9, 12, 3], [2, 4, 2], [6, 7, 5]], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[8, 10, 1], [1, 3, 2], [5, 6, 4]], 4] },
    ex1: { name: ["Một đoạn dài", "One long segment"], input: [[[1, 10, 3]], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let p = r(1, 2); const s = []; for (let q = r(2, 4); q-- && p < 12;) { const e = Math.min(14, p + r(0, 3)); s.push([p, e, r(1, 6)]); p = e + r(1, 3); } return [s.reverse(), r(2, 6)];
  },
  code: [
    ["sắp xếp các đoạn theo vị trí", "sort the segments by position"],
    ["với mỗi đoạn [l, r, c]:   thử cửa sổ l … l + k − 1     (bắt đầu ở mép trái)", "for each segment [l, r, c]:   try the window l … l + k − 1     (starts at a left end)"],
    ["    con trỏ j cộng các đoạn nằm trọn,   đoạn thò ra chỉ tính phần giao", "    pointer j adds whole segments,   a segment sticking out counts only its overlap"],
    ["với mỗi đoạn [l, r, c]:   thử cửa sổ r − k + 1 … r     (kết thúc ở mép phải)", "for each segment [l, r, c]:   try the window r − k + 1 … r     (finishes at a right end)"],
    ["    lật trục số rồi chạy lại đúng hàm trên", "    mirror the line and run the same function again"],
    ["trả về tổng lớn nhất", "return the largest sum"],
  ],

  record([C, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...C].sort((a, b) => a[0] - b[0]), n = S.length, mx = S.at(-1)[1], sm = mx <= 14 && n <= 5, T = []; let answer = 0, B = null; const run = (Z, f, sd) => { let j = 0, cur = 0; Z.forEach(([l, r, c], i) => { const e = l + k - 1; if (j < i) { j = i; cur = 0; } while (j < Z.length && Z[j][1] <= e) { cur += (Z[j][1] - Z[j][0] + 1) * Z[j][2]; j++; } const pt = j < Z.length && Z[j][0] <= e ? (e - Z[j][0] + 1) * Z[j][2] : 0, v = cur + pt, o = answer; const w = sd ? [-e, -l] : [l, e]; if (v > answer) { answer = v; B = w; } if (sm) T.push({ sd, w, v, o, b: answer, p: sd ? r : l }); if (j > i) cur -= (r - l + 1) * c; }); }; run(S, null, 0); run(S.map(([l, r, c]) => [-r, -l, c]).sort((a, b) => a[0] - b[0]), null, 1); const pts = (w) => { const o = []; S.forEach(([l, r, c]) => { const q = Math.min(r, w[1]) - Math.max(l, w[0]) + 1; if (q > 0) o.push([q, c]); }); return o; }, ex = (w, f) => pts(w).map(([q, c]) => `${f(q)} · ${f(c)}`).join(" + ");
    push(0, [`Lấy ${num(k)} túi liên tiếp`, `Take ${numE(k)} consecutive bag${es(k)}`], ["Mỗi ô là một túi, số trong ô là <b>số xu</b>. Ô trống không có gì.", "Each cell is a bag with its <b>number of coins</b>. Blank ones are empty."], {});
    push(0, [`Nhiều nhất: ${num(answer)} xu`, `At most ${numE(answer)} coin${es(answer)}`], [`Cửa sổ từ ${num(B[0])} tới ${num(B[1])}: ${n < 6 ? ex(B, num) + ` = <b>${num(answer)}</b>` : `<b>${num(answer)}</b>`}.`, `The window from ${numE(B[0])} to ${numE(B[1])}: ${n < 6 ? ex(B, numE) + ` = <b>${numE(answer)}</b>` : `<b>${numE(answer)}</b>`}.`], { w: B, ok: true });
    push(1, ["Thử mọi chỗ bắt đầu?", "Try every starting place?"], ["Vị trí lên tới <b>một tỉ</b>, không thử hết được.", "Positions go up to <b>a billion</b>; too many."], {});
    push(1, ["Chỉ bắt đầu ở mép trái các đoạn?", "Only start at left ends?"], ["Chưa đủ. Có khi nên <b>kết thúc đúng ở mép phải</b> một đoạn.", "Not enough. Sometimes it is best to <b>finish exactly at a right end</b>."], {});
    push(2, ["Trượt cửa sổ thì tổng đổi thế nào?", "How does the sum change while sliding?"], ["Mỗi bước: <b>+ ô mới vào, − ô vừa ra</b>. Giữa các mép đoạn mức này không đổi, nên chỗ tốt nhất nằm ở <b>một mép</b>.", "Each step: <b>+ the bag entering, − the bag leaving</b>. Between segment ends this rate is constant, so the best spot is at <b>an end</b>."], { lines: [0] });
    T.forEach((t) => push(2, t.sd ? [`Kết thúc ở ${num(t.w[1])}: ${num(t.v)}`, `Finish at ${numE(t.w[1])}: ${numE(t.v)}`] : [`Bắt đầu ở ${num(t.w[0])}: ${num(t.v)}`, `Start at ${numE(t.w[0])}: ${numE(t.v)}`], [`${ex(t.w, num)} = <b>${num(t.v)}</b>${t.v > t.o ? ". Kỷ lục mới!" : `, không hơn ${num(t.o)}.`}`, `${ex(t.w, numE)} = <b>${numE(t.v)}</b>${t.v > t.o ? ". A new record!" : `, not above ${numE(t.o)}.`}`], { w: t.w, sd: t.sd, b: t.b, lines: t.sd ? [3, 4] : [1, 2] })); if (!sm) push(2, ["Thử hai mép của mỗi đoạn", "Try both ends of each segment"], [`Chỉ có ${num(2 * n)} cửa sổ để xét.`, `Just ${numE(2 * n)} window${es(2 * n)} to check.`], { lines: [1, 2, 3, 4] });
    end([`Nhiều nhất: <b>${num(answer)}</b> xu.`, `The most: <b>${numE(answer)}</b> coin${es(answer)}.`], ["Sắp xếp rồi hai con trỏ: <b>O(n log n)</b>.", "Sort, then two pointers: <b>O(n log n)</b>."], ["Hàm <b>thẳng từng khúc</b>? Chỉ cần xét các điểm gãy.", "A <b>piecewise linear</b> function? Only check the breakpoints."], { w: B, ok: true, lines: [5] });
    return { answer, steps, S, k, mx, sm };
  },

  draw(st, g, { S, k, mx, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(trục số quá dài để vẽ)", "(line too long to draw)"]); else { const a = Array(mx + 1).fill(0), si = Array(mx + 1).fill(-1), co = ["g0", "g1", "g3", "g4"]; S.forEach(([l, r, c], q) => { for (let i = l; i <= r; i++) { a[i] = c; si[i] = q; } }); const c = Math.min(40, (W - 14) / mx), x0 = W / 2 - mx * c / 2, X = (p) => x0 + (p - .5) * c, w = st.w, v = y + 44; if (w) { const l = Math.max(w[0], 1) - .5, r = Math.min(w[1], mx) + .5; g.box("w", x0 + (l + r) / 2 * c - .5 * c, v, (r - l) * c + 5, 54, { t: "", r: 9, ...look(st.ok ? "g2!" : "ink~!"), fill: "none" }); const e = st.sd ? r : l; if (st.sd != null) g.text("wm", x0 + (e - .5) * c + (st.sd ? -c / 2 : c / 2), v - 36, "▼", { size: 14, c: "red" }); }
    for (let p = 1; p <= mx; p++) { const inn = w && p >= w[0] && p <= w[1]; g.box("c" + p, X(p), v, c - 4, 38, { t: a[p] || "", size: 16, bold: true, r: 6, ...look(a[p] ? co[si[p] % 4] + (w ? (inn ? "!" : "-") : "") : w && !inn ? "-" : "") }); g.text("p" + p, X(p), v + 38, p, { size: 12.5, bold: !!inn }); } y = v + 50;
    note("n", st.sd == null ? ["mỗi màu là một đoạn", "each color is one segment"] : st.sd ? ["cửa sổ kết thúc ở mép phải một đoạn", "the window finishes at a right end"] : ["cửa sổ bắt đầu ở mép trái một đoạn", "the window starts at a left end"], { size: 13 }); if (st.b != null && !st.done) chips("z", [[`tốt nhất: ${st.b}`, `best: ${st.b}`]], () => "g4"); }
    if (st.done) ans([`${answer} xu`, `${answer} coin${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
