const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4111, Count Consistent Subarrays I. Fix the left end and stretch the right end: the running AND and the running minimum each take one operation, and the subarray counts when they agree. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 2 to 5 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 2, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 3, 1, 2]] },
    ex1: { name: ["Toàn số giống nhau", "All the same"], input: [[1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 5), () => r(0, 7))];
  },
  code: [
    "count = 0",
    "for l in range(n):",
    "    a = m = nums[l]",
    "    for r in range(l, n):",
    "        a &= nums[r]",
    "        m = min(m, nums[r])",
    "        if a == m:",
    "            count += 1",
    "return count",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 7, S = [], bits = Math.max(1, Math.max(...A).toString(2).length), bin = (x) => x.toString(2).padStart(bits, "0"); let answer = 0, early = 0, plain = 0;
    for (let i = 0; i < n; i++) { let a = A[i], m = A[i], alive = true; for (let j = i; j < n; j++) { a &= A[j]; m = Math.min(m, A[j]); const ok = a === m; answer += ok; alive = alive && ok; early += alive; S.push({ i, j, a, m, ok, c: answer }); } }
    for (let i = 0; i < n; i++) for (let j = i; j < n; j++) { const p = A.slice(i, j + 1), lo = Math.min(...p); plain += p.every((v) => (v & lo) === lo); } if (plain !== answer) throw new Error("recorded run differs from the bit subset count");
    const T = S.length, f = S.find((s, x) => s.ok && S.slice(0, x).some((q) => q.i === s.i && !q.ok)), ls = (s) => A.slice(s.i, s.j + 1).join(", ");
    push(0, ["Đoạn nào có AND bằng số nhỏ nhất?", "Which subarrays have AND equal to minimum?"], ["Lấy <b>AND từng bit</b> của cả đoạn (bit nào cũng 1 ở mọi số thì mới giữ 1). Đếm các đoạn mà kết quả đúng bằng <b>số nhỏ nhất</b> của đoạn.", "Take the <b>bitwise AND</b> of a whole subarray (a bit stays 1 only if every number has it). Count the subarrays where that equals <b>the smallest number</b>."], { f: 0 });
    push(0, [`${num(answer)} trong ${num(T)} đoạn thỏa mãn`, `${numE(answer)} of ${numE(T)} subarrays qualify`], ["Mỗi ô là một đoạn: <b>hàng</b> là chỗ bắt đầu, <b>cột</b> là chỗ kết thúc.", "Each square is one subarray: the <b>row</b> is its start, the <b>column</b> its end."], { f: T });
    push(1, f && early !== answer ? [`Dừng ở lần hỏng đầu tiên thì chỉ được ${num(early)}`, `Stopping at the first failure gives only ${numE(early)}`] : ["Đoạn hỏng vẫn có thể tốt trở lại", "A failing subarray can recover"], f && sm ? [`Từ chỗ ${f.i}, có đoạn ngắn hơn đã hỏng, nhưng kéo tới <b>[${ls(f)}]</b> thì AND = nhỏ nhất = ${f.m}, lại đúng. <b>Không được dừng sớm</b>.`, `From index ${f.i} a shorter one already failed, yet <b>[${ls(f)}]</b> has AND = minimum = ${f.m} and is fine again. <b>Do not stop early</b>.`] : ["Ví dụ [6, 3] có AND 2, nhỏ nhất 3: hỏng. Thêm 2 vào thì cả hai đều là 2: đúng. <b>Không được dừng sớm</b>.", "For example, [6, 3] has AND 2 and minimum 3: it fails. Add a 2 and both are 2: fine. <b>Do not stop early</b>."], f && sm ? { f: 0, i: f.i, j: f.j, a: f.a, m: f.m, ok: true } : { f: 0 });
    push(1, ["Thêm một số, cập nhật hai biến", "One more number, two updates"], ["Tính lại từ đầu cho từng đoạn là <b>O(n³)</b>. Giữ chỗ bắt đầu, kéo dài sang phải: chỉ cần <b>AND thêm số mới</b> và so số mới với <b>số nhỏ nhất đang có</b>.", "Starting over for each subarray is <b>O(n³)</b>. Keep the start and stretch right: just <b>AND in the new number</b> and compare it with <b>the current minimum</b>."], { f: 0, lines: [0] });
    S.forEach((s, x) => push(2, [`AND ${s.a}, nhỏ nhất ${s.m}: ${s.ok ? "đếm" : "không"}`, `AND ${s.a}, minimum ${s.m}: ${s.ok ? "count it" : "no"}`], s.i === s.j ? [`Bắt đầu từ chỗ ${s.i}. Đoạn một số thì <b>luôn đúng</b>.`, `Start at index ${s.i}. A single number <b>always works</b>.`] : [`Thêm ${A[s.j]}: ${bin(S[x - 1].a)} AND ${bin(A[s.j])} = <b>${bin(s.a)}</b>.`, `Add ${A[s.j]}: ${bin(S[x - 1].a)} AND ${bin(A[s.j])} = <b>${bin(s.a)}</b>.`], { ...s, on: 1, f: x + 1, lines: (s.i === s.j ? [1, 2, 6] : [3, 4, 5, 6]).concat(s.ok ? 7 : []), calc: [{ c: "g2", t: [`đã đếm <strong>${s.c}</strong>`, `counted <strong>${s.c}</strong>`] }] }));
    end([`Có <b>${num(answer)}</b> đoạn thỏa mãn.`, `<b>${numE(answer)}</b> subarray${es(answer)} qualif${answer === 1 ? "ies" : "y"}.`], ["Mỗi đoạn tốn một bước: <b>O(n²)</b>.", "One step per subarray: <b>O(n²)</b>."], ["AND <b>không bao giờ lớn hơn</b> số nhỏ nhất. Hai bên bằng nhau khi mọi bit của số nhỏ nhất có trong <b>mọi số</b> của đoạn.", "AND is <b>never larger</b> than the minimum. They are equal when every bit of the minimum is in <b>all the numbers</b>."], { f: T, lines: [8] });
    return { answer, steps, A, sm, marks: S.map((s) => ({ i: s.i, j: s.j, ok: s.ok })), B: A.map(bin), bin: [...new Set(S.flatMap((s) => [s.a, s.m]))].map((v) => [v, bin(v)]) };
  },

  draw(st, g, { A, sm, marks, B, bin, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
    y += 4; const two = (v) => bin.find((x) => x[0] === v)[1], inW = (i) => i >= st.i && i <= st.j, R = cells("a", A.map(String), (v, i) => (st.i === undefined ? "g0" : inW(i) ? (i === st.j ? "g1#" : "g1") : "line"), { max: 58, h: 36, idx: false });
    B.forEach((s, i) => g.text("bi" + i, R.X(i), y + 5, s, { size: 14, bold: true, dim: st.i !== undefined && !inW(i) })); y += 22;
    if (st.i !== undefined) { const c = st.ok ? "g2" : "red", yy = y + 20; g.box("and", W / 2 - 80, yy, 126, 34, { t: "AND " + st.a + " = " + two(st.a), size: 14.5, bold: true, r: 7, c, fill: "tint" }); g.text("eq", W / 2, yy, st.ok ? "=" : "≠", { size: 21, bold: true, c }); g.box("min", W / 2 + 80, yy, 126, 34, { t: "min " + st.m + " = " + two(st.m), size: 14.5, bold: true, r: 7, c, fill: "tint" }); } y += 46;
    const rows = A.map((_, i) => A.map((_, j) => (j < i ? null : ""))); marks.slice(0, st.f).forEach((q) => { rows[q.i][q.j] = q.ok ? "✓" : "✗"; });
    table("t", rows, (v, i, j) => (!v ? "line" : (v === "✓" ? "g2" : "red") + (st.on && i === st.i && j === st.j ? "#" : "")), { top: A.map((_, j) => g.t(["tới ", "to "]) + j), side: A.map((_, i) => g.t(["từ ", "from "]) + i), sw: 48, max: 56, h: 32 }); y += 4; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
