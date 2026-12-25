const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4040, Minimum Operations to Form Subset Sum I. Numbers may be doubled or halved, and a subset must reach an exact sum with the fewest operations. Each number has a short menu of values and prices, and a group knapsack picks at most one dish from each menu. Viewers play, pause, step or scrub, switch language, change speed and try random inputs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 6, 10], 9] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 2], 13] },
    ex1: { name: ["Không thể", "Impossible"], input: [[6, 3], 8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 4), () => r(1, 12)), r(1, 14)];
  },
  code: [
    ["rẻ[0] = 0, các tổng khác = ∞", "cost[0] = 0, other sums = ∞"],
    ["với mỗi số x:", "for each number x:"],
    ["    thực đơn: x·2^a giá a, ⌊x/2^b⌋ giá b (giữ các giá trị 1 … sum)", "    menu: x·2^a costs a, ⌊x/2^b⌋ costs b (keep values 1 … sum)"],
    ["    với mỗi tổng s, mỗi món (v, giá):          # nhiều nhất một món", "    for each sum s, each dish (v, price):          # at most one dish"],
    ["        mới[s] = min(rẻ[s], rẻ[s − v] + giá)", "        new[s] = min(cost[s], cost[s − v] + price)"],
    ["return rẻ[sum]  (∞ thì −1)", "return cost[sum]  (∞ becomes −1)"],
  ],

  record([A, S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, menu = A.map((x) => { const o = []; for (let v = x, c = 0; v <= S; v *= 2, c++) o.push([v, c]); for (let v = x >> 1, c = 1; v; v >>= 1, c++) if (v <= S) o.push([v, c]); return o; }), T = [Array.from({ length: S + 1 }, (_, i) => (i ? Infinity : 0))], pk = []; menu.forEach((o, i) => { const p = T[i], q = [...p], w = []; for (let s = 1; s <= S; s++) for (const [v, c] of o) if (v <= s && p[s - v] + c < q[s]) { q[s] = p[s - v] + c; w[s] = v; } T.push(q); pk.push(w); });
    const answer = T[n][S] === Infinity ? -1 : T[n][S], use = {}; if (answer >= 0) for (let i = n - 1, s = S; i >= 0; i--) { const v = pk[i][s]; if (v !== undefined) { use[i] = v; s -= v; } } const us = Object.entries(use), W1 = answer < 0 ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Ít nhất <b>${answer}</b> phép: ${us.length < 9 ? us.map(([i, v]) => (A[i] === v ? v : `${A[i]} → ${v}`)).join(", ") : "…"}.`, `At least <b>${answer}</b> operation${es(answer)}: ${us.length < 9 ? us.map(([i, v]) => (A[i] === v ? v : `${A[i]} → ${v}`)).join(", ") : "…"}.`];
    push(0, ["Nhân đôi hoặc chia đôi", "Double or halve"], [`Mỗi phép nhân đôi một số, hoặc chia đôi (bỏ phần lẻ). Rồi chọn vài số có tổng <b>đúng bằng ${num(S)}</b>.`, `Each operation doubles a number or halves it (dropping the fraction). Then choose some with a sum of <b>exactly ${numE(S)}</b>.`], {});
    push(0, ["Ít nhất mấy phép?", "What is the fewest?"], W1, { use });
    push(1, ["Vừa nhân vừa chia một số?", "Double and halve the same number?"], ["Nhân rồi chia chỉ quay lại chỗ cũ: x · 2 / 2 = x. Vậy mỗi số hoặc <b>chỉ nhân</b> hoặc <b>chỉ chia</b>.", "Doubling then halving just undoes itself: x · 2 / 2 = x. So each number is <b>only doubled</b> or <b>only halved</b>."], {});
    push(2, ["Mỗi số có một thực đơn ngắn", "Each number has a short menu"], [`Món là <b>giá trị (số phép)</b>. Bỏ món lớn hơn ${num(S)} và món 0. Mỗi số chọn nhiều nhất một món.`, `A dish is <b>value (operations)</b>. Drop dishes above ${numE(S)} and zero. Each number offers at most one dish.`], { menu: true, lines: [2] });
    if (n < 9) { push(2, ["Tổng 0 không tốn gì", "Sum 0 costs nothing"], ["Lập bảng: mỗi tổng tốn ít nhất mấy phép.", "Make a table: the fewest operations for every sum."], { menu: true, t: 0, lines: [0] }); A.forEach((x, i) => { const ch = T[i + 1].map((v, s) => (v < T[i][s] ? s : -1)).filter((s) => s >= 0); push(2, [`Thêm số ${x}`, `Add the number ${x}`], ch.length ? [`Mở ra hoặc làm rẻ hơn các tổng <b>${ch.slice(0, 9).join(", ")}${ch.length > 9 ? "…" : ""}</b>. ${T[i + 1][S] < Infinity ? `Tổng ${S} đang tốn ${T[i + 1][S]}.` : `Tổng ${S} chưa tới được.`}`, `It opens or cheapens the sums <b>${ch.slice(0, 9).join(", ")}${ch.length > 9 ? "…" : ""}</b>. ${T[i + 1][S] < Infinity ? `Sum ${S} now costs ${T[i + 1][S]}.` : `Sum ${S} is not reachable yet.`}`] : ["Không tổng nào rẻ hơn.", "No sum gets cheaper."], { menu: true, t: i + 1, ch, lines: [1, 3, 4] }); }); }
    end(W1, ["100 số × 5.000 tổng × khoảng 12 món: <b>vài triệu</b> phép.", "100 numbers × 5,000 sums × about 12 dishes: <b>a few million</b> steps."], ["Mỗi phần tử có <b>vài phiên bản với giá khác nhau</b>? Đó là bài cái túi theo nhóm.", "Each element comes in <b>several versions with prices</b>? That is a group knapsack."], { use, lines: [5] });
    return { answer, steps, A, S, menu, T, n };
  },

  draw(st, g, { A, S, menu, T, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("cap", [`tổng cần có: ${S}`, `target sum: ${S}`]); if (!st.menu) cells("a", A.map((x, i) => (st.use && i in st.use ? st.use[i] : x)), (v, i) => (st.use ? (i in st.use ? "g2!" : "-") : ""), { idx: false }); if (st.use) { y -= 4; note("un", A.map((x, i) => (i in st.use ? (st.use[i] === x ? x : `${x}→${st.use[i]}`) : "·")).join("   ")); }
    if (st.menu) A.forEach((x, i) => { const cur = st.t === i + 1; note("m" + i, [`món của ${x}`, `menu of ${x}`], { c: cur ? "g1" : "soft", size: 13 }); if (menu[i].length) chips("m" + i + "_", menu[i].map(([v, c]) => `${v} (${c})`), () => (cur ? "g1" : ""), { size: 14, h: 26 }); else chips("m" + i + "_", [["trống", "empty"]], () => "-", { size: 14, h: 26 }); y -= 6; }); y += 4;
    if (st.t !== undefined) { const m = W < 640 ? 8 : 15, rows = []; T[st.t].forEach((v, s) => { if (s % m === 0) rows.push([]); rows.at(-1).push(v === Infinity ? "" : v); }); note("tn", ["số phép ít nhất cho mỗi tổng", "fewest operations for each sum"]); table("t", rows, (v, r, c) => { const s = r * m + c, hot = st.ch && st.ch.includes(s); return v === "" ? "-" : s === S ? "g2!" : hot ? "g1" : ""; }, { side: rows.map((_, r) => `${r * m}…`), sw: 30, h: 30, size: 15 }); }
    if (st.done) ans([`đáp án ${answer < 0 ? "−1" : answer}`, `answer ${answer < 0 ? "−1" : answer}`]);
    g.text("floor", 0, y, "");
  },
};
