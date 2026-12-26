const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3162, Find the Number of Good Pairs I. With at most 50 numbers on each side, checking every pair is the right answer. The divisor is the product of nums2[j] and k, not each of them on its own. Viewers play, pause, step or scrub, switch language, change speed and try random small arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 8, 18, 5], [1, 4, 3], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 4], [1, 3, 4], 1] },
    ex1: { name: ["Không cặp nào", "No pair at all"], input: [[5, 7], [4, 6], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => r(1, 5) * r(1, 10)), arr(r(2, 4), () => r(1, 6)), r(1, 4)];
  },
  code: [
    "pairs = 0",
    "for a in nums1:",
    "    for b in nums2:",
    "        if a % (b * k) == 0:",
    "            pairs += 1",
    "return pairs",
  ],

  record([A, B, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = B.length, D = B.map((b) => b * k), G = A.map((a) => D.map((d) => a % d === 0)); let answer = 0, plain = 0, bad = 0, ex = null; D.forEach((d, j) => A.forEach((a, i) => { let v = d; while (v < a) v += d; if (v === a) plain++; else if (a % B[j] === 0 && a % k === 0) { bad++; if (!ex || (ex[1] === k && B[j] !== k)) ex = [a, B[j], d, i, j]; } }));
    push(0, [`Cặp nào có a chia hết cho b × ${k}?`, `Which a are divisible by b × ${k}?`], [`Cặp (a, b) là <b>tốt</b> khi a chia hết cho <b>b × ${k}</b>. Mỗi hàng là một a, mỗi cột là một b.`, `A pair (a, b) is <b>good</b> when a is divisible by <b>b × ${k}</b>. Each row is an a, each column a b.`], { t: 0, d: 0, i: -1 });
    push(0, plain ? [`Có ${plain} cặp tốt`, `There ${plain === 1 ? "is 1 good pair" : `are ${plain} good pairs`}`] : ["Không có cặp tốt nào", "There are no good pairs"], ["Mỗi ô ✓ là một cặp chia hết, ô khác ghi <b>số dư</b>.", "Each ✓ is a pair that divides evenly; the others show the <b>remainder</b>."], { t: n, d: 1, i: -1 });
    push(1, ["Xét riêng b rồi xét riêng k?", "Test b and k separately?"], ex ? [`${ex[0]} chia hết cho ${ex[1] === k ? k : `${ex[1]} và cho ${k}`}, nhưng <b>không</b> chia hết cho ${ex[1]} × ${k} = <b>${ex[2]}</b>. Xét riêng sẽ đếm thừa ${bad} cặp.`, `${ex[0]} is divisible by ${ex[1] === k ? k : `${ex[1]} and by ${k}`}, but <b>not</b> by ${ex[1]} × ${k} = <b>${ex[2]}</b>. Separate tests count ${bad} too many.`] : ["Chẳng hạn 6 chia hết cho 2 và cho 6, nhưng <b>không</b> chia hết cho 2 × 6 = 12. Phải xét <b>cả tích</b>.", "For example 6 is divisible by 2 and by 6, but <b>not</b> by 2 × 6 = 12. Test the <b>product</b>."], ex ? { t: 0, d: 1, i: -1, ex: [ex[3], ex[4]] } : { t: 0, d: 1, i: -1 });
    push(1, ["Có cần tối ưu không?", "Does it need to be faster?"], [`Tối đa 50 × 50 = <b>2.500</b> cặp, máy làm trong chớp mắt. Cứ thử hết, <b>càng đơn giản càng ít lỗi</b>.`, `At most 50 × 50 = <b>2,500</b> pairs, done in an instant. Try them all: <b>simple code has fewer bugs</b>.`], { t: 0, d: 1, i: -1 });
    A.forEach((a, i) => { const hit = D.filter((d) => a % d === 0), c = hit.length; answer += c; push(2, [`a = ${a}: ${c ? `${c} cặp tốt` : "không cặp nào"}`, `a = ${a}: ${c ? `${c} good pair${es(c)}` : "no good pair"}`], [`${c ? `Chia hết cho ${hit.join(", ")}.` : `Không chia hết cho số nào trong ${D.join(", ")}.`} Tổng cộng <b>${answer}</b>.`, `${c ? `Divisible by ${hit.join(", ")}.` : `Not divisible by any of ${D.join(", ")}.`} <b>${answer}</b> so far.`], { t: i + 1, d: 1, i, p: answer, lines: c ? [1, 2, 3, 4] : [1, 2, 3] }); });
    if (answer !== plain) throw new Error("differs from walking the multiples");
    end([`Số cặp tốt: <b>${num(answer)}</b>.`, `Good pairs: <b>${numE(answer)}</b>.`], ["Một phép chia cho mỗi cặp: <b>O(n × m)</b>, bộ nhớ O(1).", "One division per pair: <b>O(n × m)</b>, O(1) memory."], ["<b>Đọc giới hạn trước</b> khi tối ưu. Mảng tới 100.000 số như bài 3164 mới cần đếm theo bội số.", "<b>Read the limits first</b>. Only with 100,000 numbers, as in 3164, do you need to count by multiples."], { t: n, d: 1, i: -1, lines: [5] });
    return { answer, steps, A, B, k, D, n, m };
  },

  draw(st, g, { A, B, k, D, n, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 8 || m > 6) note("b", ["(bảng lớn)", "(large table)"]); else {
    y += 6; const rows = [[null, ...D.map((d, j) => (st.d ? d : B[j]))], ...A.map((a, i) => [a, ...D.map((d) => (i < st.t || (st.ex && st.ex[0] === i && D[st.ex[1]] === d) ? (a % d ? a % d : "✓") : ""))])];
    table("t", rows, (v, i, j) => (i === 0 ? "g3" : j === 0 ? (i - 1 === st.i ? "g1#" : "g0") : st.ex && st.ex[0] === i - 1 && st.ex[1] === j - 1 ? "red#" : v === "✓" ? (i - 1 === st.i || st.done ? "g2#" : "g2") : i - 1 === st.i ? "g1" : "line"), { top: ["", ...B.map((b) => (st.d ? b + " × " + k : "b"))], max: 60, h: 38 });
    note("lg", [`tím: ${st.d ? "b × " + k : "b"} · xanh dương: a`, `purple: ${st.d ? "b × " + k : "b"} · blue: a`], { size: 13 });
    note("l2", st.t || st.ex ? ["✓ chia hết, số là phần dư", "✓ divides, a number is the remainder"] : " ", { size: 13 });
    if (st.p !== undefined) note("p", [`số cặp tốt: ${st.p}`, `good pairs: ${st.p}`], { size: 16, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
