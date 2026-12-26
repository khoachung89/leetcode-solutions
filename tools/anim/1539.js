const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1539, Kth Missing Positive Number. Before arr[i], exactly arr[i] − (i + 1) positive numbers are missing. That count never falls, so binary search finds where it reaches k. Viewers play, pause, step or scrub, switch language, change speed and try random 3 to 6 numbers up to 12.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 4, 7, 11], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4], 2] },
    ex1: { name: ["Thiếu ngay từ đầu", "Missing at the start"], input: [[5, 6, 9], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(), n = r(3, 6); while (S.size < n) S.add(r(1, 12)); return [[...S].sort((a, b) => a - b), r(1, 6)];
  },
  code: [
    "lo, hi = 0, len(arr)",
    "while lo < hi:",
    "    mid = (lo + hi) // 2",
    "    if arr[mid] - mid - 1 < k: lo = mid + 1",
    "    else: hi = mid",
    "return lo + k",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1, x = A[m] - m - 1, o = [lo, hi]; if (x < k) lo = m + 1; else hi = m; S.push({ m, x, o, lo, hi }); } const answer = lo + k, top = Math.max(A[n - 1], answer), toy = top <= 18;
    { let c = 0, v = 0; const Q = new Set(A); while (c < k) { v++; if (!Q.has(v)) c++; } if (v !== answer) throw new Error("differs from counting up"); }
    const bad = lo !== n;
    push(0, [`Số thiếu thứ ${num(k)} là số nào?`, `Which missing number is number ${numE(k)}?`], ["Đếm 1, 2, 3, … và chỉ tính các số <b>không có trong mảng</b>.", "Count 1, 2, 3, … and keep only the numbers <b>not in the array</b>."], {});
    push(0, [`Đó là ${num(answer)}`, `It is ${numE(answer)}`], ["Các ô nét đứt là số thiếu, đánh số bên dưới.", "Dashed cells are missing, numbered below."], { cnt: true, hit: true });
    push(1, [`Lấy ${num(k)} cộng số phần tử của mảng?`, `Add ${numE(k)} to the array length?`], bad ? [`${num(k)} + ${num(n)} = <b>${num(k + n)}</b>, quá tay. Chỉ những số <b>nhỏ hơn đáp án</b> mới đẩy nó lên, ở đây là ${num(lo)} số.`, `${numE(k)} + ${numE(n)} = <b>${numE(k + n)}</b>, too far. Only array numbers <b>below the answer</b> push it up, and here there are ${numE(lo)}.`] : [`Ở đây đúng, vì mọi số trong mảng đều nhỏ hơn đáp án. Thường thì không: chỉ được cộng những số <b>nhỏ hơn đáp án</b>.`, "It works here, because the whole array lies below the answer. Usually it does not: only numbers <b>below the answer</b> count."], bad ? { wrong: k + n } : {});
    push(1, ["Trước arr[i] thiếu bao nhiêu số?", "How many are missing before arr[i]?"], ["Không thiếu số nào thì ô i chứa i + 1. Vậy trước nó thiếu <b>arr[i] − (i + 1)</b> số. Con số này <b>không bao giờ giảm</b>, nên tìm nhị phân được.", "With nothing missing, cell i holds i + 1. So <b>arr[i] − (i + 1)</b> numbers are missing before it. That count <b>never falls</b>, so binary search works."], { miss: A.map((v, i) => i) });
    if (toy) { const seen = []; push(2, ["Tìm ô đầu tiên thiếu đủ", "Find the first cell with enough missing"], [`Cần ô đầu tiên có số thiếu ≥ <b>${num(k)}</b>.`, `We want the first cell where at least <b>${numE(k)}</b> are missing.`], { lo: 0, hi: n, miss: [], lines: [0] });
      S.forEach((e) => { seen.push(e.m); push(2, [`Trước ${num(A[e.m])} thiếu ${num(e.x)} số`, `${numE(e.x)} missing before ${numE(A[e.m])}`], e.x < k ? [`${num(A[e.m])} − ${num(e.m + 1)} = ${num(e.x)} &lt; ${num(k)}: đáp án nằm <b>sau</b> ô này.`, `${numE(A[e.m])} − ${numE(e.m + 1)} = ${numE(e.x)} &lt; ${numE(k)}: the answer lies <b>after</b> this cell.`] : [`${num(A[e.m])} − ${num(e.m + 1)} = ${num(e.x)} ≥ ${num(k)}: đáp án nằm <b>trước</b> số ${num(A[e.m])}.`, `${numE(A[e.m])} − ${numE(e.m + 1)} = ${numE(e.x)} ≥ ${numE(k)}: the answer lies <b>before</b> ${numE(A[e.m])}.`], { lo: e.o[0], hi: e.o[1], m: e.m, miss: [...seen], lines: e.x < k ? [1, 2, 3] : [1, 2, 4] }); });
      push(2, [`${num(lo)} số của mảng nhỏ hơn đáp án`, `${numE(lo)} array number${es(lo)} lie${lo === 1 ? "s" : ""} below the answer`], [`Đáp án: ${num(k)} + ${num(lo)} = <b>${num(answer)}</b>.`, `The answer: ${numE(k)} + ${numE(lo)} = <b>${numE(answer)}</b>.`], { lo, hi: lo, miss: [...seen], below: true, cnt: true, hit: true, lines: [5] }); }
    else push(2, ["Tìm nhị phân trên số lượng thiếu", "Binary search on the missing count"], [`${num(S.length)} lần thử.`, `${numE(S.length)} probes.`], { lines: [1, 2, 3, 4] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Mỗi lần bỏ nửa mảng: <b>O(log n)</b>. Đếm từng số thì O(n + k).", "Half the array goes each time: <b>O(log n)</b>. Counting up takes O(n + k)."], ["Mảng tăng ngặt: <b>giá trị trừ vị trí</b> không giảm, nên tìm nhị phân được trên hiệu đó. Bài 540 cũng khai thác vị trí.", "In a strictly rising array, <b>value minus place</b> never falls, so you can binary search on it. Problem 540 uses places too."], { cnt: true, hit: true });
    return { answer, steps, A, k, n, top, lo, toy };
  },

  draw(st, g, { A, k, n, top, lo, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(số quá lớn, không vẽ)", "(numbers too large to draw)"]); else {
      const m = Math.max(top, st.wrong || 0), per = m > 11 ? 9 : m, c = Math.min(36, (W - 10) / per), Q = new Set(A); let q = 0; const rows = Math.ceil(m / per);
      for (let v = 1; v <= m; v++) { const has = Q.has(v), X = W / 2 + (((v - 1) % per) - (per - 1) / 2) * c, Y = y + 15 + Math.floor((v - 1) / per) * 48; if (!has) q++; g.box("n" + v, X, Y, c - 5, 28, { t: v, size: 14.5, bold: true, r: 5, ...look(st.hit && v === answer ? "g2#" : v === st.wrong ? "red#" : has ? (st.below && v < answer ? "g3#" : "g0") : "line~") }); if (st.cnt && !has && v <= answer) g.text("c" + v, X, Y + 23, q, { size: 12, c: v === answer ? "g2" : "soft" }); }
      y += rows * 48 + 10; note("h", ["mảng", "the array"], { size: 13 });
      const live = st.lo !== undefined, R = cells("a", A, (v, i) => (i === st.m ? "g1#" : st.below ? (i < lo ? "g3#" : "line") : live && (i < st.lo || i >= st.hi) ? "line" : "g0"), { h: 36, max: 50 });
      if (st.miss && st.miss.length) A.forEach((v, i) => { if (st.miss.includes(i)) { const x = v - i - 1; g.text("x" + i, R.X(i), y + 10, x, { size: 16, bold: true, c: x < k ? "red" : "g2" }); } });
      y += 22; note("k", st.miss && st.miss.length ? ["số lượng thiếu trước ô đó", "how many are missing before it"] : [" ", " "], { size: 13 });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
