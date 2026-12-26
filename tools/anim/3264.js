const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3264, Final Array State After K Multiplication Operations I. Repeat k times: find the smallest number, the first one if there is a tie, and multiply it. A number that was just multiplied may be the smallest again, so the search starts over every time. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 3, 5, 6], 5, 2] },
    ex1: { name: ["Bằng nhau thì lấy số đứng trước", "On a tie, the first one"], input: [[5, 5, 5], 4, 3] },
    ex2: { name: ["Nhân với 1", "Multiplying by 1"], input: [[4, 2, 3], 3, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 9)), r(3, 7), r(2, 3)];
  },
  code: [
    "def getFinalState(nums, k, multiplier):",
    "    for _ in range(k):",
    "        best = 0",
    "        for i in range(1, len(nums)):",
    "            if nums[i] < nums[best]:",
    "                best = i",
    "        nums[best] *= multiplier",
    "    return nums",
  ],

  record([A, k, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = [...A], ls = (a, f) => "[" + a.map(f).join(", ") + "]";
    let H = A.map((v, i) => [v, i]); for (let t = 0; t < k; t++) { H.sort((p, q) => p[0] - q[0] || p[1] - q[1]); H[0] = [H[0][0] * m, H[0][1]]; } const plain = Array(n); H.forEach(([v, i]) => (plain[i] = v));
    const W1 = [...A]; A.map((v, i) => [v, i]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).slice(0, k).forEach(([, i]) => (W1[i] *= m)); const bad = String(W1) !== String(plain);
    push(0, [`${k} lần: nhân số nhỏ nhất với ${m}`, `${k} time${es(k)}: multiply the smallest by ${m}`], ["Mỗi lần tìm số <b>nhỏ nhất</b> trong mảng rồi nhân nó. Nhiều số bằng nhau thì lấy số <b>đứng trước nhất</b>.", "Each time find the <b>smallest</b> number in the array and multiply it. If several are equal, take the <b>first</b> one."], { a: [...A], t: 0 });
    push(0, ["Mảng sau cùng", "The final array"], [`Sau ${k} lần: <b>${ls(plain, num)}</b>.`, `After ${k} operation${es(k)}: <b>${ls(plain, numE)}</b>.`], { a: [...plain], t: k, fin: 1 });
    push(1, ["Lấy k số nhỏ nhất, nhân mỗi số một lần?", "Multiply the k smallest once each?"], bad ? [`Cách đó ra ${ls(W1, num)}, <b>sai</b>. Một số vừa nhân xong có thể <b>vẫn là nhỏ nhất</b> và phải nhân tiếp.`, `That gives ${ls(W1, numE)}, which is <b>wrong</b>. A number just multiplied may <b>still be the smallest</b> and be multiplied again.`] : [`Lần này tình cờ ra đúng ${ls(W1, num)}. Nhưng số vừa nhân có thể vẫn là nhỏ nhất, nên không thể chọn trước.`, `Here it happens to give the right ${ls(W1, numE)}. But a number just multiplied may still be the smallest, so nothing can be picked in advance.`], { a: [...W1], t: 0, bad });
    push(1, ["Mỗi lần đều tìm lại từ đầu", "Search afresh every time"], ["Mảng ngắn, k nhỏ: cứ làm đúng như đề. Khi quét, chỉ đổi khi gặp số <b>nhỏ hơn hẳn</b>, nhờ vậy số bằng nhau vẫn giữ số đứng trước.", "The array is short and k is small, so do just what the task says. While scanning, switch only for a <b>strictly smaller</b> number, so a tie keeps the first."], { a: [...A], t: 0 });
    push(2, ["Bắt đầu", "Start"], ["Chưa nhân lần nào.", "Nothing multiplied yet."], { a: [...B], t: 0, lines: [0] });
    for (let t = 1; t <= k; t++) { let b = 0; for (let i = 1; i < n; i++) if (B[i] < B[b]) b = i; const old = B[b], tie = B.map((v, i) => i).filter((i) => B[i] === old); B[b] *= m; push(2, [`Lần ${t}: ${num(old)} × ${m} = ${num(B[b])}`, `Time ${t}: ${numE(old)} × ${m} = ${numE(B[b])}`], tie.length > 1 ? [`Có ${tie.length} số cùng bằng ${num(old)}, lấy số đứng trước, ở vị trí <b>${b}</b>.`, `There are ${tie.length} numbers equal to ${numE(old)}; take the first, at index <b>${b}</b>.`] : [`Nhỏ nhất là ${num(old)}, ở vị trí <b>${b}</b>.`, `The smallest is ${numE(old)}, at index <b>${b}</b>.`], { a: [...B], t, b, old, tie, lines: [1, 2, 3, 4, 5, 6] }); }
    const answer = B; if (String(answer) !== String(plain)) throw new Error("differs");
    end([`<b>${ls(answer, num)}</b>`, `<b>${ls(answer, numE)}</b>`], [`Mỗi lần quét cả mảng: <b>O(k·n)</b>, ở đây ${k} × ${n} = ${k * n} lượt xem.`, `Each time scans the whole array: <b>O(k·n)</b>, here ${k} × ${n} = ${k * n} looks.`], ["n và k lớn thì dùng <b>heap</b> chứa cặp (giá trị, vị trí): lấy số nhỏ nhất trong O(log n), bằng nhau thì vị trí nhỏ ra trước. Bài 3266 là bản khó hơn.", "For large n and k use a <b>heap</b> of (value, index) pairs: the smallest comes out in O(log n), and ties give the lower index first. Problem 3266 is the harder version."], { a: [...answer], t: k, fin: 1, lines: [7] });
    return { answer, steps, A, k, m };
  },

  draw(st, g, { A, k, m }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const n = A.length, mx = n === 1 ? 120 : 62;
    note("h0", st.b === undefined ? ["mảng ban đầu", "the starting array"] : ["trước khi nhân", "before multiplying"], { size: 13 });
    const before = st.b === undefined ? (st.t || st.bad !== undefined ? A : null) : st.a.map((v, i) => (i === st.b ? st.old : v));
    if (st.b === undefined && st.bad === undefined && !st.t) cells("p", A, () => "g0", { max: mx }); else {
    if (before) { cells("p", before, (v, i) => (st.b === undefined ? "g0-" : i === st.b ? "g1#" : st.tie.includes(i) ? "g1~" : "g0"), { max: mx, idx: false }); }
    const yy = y; y += 24;
    const R = cells("a", st.a, (v, i) => (st.bad ? "red" : st.fin ? "g2#" : i === st.b ? "g2" : "g0"), { max: mx });
    if (st.b !== undefined) { g.line("ar", R.X(st.b), yy - 4, R.X(st.b), R.y - 22, { c: "g2", w: 3, arrow: true }); g.text("mu", R.X(st.b) + 20, yy + 9, "× " + m, { size: 14, bold: true, c: "g2" }); }
    }
    if (st.bad === undefined) { note("nt", [`đã nhân ${st.t} / ${k} lần`, `${st.t} of ${k} done`], { size: 14, bold: true, c: "g3" }); } else note("nt", st.bad ? ["mỗi số chỉ nhân một lần: sai", "each multiplied only once: wrong"] : ["mỗi số chỉ nhân một lần", "each multiplied only once"], { size: 14, bold: true, c: st.bad ? "red" : "soft" });
    g.text("floor", 0, y, "");
  },
};
