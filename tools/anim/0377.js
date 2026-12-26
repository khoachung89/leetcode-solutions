const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 377, Combination Sum IV. Ask which number comes last. Taking it away leaves a shorter sum whose ordered ways are already counted, so each cell adds up the cells one number back. Viewers play, pause, step or scrub, switch language, change speed and try random two to four numbers and targets from 3 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 4], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], 4] },
    ex1: { name: ["Không đủ nhỏ", "Too large"], input: [[9], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(), n = r(2, 4); while (S.size < n) S.add(r(1, 6)); return [[...S], r(3, 9)];
  },
  code: [
    ["cách[0] = 1,     các ô khác bằng 0", "ways[0] = 1,     all others 0"],
    ["với t từ 1 tới đích:", "for t from 1 to target:"],
    ["    với mỗi số x ≤ t:          (x đứng CUỐI dãy)", "    for each number x ≤ t:          (x comes LAST)"],
    ["        cách[t] += cách[t − x]", "        ways[t] += ways[t − x]"],
    ["trả về cách[đích]", "return ways[target]"],
  ],

  record([A, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const W0 = [1n], S = [], n = A.length, sm = T <= 12 && n <= 6; for (let t = 1; t <= T; t++) { const p = A.filter((x) => x <= t).map((x) => [x, W0[t - x]]); W0.push(p.reduce((a, b) => a + b[1], 0n)); S.push({ t, p: sm ? p.map(([x, w]) => [x, Number(w)]) : [] }); } const answer = Number(W0[T]), w = sm ? W0.map(Number) : [], U = new Array(T + 1).fill(0); U[0] = 1; for (const x of A) for (let s = x; s <= T; s++) U[s] += U[s - x]; const L = []; if (sm && answer <= 9) (function go(s, a) { if (!s) { L.push(a.join("+")); return; } for (const x of A) if (x <= s) go(s - x, [...a, x]); })(T, []);
    push(0, [`Có mấy dãy có tổng ${num(T)}?`, `How many sequences add up to ${numE(T)}?`], [`Dùng các số ${A.slice(0, 8).map(num).join(", ")}, mỗi số <b>bao nhiêu lần cũng được</b>. Khác <b>thứ tự</b> thì tính là hai dãy khác nhau.`, `Use the numbers ${A.slice(0, 8).map(numE).join(", ")}, each <b>as often as you like</b>. A different <b>order</b> counts as a different sequence.`], { k: 0 });
    push(0, answer ? [`Có ${num(answer)} dãy`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`] : ["Không có dãy nào", "There are none"], [L.length ? `${L.join(", ")}.` : answer ? "Quá nhiều để kể hết." : "Không cách nào cộng ra đúng tổng ấy.", L.length ? `${L.join(", ")}.` : answer ? "Too many to list." : "No way gives exactly that sum."], { k: 0, fi: 1 });
    push(1, ["Đếm như bài đổi tiền?", "Count as if making change?"], U[T] !== answer ? [`Đổi tiền không kể thứ tự nên chỉ ra <b>${num(U[T])}</b>, trong khi đáp án là ${num(answer)}. Còn liệt kê từng dãy thì số dãy có thể tới <b>hàng tỉ</b>.`, `Making change ignores order and finds only <b>${numE(U[T])}</b>, while the answer is ${numE(answer)}. And listing every sequence may mean <b>billions</b>.`] : ["Đổi tiền <b>không kể thứ tự</b>, nên thường ra ít hơn (ở đây tình cờ bằng nhau). Còn liệt kê từng dãy thì có thể tới <b>hàng tỉ</b>.", "Making change <b>ignores order</b> and usually finds fewer (here they happen to agree). And listing every sequence may mean <b>billions</b>."], { k: 0 });
    push(2, ["Số đứng cuối dãy là số nào?", "Which number comes last?"], ["Nếu số cuối là x, phần trước là một dãy bất kỳ có tổng <b>t − x</b>. Các x khác nhau cho những dãy khác nhau, nên cứ cộng lại. Tổng 0 có <b>một</b> cách: dãy rỗng.", "If the last one is x, the rest is any sequence with the sum <b>t − x</b>. Different x give different sequences, so just add up. The sum 0 has <b>one</b> way: the empty sequence."], { k: 1, lines: [0] });
    if (sm) S.forEach((s) => push(2, s.p.length ? [`Tổng ${s.t}: ${s.p.map((q) => num(q[1])).join(" + ")}${s.p.length > 1 ? ` = ${num(w[s.t])}` : ""}`, `Sum ${s.t}: ${s.p.map((q) => numE(q[1])).join(" + ")}${s.p.length > 1 ? ` = ${numE(w[s.t])}` : ""}`] : [`Tổng ${s.t}: 0`, `Sum ${s.t}: 0`], s.p.length ? [`Số cuối là ${s.p.map(([x]) => `<b>${x}</b> (còn ${s.t - x})`).join(", ")}.`, `The last one is ${s.p.map(([x]) => `<b>${x}</b> (${s.t - x} left)`).join(", ")}.`] : ["Số nào cũng lớn hơn tổng này.", "Every number is larger than this sum."], { k: s.t + 1, t: s.t, lines: [1, 2, 3] })); else push(2, ["Điền từ nhỏ tới lớn", "Fill from small to large"], [`Bảng có ${num(T + 1)} ô.`, `The table has ${numE(T + 1)} cells.`], { k: 0, lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> dãy.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> sequence${es(answer)}.`], ["Mỗi ô xét mọi số: <b>O(đích · n)</b>.", "Each cell tries every number: <b>O(target · n)</b>."], ["Vòng ngoài theo <b>tổng</b> thì kể thứ tự; vòng ngoài theo <b>số</b> thì không kể (đổi tiền).", "Outer loop over <b>sums</b> counts orders; outer loop over <b>numbers</b> ignores them (coin change)."], { k: T + 1, fi: 1 });
    return { answer, steps, A, T, w, sm, as: num(answer), answer };
  },

  draw(st, g, { A, T, w, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá dài để vẽ)", "(table too long to draw)"]); else { chips("ch", A.map(String), (v, i) => (st.t != null && A[i] <= st.t && !st.fi ? `g${(i % 4) + 1}` : "soft"), { size: 16, h: 32, min: 40 }); const n = T + 1, cw = Math.min(50, (W - 6) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, mx = Math.min(Math.max(...A.filter((x) => x <= T), 1), T), hh = Math.min(74, 18 + mx * 9), yy = y + hh + 18; w.forEach((v, i) => { const on = i < st.k, me = st.t === i && !st.fi; g.box("w" + i, X(i), yy, cw - 5, 36, { t: on ? String(v) : "", size: Math.max(11, Math.min(17, ((cw - 8) / String(v).length) * 1.5)), bold: true, r: 6, c: !on ? "line" : st.fi && i === T ? "g2" : "g0", fill: !on ? "none" : me || (st.fi && i === T) ? "solid" : "tint" }); g.text("i" + i, X(i), yy + 28, String(i), { size: 12.5, c: me ? "g0" : "soft", bold: me }); }); if (st.t != null && !st.fi) A.forEach((x, q) => { if (x <= st.t) g.line("a" + q, X(st.t - x), yy - 20, X(st.t) , yy - 20, { c: `g${(q % 4) + 1}`, w: 2.4, arrow: true, bend: Math.min(hh - 8, 12 + x * 9) }); }); y = yy + 42; note("lg", ["mỗi mũi tên: một số đứng cuối", "each arrow: one number standing last"], { size: 13 }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
