const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2843, Count Symmetric Integers. Try every number in the range, skip the ones with an odd number of digits, and compare the digit sum of the first half with that of the second half. Viewers play, pause, step or scrub, switch language, change speed and try random short ranges of two- or four-digit numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1200, 1230] },
    ex1: { name: ["Số có hai chữ số", "Two-digit numbers"], input: [10, 40] },
    ex2: { name: ["Số chữ số lẻ", "An odd number of digits"], input: [100, 114] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(0, 2) ? r(1000, 3000) : r(10, 75); return [a, a + r(9, 24)];
  },
  code: [
    "count = 0",
    "for x in range(low, high + 1):",
    "    s = str(x)",
    "    half = len(s) // 2",
    "    if len(s) % 2 == 0:",
    "        if digit_sum(s[:half]) == digit_sum(s[half:]):",
    "            count += 1",
    "return count",
  ],

  record([lo, hi]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ds = (t) => [...t].reduce((a, d) => a + +d, 0), odd = (x) => String(x).length % 2 === 1, sym = (x) => { const s = String(x), h = s.length / 2; return !odd(x) && ds(s.slice(0, h)) === ds(s.slice(h)); }, all = []; for (let x = lo; x <= hi; x++) all.push(x);
    let brute = 0, twin = 0; for (const x of all) { let a = 0, b = 0, l = 0, t = x; while (t) { l++; t = Math.floor(t / 10); } t = x; for (let i = 0; i < l; i++) { if (i < l / 2) b += t % 10; else a += t % 10; t = Math.floor(t / 10); } if (l % 2 === 0 && a === b) brute++; const s = String(x); if (l % 2 === 0 && s.slice(0, l / 2) === s.slice(l / 2)) twin++; }
    const good = all.filter(sym), n = all.length, per = 5, S = (a) => [...a].join(" + "), show = good.slice(0, 8).join(", ") + (good.length > 8 ? ", …" : ""), miss = good.find((x) => { const s = String(x); return s.slice(0, s.length / 2) !== s.slice(s.length / 2); });
    push(0, ["Hai nửa có tổng chữ số bằng nhau", "Both halves have the same digit sum"], [`Đếm các số từ <b>${lo}</b> đến <b>${hi}</b> có số chữ số chẵn, và tổng các chữ số nửa đầu bằng tổng nửa sau.`, `Count the numbers from <b>${lo}</b> to <b>${hi}</b> that have an even number of digits, with the first half and the second half adding up to the same sum.`], { u: 0 });
    push(0, [`Đáp án: ${brute} số`, `The answer: ${brute} number${es(brute)}`], brute ? [`Đó là ${show}.`, brute === 1 ? `It is ${show}.` : `They are ${show}.`] : ["Không số nào thỏa.", "No number qualifies."], { u: n, all: 1 });
    push(1, ["Chỉ tìm số có hai nửa giống hệt?", "Look only for two identical halves?"], twin !== brute ? [`Cách đó chỉ được <b>${twin}</b> số. Ví dụ ${miss} có hai nửa khác nhau nhưng <b>tổng chữ số vẫn bằng nhau</b>.`, `That finds only <b>${twin}</b>. For example, ${miss} has two different halves, yet <b>their digit sums are equal</b>.`] : [`Ở đây kết quả vẫn là ${brute}, nhưng với bốn chữ số thì sai: 1203 có 1 + 2 = 0 + 3 dù hai nửa <b>khác nhau</b>.`, `Here the result is still ${brute}, but it fails with four digits: 1203 has 1 + 2 = 0 + 3 although its halves <b>differ</b>.`], { u: 0, f: twin !== brute ? miss : undefined });
    push(1, ["Cứ thử từng số", "Simply try every number"], ["Giới hạn chỉ tới <b>10.000</b>, mỗi số vài chữ số. Thử hết còn chưa tới 100.000 phép tính, không cần công thức cầu kỳ.", "The limit is only <b>10,000</b>, with a few digits each. Trying them all takes fewer than 100,000 operations, so nothing clever is needed."], { u: 0 });
    push(2, ["Bắt đầu đếm từ 0", "Start counting from 0"], ["Mỗi bước trong hình xét một hàng năm số.", "Each step here handles one row of five numbers."], { u: 0, cnt: 0, lines: [0] });
    let answer = 0; for (let q = 0; q < n; q += per) { const row = all.slice(q, q + per), hit = row.filter(sym), f = hit[0] ?? row.find((x) => !odd(x)) ?? row[0], s = String(f), h = Math.floor(s.length / 2); answer += hit.length; if (steps.length > 60) continue; const A = s.slice(0, h), B = s.slice(h), a = ds(A), b = ds(B), eq = (t, v) => (t.length > 1 ? `${S(t)} = ${v}` : `${v}`), rg = row.length > 1 ? `${row[0]}–${row.at(-1)}` : `${row[0]}`;
    push(2, hit.length ? [`${rg}: có ${hit.join(", ")}`, `${rg}: found ${hit.join(", ")}`] : row.every(odd) ? [`${rg}: số chữ số lẻ`, `${rg}: an odd number of digits`] : [`${rg}: không có số nào`, `${rg}: none`], hit.length ? [`${f}: nửa đầu ${eq(A, a)}, nửa sau ${eq(B, b)}. Đã đếm được <b>${answer}</b>.`, `${f}: first half ${eq(A, a)}, second half ${eq(B, b)}. The count is now <b>${answer}</b>.`] : row.every(odd) ? [`${f} có ${s.length} chữ số, không chia đôi được. Bỏ qua.`, `${f} has ${s.length} digit${es(s.length)} and cannot be halved. Skip.`] : [`Ví dụ ${f}: nửa đầu ${eq(A, a)}, nửa sau ${eq(B, b)}, khác nhau.`, `For example ${f}: first half ${eq(A, a)}, second half ${eq(B, b)}, not equal.`], { u: q + row.length, from: q, f, cnt: answer, lines: hit.length ? [1, 2, 3, 4, 5, 6] : row.every(odd) ? [1, 2, 3, 4] : [1, 2, 3, 4, 5] }); }
    if (answer !== brute) throw new Error("recorded run differs from the arithmetic count");
    end(answer ? [`<b>${answer}</b> số: ${show}.`, `<b>${answer}</b> number${es(answer)}: ${show}.`] : ["Không số nào: <b>0</b>.", "None at all: <b>0</b>."], ["Mỗi số xem vài chữ số: <b>O(n)</b> với n là số lượng số trong đoạn.", "A few digits per number: <b>O(n)</b>, where n is how many numbers are in the range."], ["Nhìn <b>giới hạn</b> trước. Tới 10.000 thì cứ thử hết; tới 10¹⁸ mới cần quy hoạch động theo chữ số.", "Look at the <b>limits</b> first. Up to 10,000, just try everything; only at 10¹⁸ would you need digit dynamic programming."], { u: n, all: 1, cnt: answer, lines: [7] });
    return { answer, steps, all, n, good };
  },

  draw(st, g, { all, n, good, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const rows = []; for (let q = 0; q < n; q += 5) rows.push(all.slice(q, q + 5).map(String)); while (rows.at(-1).length < 5) rows.at(-1).push(null);
    table("t", rows, (v, i, j) => { const q = i * 5 + j, G = good.includes(+v), cur = st.from !== undefined && q >= st.from && q < st.u; return q < st.u && G ? "g2#" : +v === st.f && st.cnt === undefined ? "g1#" : cur ? "g1" : q < st.u ? "line-" : "g0"; }, { max: 62, h: 29, size: 15 });
    y += 6; const F = st.f === undefined ? null : String(st.f);
    if (F) { const m = F.length, h = Math.floor(m / 2), c = 34, od = m % 2, X = (i) => W / 2 + (i - (m - 1) / 2) * c + (od ? 0 : i < h ? -26 : 26), sm = (t) => [...t].reduce((a, d) => a + +d, 0), a = sm(F.slice(0, h)), b = sm(F.slice(h)); [...F].forEach((d, i) => g.box("f" + i, X(i), y + 17, c - 4, 30, { t: d, size: 17, bold: true, r: 6, ...look(od ? "line" : i < h ? "g0" : "g3") })); if (!od) { g.text("eq", W / 2, y + 17, a === b ? "=" : "≠", { size: 20, bold: true, c: a === b ? "g2" : "red" }); g.text("sa", (X(0) + X(h - 1)) / 2, y + 44, g.t(["tổng ", "sum "]) + a, { size: 14, bold: true, c: "g0" }); g.text("sb", (X(h) + X(m - 1)) / 2, y + 44, g.t(["tổng ", "sum "]) + b, { size: 14, bold: true, c: "g3" }); } } y += st.all ? 0 : 58;
    note("c", st.cnt === undefined ? [" ", " "] : [`đã đếm: ${st.cnt}`, `counted: ${st.cnt}`], { size: 16, bold: true, c: "ink" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
