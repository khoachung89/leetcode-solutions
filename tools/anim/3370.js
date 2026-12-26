const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3370, Smallest Number With All Set Bits. Numbers made only of ones are 1, 3, 7, 15 and so on. Each comes from the one before by doubling and adding 1, so climb until n is reached. Viewers play, pause, step or scrub, switch language, change speed and try random values of n from 1 to 200.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [18] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10] },
    ex1: { name: ["Đã toàn bit 1", "All ones already"], input: [7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 200)];
  },
  code: [
    "x = 1",
    "while x < n:",
    "    x = x * 2 + 1",
    "return x",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let x = 1; const S = [1]; while (x < N) { x = x * 2 + 1; S.push(x); } const answer = x; let plain = N; while (plain & (plain + 1)) plain++; if (plain !== answer) throw new Error("climbing differs from trying every number");
    const tries = answer - N + 1, low = (answer - 1) / 2, bn = N.toString(2), nearer = N !== answer && low > 0 && N - low < answer - N;
    push(0, ["Tìm số có toàn bit 1", "Find a number whose bits are all 1"], [`${num(N)} viết trong hệ nhị phân là <b>${bn}</b>. Cần số <b>nhỏ nhất, không nhỏ hơn ${num(N)}</b>, mà mọi bit đều là 1.`, `${numE(N)} in binary is <b>${bn}</b>. We want the <b>smallest number, at least ${numE(N)}</b>, whose bits are all 1.`], {});
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], [N === answer ? `Bản thân ${num(N)} đã toàn bit 1.` : `${num(answer)} viết là <b>${answer.toString(2)}</b>.`, N === answer ? `${numE(N)} itself is all ones.` : `${numE(answer)} is written <b>${answer.toString(2)}</b>.`], { x: answer });
    push(1, N === answer ? ["Thử từng số thì sao?", "What about trying each number?"] : [`Thử từng số: mất ${num(tries)} lần`, `Trying each number takes ${numE(tries)} tries`], N === answer ? ["Lần này trúng ngay, nhưng nếu n lớn hơn 1 đơn vị thì phải thử <b>rất nhiều số</b> mới tới số kế tiếp.", "This time it hits at once, but with n just 1 larger it would try <b>many numbers</b> before the next one."] : [`Từ ${num(N)}, ${num(N + 1)}, … đến ${num(answer)}. ${nearer ? `Còn ${num(low)} tuy gần hơn nhưng <b>nhỏ hơn ${num(N)}</b>, không được nhận.` : "Phần lớn các số đó chắc chắn không phải toàn bit 1."}`, `From ${numE(N)}, ${numE(N + 1)}, … up to ${numE(answer)}. ${nearer ? `And ${numE(low)}, though closer, is <b>below ${numE(N)}</b>, so it does not count.` : "Most of those numbers clearly are not all ones."}`], N !== answer && nearer ? { x: low, bad: 1 } : {});
    push(1, ["Thêm một bit 1 vào cuối", "Append one more 1"], ["Các số toàn bit 1 rất thưa: 1, 3, 7, 15, 31, … Từ số này sang số kế: dịch trái một bit rồi thêm 1, tức <b>x × 2 + 1</b>.", "All-ones numbers are rare: 1, 3, 7, 15, 31, … To get the next: shift left by one bit and add 1, that is <b>x × 2 + 1</b>."], {});
    S.forEach((v, i) => push(2, i ? [`${num(S[i - 1])} × 2 + 1 = ${num(v)}`, `${numE(S[i - 1])} × 2 + 1 = ${numE(v)}`] : ["Bắt đầu từ x = 1", "Start at x = 1"], v < N ? [`${num(v)} < ${num(N)}: chưa tới, đi tiếp.`, `${numE(v)} < ${numE(N)}: not there yet, go on.`] : [`${num(v)} ≥ ${num(N)}: <b>dừng</b>. Các số toàn bit 1 trước đó đều nhỏ hơn n.`, `${numE(v)} ≥ ${numE(N)}: <b>stop</b>. Every earlier all-ones number is below n.`], { x: v, chain: i + 1, ok: v >= N, lines: i ? [1, 2] : [0, 1] }));
    end([`Số cần tìm: <b>${num(answer)}</b>.`, `The number is <b>${numE(answer)}</b>.`], [`Mỗi bước thêm một bit, ở đây ${S.length} số: <b>O(log n)</b>.`, `Each step adds one bit, here ${S.length} number${es(S.length)}: <b>O(log n)</b>.`], ["Số có b bit toàn 1 là <b>2ᵇ − 1</b>. Đáp án chính là số đó với b bằng <b>số bit của n</b>.", "The number with b ones is <b>2ᵇ − 1</b>. The answer is that number with b equal to <b>the bit length of n</b>."], { x: answer, chain: S.length, ok: true, lines: [3] });
    return { answer, steps, N, S };
  },

  draw(st, g, { N, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const b = answer.toString(2).length, bits = (v) => { const s = v.toString(2); return Array.from({ length: b }, (_, i) => (i < b - s.length ? "" : s[i - b + s.length])); };
    const rows = [bits(N)]; if (st.x) rows.push(bits(st.x)); const col = st.bad ? "red" : st.ok || st.chain === undefined ? "g2" : "g1";
    table("t", rows, (v, i, j) => (v === "" ? "line~-" : i ? col + (st.chain > 1 && !st.done && j === b - 1 ? "!" : "") : v === "1" ? "g0#" : "g0"), { top: Array.from({ length: b }, (_, j) => 2 ** (b - 1 - j)), side: ["n = " + N, "x = " + st.x], sw: 66, h: 42, max: 48 });
    if (st.chain) { note("lc", ["các số toàn bit 1 đã thử", "all-ones numbers tried"], { size: 13, c: "soft" }); chips("c", S.slice(0, st.chain), (v, i) => (i === st.chain - 1 ? col + "#" : "line"), { min: 36 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
