const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3281, Maximize Score of Numbers in Ranges. To make the smallest gap as large as possible, guess the gap and test it. Placing every pick as far left as allowed is the friendliest choice for the ranges after it, so one sweep answers yes or no. Viewers play, pause, step or scrub, switch language, change speed and try random equal ranges on a line.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 0, 3, 3], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 6, 13, 13], 5] },
    ex1: { name: ["Không có chỗ dịch", "No room to move"], input: [[5, 5, 9], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => r(0, 12)), r(0, 6)];
  },
  code: [
    ["sắp xếp các đoạn,     thấp = 0,     cao = khoảng rộng nhất ÷ (n − 1)", "sort the ranges,     low = 0,     high = widest spread ÷ (n − 1)"],
    ["khi thấp < cao:", "while low < high:"],
    ["    g = ở giữa   (làm tròn lên)", "    g = halfway   (rounded up)"],
    ["    đặt từng số thấp nhất có thể:   max(số trước + g,   đầu đoạn)", "    place each number as low as possible:   max(previous + g,   range start)"],
    ["    có số vượt cuối đoạn:   cao = g − 1", "    some number passes its range end:   high = g − 1"],
    ["    đặt được hết:   thấp = g", "    all of them fit:   low = g"],
    ["trả về thấp", "return low"],
  ],

  record([A, d]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), n = S.length, top = S[n - 1] + d - S[0], sm = top <= 26 && n <= 6, go = (z) => { const P = [S[0]]; for (let i = 1; i < n; i++) { const c = Math.max(P[i - 1] + z, S[i]); P.push(c); if (c > S[i] + d) return [P, i]; } return [P, -1]; }; let lo = 0, hi = Math.floor(top / (n - 1)); const T = []; while (lo < hi) { const m = lo + Math.floor((hi - lo + 1) / 2), [P, f] = go(m); T.push({ lo, hi, m, f, P: sm ? P : [] }); if (f < 0) lo = m; else hi = m - 1; } const answer = lo, PA = sm ? go(answer)[0] : [];
    push(0, ["Chọn trong mỗi đoạn một số", "Pick one number from each range"], ["Muốn hai số gần nhau nhất cũng phải <b>cách nhau càng xa càng tốt</b>.", "We want even the closest two picks to be <b>as far apart as possible</b>."], {});
    push(0, [`Khoảng cách nhỏ nhất lớn tới ${num(answer)}`, `The smallest gap can be ${numE(answer)}`], sm ? [`Ví dụ chọn ${PA.join(", ")}.`, `For example, pick ${PA.join(", ")}.`] : ["Không thể lớn hơn nữa.", "It cannot be any larger."], { P: PA, ok: true });
    push(1, ["Thử mọi cách chọn?", "Try every way to pick?"], ["Có <b>(d + 1)ⁿ</b> cách.", "There are <b>(d + 1)ⁿ</b> ways."], {});
    push(1, ["Lấy hai đầu rồi chia đều?", "Take the ends and space evenly?"], ["Số chia đều có thể <b>rơi ra ngoài đoạn</b> của nó.", "An evenly spaced number may <b>fall outside its range</b>."], {});
    push(2, ["Hỏi ngược: cách nhau g được không?", "Ask instead: is a gap of g possible?"], ["Được với g thì cũng được với số nhỏ hơn, nên <b>tìm nhị phân</b>. Kiểm tra: đặt mỗi số <b>sát trái nhất</b> có thể.", "If g works, smaller works too, so <b>binary search</b>. To test, place each number <b>as far left</b> as allowed."], { lines: [0] });
    T.slice(0, 14).forEach((t) => push(2, [`Thử g = ${num(t.m)}: ${t.f < 0 ? "được" : "không được"}`, `Try g = ${numE(t.m)}: ${t.f < 0 ? "it works" : "it fails"}`], t.f < 0 ? [`Mọi số đều nằm trong đoạn của mình. Tìm tiếp từ <b>${num(t.m)}</b> tới ${num(t.hi)}.`, `Every number stays in its range. Search on from <b>${numE(t.m)}</b> to ${numE(t.hi)}.`] : sm ? [`Số thứ ${num(t.f + 1)} phải là ${num(t.P[t.f])}, vượt cuối đoạn ${num(S[t.f] + d)}. Tìm tiếp từ ${num(t.lo)} tới <b>${num(t.m - 1)}</b>.`, `Number ${numE(t.f + 1)} would be ${numE(t.P[t.f])}, past its range end ${numE(S[t.f] + d)}. Search on from ${numE(t.lo)} to <b>${numE(t.m - 1)}</b>.`] : ["Có số vượt cuối đoạn. Giảm g.", "Some number passes its range end. Lower g."], { ...t, ok: t.f < 0, lines: t.f < 0 ? [1, 2, 3, 5] : [1, 2, 3, 4] }));
    if (!T.length) push(2, ["Chỉ còn một khả năng", "Only one possibility is left"], ["Thấp đã bằng cao.", "Low already equals high."], { P: PA, ok: true, lines: [1] });
    end([`Khoảng cách lớn nhất: <b>${num(answer)}</b>.`, `The largest gap: <b>${numE(answer)}</b>.`], ["Sắp xếp, rồi mỗi lần thử một lượt: <b>O(n log n + n log R)</b>.", "Sort, then one sweep per try: <b>O(n log n + n log R)</b>."], ["“Nhỏ nhất càng lớn càng tốt”? <b>Tìm nhị phân trên đáp án</b>.", "“Make the smallest as large as possible”? <b>Binary search the answer</b>."], { P: PA, ok: true, lines: [6] });
    return { answer, steps, S, d, sm };
  },

  draw(st, g, { S, d, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const spans = (k, list, f = () => "", o = {}) => { const lo = o.lo ?? Math.min(...list.map((s) => s[0])), hi = Math.max(lo + 1, o.hi ?? Math.max(...list.map((s) => s[1]))), pad = o.pad || 20, ww = Math.min(o.w || W - 2 * pad, o.most || 620), x0 = (W - ww) / 2, X = (v) => x0 + (v - lo) / (hi - lo) * ww, h = o.h || 28, top = y, Y = (i) => top + (i + .5) * h; list.forEach(([a, b, t], i) => { const w = Math.max(12, X(b) - X(a)); g.box(k + i, (X(a) + X(b)) / 2, Y(i), w, h - 6, { t: t ?? "", size: 13, bold: true, r: 5, ...look(f(i)) }); }); y = top + list.length * h + 4; const base = y; g.line(k + "ax", x0, base, x0 + ww, base, { c: "line" }); const step = Math.max(1, Math.ceil((hi - lo) / Math.floor(ww / 26))); if (o.ticks !== false) { for (let v = lo; v <= hi; v += step) g.text(k + "t" + v, X(v), base + 11, v, { size: 12.5 }); y = base + 26; } else y += 6; return { X, Y, top, base, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(các đoạn quá dài để vẽ)", "(ranges too long to draw)"]); else { const P = st.P || [], over = Math.max(S.at(-1) + d, ...P), Q = spans("s", S.map((v) => [v, v + d, ""]), (i) => (st.f === i ? "red" : P.length && i < P.length ? "g0" : P.length ? "-" : "g0"), { h: 32, hi: Math.max(over, S.at(-1) + d), lo: S[0], pad: 24 }); P.forEach((v, i) => { if (i) g.line("l" + i, Q.X(P[i - 1]), Q.Y(i - 1), Q.X(v), Q.Y(i), { c: "soft", w: 2, layer: 2 }); }); P.forEach((v, i) => g.box("p" + i, Q.X(v), Q.Y(i), 24, 24, { t: v, size: 13, bold: true, r: 12, layer: 2, ...look(st.f === i ? "red#" : "g2#") }));
    if (st.lo != null) chips("z", [[`thấp: ${st.lo}`, `low: ${st.lo}`], [`g = ${st.m}`, `g = ${st.m}`], [`cao: ${st.hi}`, `high: ${st.hi}`]], (_, i) => (i === 1 ? (st.ok ? "g2!" : "red!") : ""), { size: 14 }); else note("n", P.length ? ["chấm: số được chọn", "dots: the numbers picked"] : ["mỗi thanh là một đoạn, đã sắp xếp", "each bar is a range, sorted"], { size: 13 }); }
    if (st.done) ans([`${answer}`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
