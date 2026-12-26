const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3954, Sum of Compatible Numbers in Range I. The distance limit leaves at most 2k + 1 candidates, so go through them all and keep each x that shares no 1 bit with n, that is n AND x equals 0. Viewers play, pause, step or scrub, switch language, change speed and try random small values of n and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 3] },
    ex1: { name: ["Không số nào hợp", "Nothing fits"], input: [5, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 13), r(2, 4)];
  },
  code: [
    "total = 0",
    "for x in range(max(1, n - k), n + k + 1):",
    "    if n & x == 0:",
    "        total += x",
    "return total",
  ],

  record([N, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const lo = Math.max(1, N - K), hi = N + K, X = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), T = []; let t = 0; for (const x of X) { const ok = (N & x) === 0; if (ok) t += x; T.push({ x, ok, t }); }
    const answer = t, all = X.reduce((a, v) => a + v, 0), bits = hi.toString(2).length, bin = (v) => v.toString(2).padStart(bits, "0"); let plain = 0; for (let x = 1; x <= N + K; x++) if (Math.abs(N - x) <= K && ![...bin(x)].some((c, i) => c === "1" && bin(N)[i] === "1")) plain += x; if (plain !== answer) throw new Error("recorded run differs from comparing the bit strings");
    const good = T.filter((q) => q.ok).map((q) => q.x), small = X.length <= 12, ns = (l) => l.length > 9 ? l.slice(0, 8).join(" + ") + " + …" : l.join(" + ");
    push(0, [`Các số cách ${N} không quá ${K}`, `The numbers within ${K} of ${N}`], [`Đó là các số từ ${lo} tới ${hi}. Chỉ cộng số x <b>không có bit 1 nào trùng</b> với ${N}, tức n & x = 0.`.replace("&", "&amp;"), `They run from ${lo} to ${hi}. Add only those x that <b>share no 1 bit</b> with ${N}, that is n &amp; x = 0.`], { k: 0, plain: 1 });
    push(0, [`Đáp án của ví dụ này: ${num(answer)}`, `This example's answer: ${numE(answer)}`], good.length ? [`${good.length > 1 ? `${ns(good)} = <b>${num(answer)}</b>.` : `Chỉ có số <b>${good[0]}</b> hợp.`}`, `${good.length > 1 ? `${ns(good)} = <b>${numE(answer)}</b>.` : `Only <b>${good[0]}</b> fits.`}`] : ["Không số nào hợp, tổng bằng <b>0</b>.", "None of them fits, so the sum is <b>0</b>."], { k: X.length, plain: 1 });
    push(1, ["Cộng hết cả khoảng?", "Add up the whole range?"], [`Được <b>${num(all)}</b>, thừa ${num(all - answer)}. Nhìn số thập phân thì không biết số nào phải bỏ.`, `That gives <b>${numE(all)}</b>, ${numE(all - answer)} too much. The decimal form does not show which ones to leave out.`], { k: 0, plain: 1, trap: 1 });
    push(1, ["Viết ra nhị phân, đặt chồng lên nhau", "Write them in binary, one above the other"], ["Cột nào <b>cả hai đều là 1</b> thì hỏng. Phép AND làm đúng việc này: ra 0 là hợp. Nhiều nhất 2k + 1 số, thử hết cũng nhanh.", "Any column with <b>1 in both</b> breaks it. AND does exactly this check: 0 means it fits. With at most 2k + 1 numbers, trying them all is fast."], { k: 0, n0: 1 });
    push(2, [`Đi từ ${lo} tới ${hi}, tổng bằng 0`, `Go from ${lo} to ${hi}, sum 0`], N - K < 1 ? [`${N} − ${K} = ${String(N - K).replace("-", "−")} nhỏ hơn 1, nên bắt đầu từ <b>1</b>.`, `${N} − ${K} = ${String(N - K).replace("-", "−")} is below 1, so start at <b>1</b>.`] : [`${N} − ${K} = ${lo} và ${N} + ${K} = ${hi}.`, `${N} − ${K} = ${lo} and ${N} + ${K} = ${hi}.`], { k: 0, n0: 1, run: 1, lines: [0, 1] });
    if (small) T.forEach((q, i) => { const a = N & q.x; push(2, q.ok ? [`${q.x} hợp: tổng ${q.t}`, `${q.x} fits: sum ${q.t}`] : [`${q.x} trùng bit: bỏ`, `${q.x} shares a bit: leave it out`], q.ok ? [`${N} AND ${q.x} = 0. Tổng: ${q.t - q.x} + ${q.x} = <b>${q.t}</b>.`, `${N} AND ${q.x} = 0. Sum: ${q.t - q.x} + ${q.x} = <b>${q.t}</b>.`] : [`${N} AND ${q.x} = <b>${a}</b>, khác 0. Tổng vẫn là ${q.t}.`, `${N} AND ${q.x} = <b>${a}</b>, not 0. The sum stays ${q.t}.`], { k: i + 1, run: 1, now: 1, n0: 1, lines: q.ok ? [1, 2, 3] : [1, 2] }); }); else push(2, ["Thử hết các số trong khoảng", "Try every number in the range"], [`Tổng là ${num(answer)}.`, `The sum is ${numE(answer)}.`], { k: X.length, lines: [1, 2, 3] });
    end([`Tổng các số hợp: <b>${num(answer)}</b>.`, `The sum of the numbers that fit: <b>${numE(answer)}</b>.`], ["Tối đa 2k + 1 số, mỗi số một phép AND: <b>O(k)</b>.", "At most 2k + 1 numbers, one AND for each: <b>O(k)</b>."], ["Hỏi hai số có <b>bit 1 chung</b> không thì dùng AND. Và nhìn giới hạn trước: n, k ≤ 100 thì thử hết là đủ.", "To ask whether two numbers <b>share a 1 bit</b>, use AND. And check the limits first: with n, k ≤ 100, trying everything is enough."], { k: X.length, plain: 1, lines: [4] });
    return { answer, steps, N, X, T, bits, small, all };
  },

  draw(st, g, { N, X, T, bits, small, all, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const bin = (v) => [...v.toString(2).padStart(bits, "0")], q = st.now ? T[st.k - 1] : null;
    note("cap", [`các số được xét (n = ${N})`, `the numbers to try (n = ${N})`], { size: 14 });
    if (small) chips("x", X.map(String), (v, i) => (st.trap ? "red" : st.now && i === st.k - 1 ? "g1#" : i < st.k ? (T[i].ok ? "g2#" : "line-") : "g0"), { min: 34, h: 34, size: 17 });
    y += 4;
    if (st.trap) note("all", [`cộng hết: ${all}`, `all added: ${all}`], { size: 17, bold: true, c: "red" });
    if (st.n0) {
      const e = q ? N & q.x : 0, rows = [bin(N), q ? bin(q.x) : bin(0).map(() => ""), q ? bin(e) : bin(0).map(() => "")];
      table("b", rows, (v, i, j) => { const both = q && rows[2][j] === "1"; if (i && !q) return "line~"; if (i === 2) return both ? "red#" : "g2"; return both ? "red" : v === "1" ? (i ? "g1" : "g0") : "line"; }, { top: bin(0).map((_, j) => 2 ** (bits - 1 - j)), side: [`n = ${N}`, q ? `x = ${q.x}` : "x", "n AND x"], sw: 66, max: 48, h: 40, size: 19 });
      y += 4;
      if (st.run) note("s", [`tổng: ${st.k ? T[st.k - 1].t : 0}`, `sum: ${st.k ? T[st.k - 1].t : 0}`], { size: 16, bold: true, c: "g2" });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
