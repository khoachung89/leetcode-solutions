const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3095, Shortest Subarray With OR at Least K I. OR can only turn bits on, so as a stretch grows its OR never drops. From each start, stop at the first end that reaches k. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 5 small numbers and a target k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 5, 1, 2, 4], 7] },
    ex1: { name: ["Không đoạn nào đủ", "Never enough"], input: [[4, 1, 4], 6] },
    ex2: { name: ["Một số là đủ", "One number is enough"], input: [[1, 2, 3], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => r(0, 15)), r(1, 15)];
  },
  code: [
    "def minimumSubarrayLength(self, nums, k):",
    "    n = len(nums); best = n + 1",
    "    for i in range(n):",
    "        acc = 0",
    "        for j in range(i, min(n, i + best - 1)):",
    "            acc |= nums[j]",
    "            if acc >= k:",
    "                best = j - i + 1",
    "                break",
    "    return best if best <= n else -1",
  ],

  record([A, K]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = []; let best = n + 1, seg = null;
    for (let i = 0; i < n; i++) { let acc = 0; for (let j = i; j < Math.min(n, i + best - 1); j++) { const o = acc; acc |= A[j]; const hit = acc >= K; if (hit) { best = j - i + 1; seg = [i, j]; } T.push({ i, j, o, acc, hit, best, cap: !hit && j + 1 === i + best - 1 && j + 1 < n }); if (hit) break; } }
    const answer = best <= n ? best : -1;
    let plain = -1; for (let len = n; len; len--) for (let i = 0; i + len <= n; i++) if (A.slice(i, i + len).reduce((a, v) => a | v, 0) >= K) plain = len;
    if (plain !== answer) throw new Error("recorded run differs from trying every stretch");
    let ss = null; for (let len = 1; len <= n && !ss; len++) for (let i = 0; i + len <= n && !ss; i++) if (A.slice(i, i + len).reduce((a, v) => a + v, 0) >= K) ss = [i, i + len - 1];
    const w = Math.max(1, ...A, K).toString(2).length, bin = (v) => v.toString(2).padStart(w, "0"), part = (a, op) => A.slice(a[0], a[1] + 1).join(op), orOf = (a) => A.slice(a[0], a[1] + 1).reduce((x, v) => x | v, 0), sl = ss ? ss[1] - ss[0] + 1 : -1, tricky = ss && sl !== answer;
    push(0, [`Đoạn ngắn nhất có OR từ ${K} trở lên`, `The shortest stretch whose OR is at least ${K}`], ["<b>OR</b>: bit nào có ở ít nhất một số thì kết quả có bit đó. Đoạn phải liền nhau, không đoạn nào đủ thì trả về −1.", "<b>OR</b>: a bit is on when at least one of the numbers has it. The stretch must be contiguous. If none is enough, return −1."], { bits: false });
    push(0, [`Đáp án: ${answer < 0 ? "−1" : answer}`, `The answer: ${answer < 0 ? "−1" : answer}`], seg ? (seg[0] === seg[1] ? [`Một mình số <b>${A[seg[0]]}</b> đã đạt mức ${K}.`, `The number <b>${A[seg[0]]}</b> alone reaches ${K}.`] : [`${part(seg, " | ")} = <b>${orOf(seg)}</b>, đạt mức ${K}. Không đoạn nào ngắn hơn làm được.`, `${part(seg, " | ")} = <b>${orOf(seg)}</b>, which reaches ${K}. No shorter stretch does.`]) : [`OR cả mảng cũng chỉ được <b>${orOf([0, n - 1])}</b>, nhỏ hơn ${K}.`, `Even the OR of the whole array is only <b>${orOf([0, n - 1])}</b>, below ${K}.`], { bits: false, seg });
    push(1, ["OR không phải là phép cộng", "OR is not addition"], tricky ? [`Cộng thì ${part(ss, " + ")} = ${A.slice(ss[0], ss[1] + 1).reduce((a, v) => a + v, 0)} đã đủ. Nhưng ${part(ss, " | ")} = <b>${orOf(ss)}</b>: bit trùng nhau <b>không cộng dồn</b>, vẫn chưa tới ${K}.`, `By adding, ${part(ss, " + ")} = ${A.slice(ss[0], ss[1] + 1).reduce((a, v) => a + v, 0)} would do. But ${part(ss, " | ")} = <b>${orOf(ss)}</b>: shared bits <b>do not add up</b>, still below ${K}.`] : ["Bit trùng nhau <b>không cộng dồn</b>: 5 + 5 = 10 nhưng 5 | 5 = <b>5</b>. Phải nhìn theo từng bit.", "Shared bits <b>do not add up</b>: 5 + 5 = 10 but 5 | 5 = <b>5</b>. Look at the bits."], { bits: true, bad: tricky ? ss : null });
    push(1, ["Kéo dài thì OR chỉ có thể tăng", "A longer stretch never lowers the OR"], [`Bit đã bật thì không tắt nữa. Nên từ mỗi chỗ bắt đầu, <b>lần đầu</b> đạt ${K} là đoạn ngắn nhất: dừng ngay, không kéo thêm.`, `A bit that is on stays on. So from each start, the <b>first</b> time we reach ${K} gives the shortest stretch: stop there.`], { bits: true });
    let pb = n + 1;
    push(2, ["Chưa có đoạn nào", "Nothing found yet"], ["Thử lần lượt từng chỗ bắt đầu.", "Try each start in turn."], { bits: true, acc: null, b: 0, lines: [1] });
    T.forEach((q) => { const first = q.i === q.j, len = q.j - q.i + 1; push(2, first ? [`Bắt đầu ở ô ${q.i}: OR = ${q.acc}`, `Start at place ${q.i}: OR = ${q.acc}`] : [`${q.o} | ${A[q.j]} = ${q.acc}`, `${q.o} | ${A[q.j]} = ${q.acc}`], q.hit ? [`${q.acc} ≥ ${K}: đủ, dài <b>${len}</b>. ${len > 1 ? "Từ giờ chỉ tìm đoạn ngắn hơn." : "Không thể ngắn hơn nữa."}`, `${q.acc} ≥ ${K}: enough, length <b>${len}</b>. ${len > 1 ? "From now on only shorter ones matter." : "It cannot get shorter."}`] : q.cap ? [`${q.acc} < ${K}, chưa đủ. Kéo thêm cũng không ngắn hơn <b>${q.best}</b>, bỏ chỗ này.`, `${q.acc} < ${K}, not enough. One more would not beat <b>${q.best}</b>, so leave this start.`] : q.j + 1 < n ? [`${q.acc} < ${K}, chưa đủ. Kéo sang phải.`, `${q.acc} < ${K}, not enough. Extend to the right.`] : [`${q.acc} < ${K}, chưa đủ mà đã hết mảng.`, `${q.acc} < ${K}, not enough, and the array ends.`], { bits: true, win: [q.i, q.j], acc: q.acc, hit: q.hit, b: q.best <= n ? q.best : 0, lines: q.hit ? [4, 5, 6, 7, 8] : first ? [2, 3, 4, 5, 6] : [4, 5, 6] }); });
    end(answer > 0 ? [`Ngắn nhất: <b>${answer}</b> số.`, `The shortest has <b>${answer}</b> number${es(answer)}.`] : ["Không đoạn nào đủ: <b>−1</b>.", "Nothing is enough: <b>−1</b>."], ["Mỗi chỗ bắt đầu kéo tối đa n bước: <b>O(n²)</b>. Mảng chỉ có tới 50 số nên rất nhanh.", "Each start extends at most n steps: <b>O(n²)</b>. With up to 50 numbers that is very fast."], ["OR <b>chỉ tăng</b> khi kéo dài, nên dừng ở lần đạt đầu tiên. Mảng lớn thì dùng cửa sổ trượt và đếm từng bit: bài 3097.", "OR <b>only grows</b> with length, so stop at the first hit. For large arrays, use a sliding window with bit counts: 3097."], { bits: true, seg, acc: seg ? orOf(seg) : orOf([0, n - 1]), hit: !!seg, b: 0, lines: [9] });
    return { answer, steps, A, K, w, seg };
  },

  draw(st, g, { A, K, w, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const bin = (v) => [...v.toString(2).padStart(w, "0")], inn = (s, i) => s && i >= s[0] && i <= s[1], hue = (i) => (inn(st.seg, i) ? "g2" : inn(st.bad, i) ? "red" : inn(st.win, i) ? (st.hit ? "g2" : "g1") : "");
    cells("a", A, (v, i) => (hue(i) ? hue(i) + "#" : "g0"), { max: 52 });
    if (st.bits) {
      const o = { side: A.map(String), sw: 54, max: 40, h: 27, size: 15 };
      table("m", A.map(bin), (v, i) => (v === "1" ? (hue(i) || "g0") : "line-"), o);
      y += 4;
      if (st.acc !== undefined) table("o", [bin(st.acc === null ? 0 : st.acc)], (v) => (v === "1" ? (st.hit ? "g2#" : "g1#") : "line"), { ...o, side: ["OR " + (st.acc === null ? 0 : st.acc)] });
      table("k", [bin(K)], (v) => (v === "1" ? "g3#" : "line"), { ...o, side: ["k = " + K] });
      y += 2;
      if (!st.done) note("bs", st.b === undefined ? " " : st.b ? [`ngắn nhất tới giờ: ${st.b}`, `shortest so far: ${st.b}`] : ["ngắn nhất tới giờ: chưa có", "shortest so far: none"], { size: 15, bold: true, c: "g2" });
    }
    if (st.done) ans(answer < 0 ? "−1" : String(answer));
    g.text("floor", 0, y, "");
  },
};
