const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2748, Number of Beautiful Pairs. Walk from left to right and keep a count of the first digits seen so far; each number adds the counts of the digits coprime with its last digit. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[31, 25, 7, 82, 64]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[11, 21, 12]] },
    ex1: { name: ["Toàn số chẵn", "Even digits only"], input: [[2, 4, 68]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 6), () => (r(0, 2) ? r(1, 9) * 10 : r(0, 1) ? r(10, 99) * 10 : 0) + r(1, 9))];
  },
  code: [
    "first = [0] * 10",
    "ans = 0",
    "for x in nums:",
    "    for d in range(1, 10):",
    "        if gcd(d, x % 10) == 1:",
    "            ans += first[d]",
    "    first[int(str(x)[0])] += 1",
    "return ans",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, gcd = (a, b) => (b ? gcd(b, a % b) : a), F = (x) => +String(x)[0], L = (x) => x % 10;
    let answer = 0, rev = 0, ex = null; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { if (gcd(F(A[i]), L(A[j])) === 1) { answer++; if (!ex) ex = [i, j]; } if (gcd(F(A[j]), L(A[i])) === 1) rev++; }
    const pairs = n * (n - 1) / 2;
    push(0, ["Đếm các cặp “đẹp”", "Count the “beautiful” pairs"], ["Lấy <b>chữ số đầu</b> của số đứng trước và <b>chữ số cuối</b> của số đứng sau. Cặp đẹp khi hai chữ số này không có ước chung nào ngoài 1.", "Take the <b>first digit</b> of the earlier number and the <b>last digit</b> of the later one. The pair is beautiful if the two share no divisor except 1."]);
    push(0, [`Có ${answer} cặp đẹp`, `${answer === 1 ? "There is" : "There are"} ${answer} beautiful pair${es(answer)}`], ex ? [`Ví dụ ${A[ex[0]]} và ${A[ex[1]]}: chữ số ${F(A[ex[0]])} và ${L(A[ex[1]])} chỉ có ước chung là 1.`, `For example ${A[ex[0]]} and ${A[ex[1]]}: the digits ${F(A[ex[0]])} and ${L(A[ex[1]])} share only the divisor 1.`] : ["Cặp nào cũng có một ước chung lớn hơn 1.", "Every pair shares a divisor above 1."], { ex });
    push(1, ["Thử từng cặp?", "Try every pair?"], [`Ở đây là ${pairs} cặp, với n số là <b>O(n²)</b>.` + (rev !== answer ? ` Thứ tự cũng quan trọng: lấy nhầm cuối trước, đầu sau thì ra <b>${rev}</b>.` : " Mà nhiều cặp lặp lại đúng hai chữ số đã xét."), `Here that is ${pairs} pair${es(pairs)}; for n numbers it is <b>O(n²)</b>.` + (rev !== answer ? ` Order matters too: swapping first and last digits gives <b>${rev}</b>.` : " And many pairs repeat the same two digits.")]);
    push(1, ["Chỉ có 9 chữ số đầu", "There are only 9 first digits"], ["Đứng ở một số, chỉ cần biết phía trước có <b>bao nhiêu số</b> bắt đầu bằng 1, bằng 2, …, bằng 9. Một bảng 9 ô là đủ.", "Standing at a number, all we need is <b>how many</b> earlier numbers start with 1, with 2, …, with 9. A table of 9 boxes will do."], { cnt: Array(10).fill(0), i: -1 });
    const cnt = Array(10).fill(0); let s = 0;
    A.forEach((x, i) => { const l = L(x), f = F(x), good = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => gcd(d, l) === 1), hit = good.filter((d) => cnt[d]), add = hit.reduce((a, d) => a + cnt[d], 0); s += add;
      push(2, i ? [`${x}: chữ số cuối ${l}, cộng ${add}`, `${x}: last digit ${l}, add ${add}`] : [`${x}: chưa có số nào phía trước`, `${x}: nothing comes before it`], i ? (hit.length ? [`Các ô hợp với ${l} mà khác 0: ${hit.map((d) => `ô ${d}`).join(", ")}. Tổng thành <b>${s}</b>.`, `Non-zero box${hit.length > 1 ? "es" : ""} that fit${hit.length > 1 ? "" : "s"} ${l}: ${hit.join(", ")}. The total becomes <b>${s}</b>.`] : [`Mọi ô hợp với ${l} đều đang là 0. Tổng vẫn là ${s}.`, `Every box that fits ${l} is still 0. The total stays at ${s}.`]) : ["Cả bảng bằng 0 nên cộng 0.", "The whole table is 0, so add 0."], { cnt: [...cnt], i, good, s, look: 1, lines: i ? [2, 3, 4, 5] : [0, 1, 2, 3, 4, 5] });
      cnt[f]++; push(2, [`Ghi chữ số đầu của ${x}: ô ${f}`, `Record the first digit of ${x}: box ${f}`], [`Ô ${f} thành <b>${cnt[f]}</b>${i < n - 1 ? ", để các số sau dùng" : ""}.`, `Box ${f} becomes <b>${cnt[f]}</b>${i < n - 1 ? ", for the numbers to come" : ""}.`], { cnt: [...cnt], i, put: f, s, lines: [6] }); });
    if (s !== answer) throw new Error("table differs from trying every pair");
    end([`<b>${answer}</b> cặp đẹp.`, `<b>${answer}</b> beautiful pair${es(answer)}.`], ["Mỗi số chỉ xem 9 ô: <b>O(9n)</b>, tức O(n).", "Each number looks at only 9 boxes: <b>O(9n)</b>, that is O(n)."], ["Đếm cặp i &lt; j? <b>Đi từ trái sang và đếm những gì đã gặp</b>, theo đúng phần quyết định cặp đó.".replace("&lt;", "<"), "Counting pairs i &lt; j? <b>Go left to right and count what you have seen</b>, grouped by the part that decides.".replace("&lt;", "<")], { cnt: [...cnt], i: n, s, lines: [7] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 2;
    const R = cells("a", A, (x, i) => (st.ex ? (st.ex.includes(i) ? "g2#" : "soft-") : i === st.i ? "g1!" : st.cnt && st.i >= 0 && i < st.i ? "g0" : "line"), { idx: false, h: 40, max: 60 });
    if (st.i >= 0 && st.i < n) { const x = A[st.i]; g.box("dg", Math.max(80, Math.min(W - 80, R.X(st.i))), y + 9, 148, 24, { t: st.look ? g.t(["chữ số cuối: ", "last digit: "]) + x % 10 : g.t(["chữ số đầu: ", "first digit: "]) + String(x)[0], size: 14, bold: true, c: "g1", fill: "tint", ink: "ink" }); y += 32; } else if (st.cnt) y += 32;
    if (st.cnt) { note("tl", ["số lần gặp mỗi chữ số đầu", "how often each first digit was seen"], { size: 13.5 }); table("c", [st.cnt.slice(1)], (v, i, j) => (st.look ? (st.good.includes(j + 1) ? (v ? "g2#" : "g2") : "soft-") : st.put === j + 1 ? "g1#" : v ? "g0" : "line"), { top: [1, 2, 3, 4, 5, 6, 7, 8, 9], max: 44 });
      if (st.look) note("lg", [`xanh ngọc: chữ số chỉ có ước chung 1 với ${A[st.i] % 10}`, `teal: digits sharing only 1 with ${A[st.i] % 10}`], { size: 13, c: "g2" }); else y += 23;
      if (st.s !== undefined && !st.done) note("s", [`tổng = ${st.s}`, `total = ${st.s}`], { size: 15.5, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
