const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2652, Sum Multiples. Add the multiples of 3, of 5 and of 7 with a formula. Numbers divisible by two of them were added twice, so subtract the multiples of 15, 21 and 35, then add back those of 105. Viewers play, pause, step or scrub, switch language, change speed and try random limits up to 42.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [21] },
    ex1: { name: ["Chưa số nào bị trùng", "No overlap yet"], input: [7] },
    ex2: { name: ["Không có bội nào", "No multiple at all"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(8, 42)];
  },
  code: [
    "def multiples(k):",
    "    m = n // k",
    "    return k * m * (m + 1) // 2",
    "return (multiples(3) + multiples(5) + multiples(7)",
    "        - multiples(15) - multiples(21) - multiples(35)",
    "        + multiples(105))",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const f = (k) => { const m = Math.floor(n / k); return k * m * (m + 1) / 2; }, KS = [[3, 1], [5, 1], [7, 1], [15, -1], [21, -1], [35, -1], [105, 1]], answer = KS.reduce((a, [k, s]) => a + s * f(k), 0); let plain = 0; const hit = []; for (let v = 1; v <= n; v++) if (v % 3 === 0 || v % 5 === 0 || v % 7 === 0) { plain += v; hit.push(v); } if (plain !== answer) throw new Error("the formula differs from the direct sum");
    const two = [15, 21, 35].filter((k) => k <= n), raw = f(3) + f(5) + f(7), ls = (a, w) => (a.length > 1 ? a.slice(0, -1).join(", ") + w + a.at(-1) : String(a[0])), dbl = []; for (let v = 1; v <= n; v++) if ([3, 5, 7].filter((k) => v % k === 0).length > 1) dbl.push(v); const few = dbl.length > 4 ? dbl.slice(0, 4).join(", ") + "…" : "";
    const big = n > 60, final = [], cnt = Array(n + 1).fill(0); for (let v = 1; v <= n; v++) final[v] = v % 3 && v % 5 && v % 7 ? 0 : 1;
    push(0, [`Cộng các bội của 3, 5 hoặc 7`, `Add the multiples of 3, 5 or 7`], [`Trong các số từ 1 tới ${num(n)}, lấy những số chia hết cho <b>ít nhất một</b> trong 3, 5, 7.`, `Among the numbers from 1 to ${numE(n)}, take those divisible by <b>at least one</b> of 3, 5 and 7.`], { cnt: big ? [] : [...cnt] });
    push(0, [`Tổng: ${num(answer)}`, `The sum: ${numE(answer)}`], hit.length ? [`Có ${num(hit.length)} số được tính.`, `${numE(hit.length)} number${es(hit.length)} ${hit.length === 1 ? "qualifies" : "qualify"}.`] : ["Chưa có số nào chia hết cho 3, 5 hay 7.", "No number here is divisible by 3, 5 or 7."], { cnt: big ? [] : final, fin: 1 });
    const over = Array(n + 1).fill(0); for (let v = 1; v <= n; v++) over[v] = [3, 5, 7].filter((k) => v % k === 0).length;
    push(1, ["Bẫy: cộng ba tổng lại", "The trap: just add three sums"], dbl.length ? [`Bội của 3, của 5, của 7 cộng lại ra <b>${num(raw)}</b>: thừa. Các số ${few || ls(dbl, " và ")} bị <b>tính hai lần</b>.`.replace(dbl.length === 1 ? "Các số" : "~", "Số"), `The multiples of 3, of 5 and of 7 add up to <b>${numE(raw)}</b>: too much. ${few || ls(dbl, " and ")} ${dbl.length === 1 ? "is" : "are"} <b>counted twice</b>.`] : [`Ở đây ra ${num(raw)}, vẫn đúng. Nhưng từ <b>n = 15</b> trở đi, số 15 chia hết cho cả 3 và 5 sẽ bị tính hai lần.`, `Here that gives ${numE(raw)}, still right. But from <b>n = 15</b> on, 15 is divisible by both 3 and 5 and would be counted twice.`], { cnt: big ? [] : over });
    push(1, ["Duyệt từng số thì sao?", "Why not check every number?"], ["Với n nhỏ thì ổn, nhưng n rất lớn thì quá lâu. Bội của k là k, 2k, …, mk, có <b>công thức</b> k · m(m + 1) / 2.", "Fine for a small n, far too slow for a huge one. The multiples k, 2k, …, mk have a <b>formula</b>: k · m(m + 1) / 2."], { cnt: big ? [] : [...cnt] });
    let s = 0; const skip = []; KS.forEach(([k, sg]) => { const m = Math.floor(n / k), v = f(k); if (!m) { skip.push(k); return; } s += sg * v; for (let q = k; q <= n; q += k) cnt[q] += sg; push(2, [`${sg > 0 ? "Cộng" : "Trừ"} các bội của ${k}: ${sg > 0 ? "+" : "−"}${num(v)}`, `${sg > 0 ? "Add" : "Subtract"} the multiples of ${k}: ${sg > 0 ? "+" : "−"}${numE(v)}`], [`${num(n)} // ${k} = ${num(m)}, nên ${k} × ${num(m)} × ${num(m + 1)} / 2 = ${num(v)}. Tổng: <b>${num(s)}</b>.${k === 105 ? " Bội của 105 đã bị trừ hết, phải cộng lại." : sg < 0 ? ` ${m === 1 ? "Số này" : "Chúng"} đã bị tính hai lần.` : ""}`, `${numE(n)} // ${k} = ${numE(m)}, so ${k} × ${numE(m)} × ${numE(m + 1)} / 2 = ${numE(v)}. Total: <b>${numE(s)}</b>.${k === 105 ? " They had vanished entirely, so add them back." : sg < 0 ? ` ${m === 1 ? "It was" : "They were"} counted twice.` : ""}`], { cnt: big ? [] : [...cnt], k, s, lines: [0, 1, 2, k < 10 ? 3 : k < 100 ? 4 : 5] }); });
    if (skip.length) push(2, [`${skip.length === 7 ? "Mọi tổng đều bằng 0" : "Các tổng còn lại bằng 0"}`, skip.length === 7 ? "Every sum is 0" : skip.length === 1 ? "The last sum is 0" : "The other sums are 0"], [`${ls(skip, " và ")} lớn hơn ${n} nên không có bội nào. Tổng: <b>${num(s)}</b>.`, `${ls(skip, " and ")} ${skip.length === 1 ? "is" : "are"} above ${n}, so there are no multiples. Total: <b>${numE(s)}</b>.`], { cnt: big ? [] : [...cnt], s, lines: [3, 4, 5] });
    end([`Tổng: <b>${num(answer)}</b>.`, `The sum: <b>${numE(answer)}</b>.`], ["Bảy phép tính, n lớn mấy cũng vậy: <b>O(1)</b> thời gian và bộ nhớ.", "Seven small calculations however large n is: <b>O(1)</b> time and memory."], ["“Chia hết cho ít nhất một trong…” là dấu hiệu của <b>bao hàm và loại trừ</b>: cộng từng phần, trừ phần chung, cộng lại phần chung của cả ba.", "“Divisible by at least one of…” points to <b>inclusion and exclusion</b>: add the parts, subtract the overlaps, add back what all three share."], { cnt: big ? [] : final, fin: 1 });
    return { answer, steps, n };
  },

  draw(st, g, { n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n <= 60) { const rows = []; for (let v = 1; v <= n; v += 7) rows.push(Array.from({ length: 7 }, (_, j) => (v + j <= n ? v + j : null))); table("n", rows, (v) => { const c = st.cnt[v], on = st.k && v % st.k === 0 ? "!" : ""; return c > 1 ? "red#" + on : c === 1 ? (st.fin ? "g2#" : "g2" + on) : "line"; }, { max: 46, h: 36 }); }
    y += 4;
    if (!st.fin) { note("k", ["xanh: tính một lần, đỏ: đang bị tính hai lần", "green: counted once, red: counted twice"], { size: 13.5 }); if (st.s !== undefined) note("s", [`tổng tới giờ: ${st.s}`, `total so far: ${st.s}`], { size: 15, bold: true, c: "ink" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
