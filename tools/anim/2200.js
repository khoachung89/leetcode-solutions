const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2200, Find All K-Distant Indices in an Array. Turn the question around: every key covers the stretch from j − k to j + k. Join the stretches from left to right, never adding an index twice. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 10 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 4, 9, 1, 5, 3, 6, 2, 9], 9, 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 4, 9, 1, 3, 9, 5], 9, 1] },
    ex1: { name: ["Một đoạn phủ hết mảng", "One stretch covers everything"], input: [[1, 2, 5, 3, 4], 5, 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const key = r(1, 9), A = arr(r(5, 10), () => (r(0, 3) ? r(1, 9) : key)); A[r(0, A.length - 1)] = key; return [A, key, r(1, 2)];
  },
  code: [
    "nxt = 0      # smallest index not yet added",
    "for j, x in enumerate(nums):",
    "    if x == key:",
    "        lo = max(nxt, j - k)",
    "        hi = min(n - 1, j + k)",
    "        for i in range(lo, hi + 1):",
    "            result.append(i)",
    "        nxt = max(nxt, hi + 1)",
  ],

  record([A, key, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = [], J = A.map((v, i) => (v === key ? i : -1)).filter((i) => i >= 0), G = J.map((j) => [Math.max(0, j - k), Math.min(n - 1, j + k)]), glued = G.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, t) => a + t)), dup = glued.find((v, i) => glued.indexOf(v) !== i);
    const plain = A.map((_, i) => i).filter((i) => J.some((j) => Math.abs(i - j) <= k)), span = (a, b) => (a === b ? `${a}` : `${a} … ${b}`);
    push(0, [`Chỉ số nào ở gần số ${key}?`, `Which indexes are close to a ${key}?`], [`Lấy mọi chỉ số cách <b>một số ${key} nào đó</b> không quá <b>${k}</b> bước, xếp tăng dần, không lặp lại.`, `Take every index at most <b>${k}</b> step${es(k)} away from <b>some ${key}</b>, in increasing order, without repeats.`], { got: [], see: 0 });
    push(0, [`Có ${plain.length} chỉ số`, `There ${plain.length === 1 ? "is 1 index" : `are ${plain.length} indexes`}`], [`Các chỉ số màu xanh ngọc đều nằm cách một số ${key} không quá ${k} bước.`, `Each index in teal is at most ${k} step${es(k)} away from a ${key}.`], { got: plain, see: 0, show: true });
    push(1, ["Với từng chỉ số, dò tìm cả mảng?", "Search the array for every index?"], [`Mỗi chỉ số lại dò ${n} chỗ xem có số ${key} nào gần không: tới ${n} × ${n} = <b>${n * n}</b> lần xem, <b>O(n²)</b>.`, `Each index looks through ${n} places for a nearby ${key}: up to ${n} × ${n} = <b>${n * n}</b> looks, <b>O(n²)</b>.`], { got: [], see: 0, ask: 0 });
    push(1, [`Hỏi ngược lại: mỗi số ${key} phủ tới đâu?`, `Ask instead: what does each ${key} cover?`], [dup !== undefined ? `Mỗi số phủ một đoạn. Nhưng nối thẳng các đoạn thì chỉ số <b>${dup}</b> bị ghi <b>hai lần</b>. Phải nhớ đã ghi tới đâu.` : "Mỗi số phủ một đoạn. Các đoạn có thể chồng lên nhau, nên phải nhớ <b>đã ghi tới đâu</b> để khỏi ghi lặp.", dup !== undefined ? `Each one covers a stretch. But gluing the stretches together writes index <b>${dup}</b> <b>twice</b>. We must remember how far we have written.` : "Each one covers a stretch. Stretches can overlap, so we remember <b>how far we have written</b> and never repeat."], { got: [], see: J.length, dup });
    push(2, ["Chưa ghi gì, next = 0", "Nothing written yet, next = 0"], ["<b>next</b> là chỉ số nhỏ nhất chưa ghi. Đi từ trái sang phải.", "<b>next</b> is the smallest index not written yet. Walk from left to right."], { got: [], see: 0, nx: 0, lines: [0] });
    let nx = 0;
    J.forEach((j, q) => {
      const [a, b] = G[q], cut = j - k < 0 || j + k > n - 1, lo = Math.max(nx, a), old = nx;
      push(2, [`Số ${key} ở chỉ số ${j}: phủ ${span(a, b)}`, `The ${key} at index ${j} covers ${span(a, b)}`], [`Từ ${j} − ${k} tới ${j} + ${k}` + (cut ? ", <b>cắt</b> phần lọt ra ngoài mảng." : "."), `From ${j} − ${k} to ${j} + ${k}` + (cut ? ", with the part outside the array <b>cut off</b>." : ".")], { got: [...answer], see: q + 1, now: q, nx, lines: [1, 2, 4] });
      for (let i = lo; i <= b; i++) answer.push(i);
      nx = Math.max(nx, b + 1);
      push(2, lo > b ? ["Không có gì mới", "Nothing new"] : [`Ghi thêm ${span(lo, b)}`, `Write ${span(lo, b)}`], lo > b ? ["Cả đoạn này đã được ghi từ trước.", "This whole stretch was already written."] : [(old > a ? `Bắt đầu từ next = ${old} chứ không từ ${a}, nên không ghi lặp. ` : "") + `next chuyển tới <b>${nx}</b>.`, (old > a ? `Start at next = ${old}, not at ${a}, so nothing repeats. ` : "") + `next moves to <b>${nx}</b>.`], { got: [...answer], see: q + 1, now: q, nx, lines: [3, 5, 6, 7] });
    });
    if (String(answer) !== String(plain)) throw new Error("recorded run differs from checking every index");
    end([`Có <b>${answer.length}</b> chỉ số, tăng dần sẵn, không lặp.`, `<b>${answer.length}</b> index${answer.length === 1 ? "" : "es"}, already in order, no repeats.`], ["Mỗi chỉ số được ghi nhiều nhất một lần: <b>O(n)</b>.", "Each index is written at most once: <b>O(n)</b>."], ["Thay vì hỏi “tôi gần ai?”, hãy hỏi “<b>ai phủ tới tôi?</b>” rồi gộp các đoạn, như bài 0056.", "Instead of “who is near me?”, ask “<b>who covers me?</b>” and merge the stretches, as in problem 0056."], { got: answer, see: J.length });
    return { answer, steps, A, key, k, J, G };
  },

  draw(st, g, { A, key, k, J, G, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = A.length, R = cells("a", A, (v, i) => (v === key ? (st.now !== undefined && J[st.now] === i ? "g1#" : "g0#") : st.ask === i ? "g1#" : "soft"), { max: 50 });
    if (st.ask === 0) { y += 2; note("ask", [`chỉ số 0: xem lần lượt cả ${n} chỗ`, `index 0: look at all ${n} places`], { c: "g1", bold: true }); }
    if (st.see) { const t = y + 2; G.forEach(([a, b], q) => { if (q >= st.see) return; const w = (b - a + 1) * R.c - 6, x = (R.X(a) + R.X(b)) / 2, yy = t + 11 + (q % 3) * 24; g.box("sp" + q, x, yy, w, 19, { t: w > 46 ? a + " … " + b : "", size: 12.5, bold: true, r: 9, ...look(q === st.now ? "g1#" : "g0") }); }); y = t + Math.min(3, J.length) * 24 + 4; }
    if (st.nx !== undefined || st.done || st.show || st.dup !== undefined) { y += 4; note("lab", st.dup !== undefined ? [`chỉ số ${st.dup} bị phủ nhiều lần`, `index ${st.dup} is covered more than once`] : st.show ? ["các chỉ số cần lấy", "the indexes to return"] : ["các chỉ số đã ghi", "indexes written so far"], { bold: true, c: st.dup !== undefined ? "red" : "g2" }); const yy = y + 20; A.forEach((v, i) => { const on = st.got.includes(i), nw = st.nx === i; g.box("o" + i, R.X(i), yy, R.c - 5, 34, { t: on || i === st.dup ? i : "", size: Math.min(17, R.c * .45), bold: true, r: 6, ...look(on ? "g2#" : i === st.dup ? "red#" : nw ? "g1!~" : "line~") }); }); y += 42; if (st.nx !== undefined) { if (st.nx < n) g.text("nx", Math.max(20, Math.min(W - 20, R.X(st.nx))), y + 8, "next", { size: 14, bold: true, c: "g1" }); y += 20; } }
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
