const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2558, Take Gifts From the Richest Pile. Every second needs only the largest pile, and only that pile changes, which is just what a max-heap offers. Viewers play, pause, step or scrub, switch language, change speed and try random piles of gifts and numbers of seconds.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[25, 64, 9, 4, 100], 4] },
    ex1: { name: ["Một đống bị chọn mãi", "The same pile again and again"], input: [[90, 2, 1], 3] },
    ex2: { name: ["Toàn đống 1 món", "Every pile has one gift"], input: [[1, 1, 1, 1], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 100)), r(1, 4)];
  },
  code: [
    "heap = [-g for g in gifts]",
    "heapify(heap)",
    "for _ in range(k):",
    "    top = -heap[0]",
    "    if top <= 1: break",
    "    heapreplace(heap, -isqrt(top))",
    "return -sum(heap)",
  ],

  record([G, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, cur = [...G], H = G.map((_, i) => i), root = (v) => { let q = Math.floor(Math.sqrt(v)); while (q * q > v) q--; while ((q + 1) ** 2 <= v) q++; return q; };
    const down = (i) => { for (;;) { let b = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < n && cur[H[c]] > cur[H[b]]) b = c; if (b === i) return; [H[i], H[b]] = [H[b], H[i]]; i = b; } };
    for (let i = (n >> 1) - 1; i >= 0; i--) down(i); const small = n <= 15, S = [], snap = () => (small ? { v: [...cur], h: [...H] } : {}), S0 = snap(); let stop = false;
    for (let t = 0; t < k; t++) { const id = H[0], x = cur[id]; if (x <= 1) { stop = true; S.push({ t, stop, ...snap() }); break; } const a = snap(), v = root(x); cur[id] = v; down(0); S.push({ t, id, x, v, a, b: snap(), stay: H[0] === id }); }
    const answer = cur.reduce((s, v) => s + v, 0), P = [...G]; for (let t = 0; t < k; t++) { const m = P.indexOf(Math.max(...P)); if (P[m] <= 1) break; P[m] = Math.floor(Math.sqrt(P[m])); } if (P.reduce((s, v) => s + v, 0) !== answer) throw new Error("recorded run differs from scanning for the largest");
    const O = [...G].sort((a, b) => b - a), once = O.reduce((s, v, i) => s + (i < k ? root(v) : v), 0), all = G.reduce((s, v) => s + v, 0), F = snap();
    push(0, [`${num(k)} giây, mỗi giây một đống quà`, `${numE(k)} second${es(k)}, one pile each second`], ["Mỗi giây chọn <b>đống lớn nhất</b>, chỉ để lại căn bậc hai của nó, làm tròn xuống. Cuối cùng còn bao nhiêu món quà?", "Each second, pick the <b>largest pile</b> and leave behind only its square root, rounded down. How many gifts remain at the end?"], { v: S0.v });
    push(0, [`Còn lại ${num(answer)} món`, `${numE(answer)} gift${es(answer)} remain${answer === 1 ? "s" : ""}`], [`Lúc đầu có ${num(all)} món.`, `There ${all === 1 ? "was" : "were"} ${numE(all)} at the start.`], { v: F.v, fin: 1 });
    push(1, ["Sắp xếp một lần rồi lấy lần lượt?", "Sort once and go down the list?"], once !== answer ? [`Như vậy còn ${num(once)} món, trong khi đúng là <b>${num(answer)}</b>. Đống vừa thu nhỏ có thể <b>vẫn lớn nhất</b> và phải bị chọn lại.`, `That leaves ${numE(once)}, but the right number is <b>${numE(answer)}</b>. A pile that just shrank may <b>still be the largest</b> and must be picked again.`] : ["Ở đây thì vẫn đúng. Nhưng đống vừa thu nhỏ có thể <b>vẫn lớn nhất</b>, lúc đó thứ tự ban đầu không còn dùng được.", "It works here. But a pile that just shrank may <b>still be the largest</b>, and then the first order is no use."], { v: S0.v });
    push(1, ["Chỉ cần đống lớn nhất lúc này", "Only the largest pile now matters"], ["Mỗi giây chỉ một số thay đổi. <b>Heap</b> luôn giữ số lớn nhất ở đỉnh, và sửa đỉnh chỉ tốn O(log n), không phải tìm lại cả hàng.", "Only one number changes each second. A <b>heap</b> keeps the largest on top, and changing the top costs just O(log n) instead of a full search."], { v: S0.v });
    push(2, ["Xếp các đống thành heap", "Put the piles in a heap"], ["Đống ở trên không bao giờ nhỏ hơn hai đống ngay dưới nó.", "A pile is never smaller than the two right below it."], { v: S0.v, h: S0.h, lines: [0, 1] });
    S.slice(0, 25).forEach((q) => { const sec = [`Giây ${q.t + 1}: `, `Second ${q.t + 1}: `];
      if (q.stop) { push(2, [sec[0] + "đỉnh chỉ còn 1, dừng sớm", sec[1] + "the top is 1, stop early"], ["Lớn nhất đã là 1 thì đống nào cũng là 1. Căn của 1 vẫn là 1, làm tiếp cũng vậy.", "If the largest is 1, every pile is 1. The square root of 1 is 1, so nothing would change."], { v: q.v, h: q.h, top: 1, lines: [2, 3, 4] }); return; }
      push(2, [sec[0] + `đỉnh là ${num(q.x)}`, sec[1] + `the top is ${numE(q.x)}`], [q.v * q.v === q.x ? `√${num(q.x)} = <b>${num(q.v)}</b>.` : `√${num(q.x)} không tròn: ${num(q.v)}² = ${num(q.v * q.v)}, ${num(q.v + 1)}² = ${num((q.v + 1) ** 2)}. Làm tròn xuống còn <b>${num(q.v)}</b>.`, q.v * q.v === q.x ? `√${numE(q.x)} = <b>${numE(q.v)}</b>.` : `√${numE(q.x)} is not whole: ${numE(q.v)}² = ${numE(q.v * q.v)} and ${numE(q.v + 1)}² = ${numE((q.v + 1) ** 2)}. Round down to <b>${numE(q.v)}</b>.`], { ...q.a, top: 1, lines: [2, 3] });
      push(2, [`${num(q.x)} thành ${num(q.v)}`, `${numE(q.x)} becomes ${numE(q.v)}`], q.stay ? ["Nó vẫn không nhỏ hơn đống nào, nên ở lại đỉnh.", "No pile is larger, so it stays on top."] : [`Nó chìm xuống, đống ${num(q.b.v ? q.b.v[q.b.h[0]] : 0)} lên đỉnh.`, `It sinks, and the pile of ${numE(q.b.v ? q.b.v[q.b.h[0]] : 0)} rises to the top.`], { ...q.b, ch: q.id, lines: [5] });
    });
    end([`Còn lại <b>${num(answer)}</b> món quà.`, `<b>${numE(answer)}</b> gift${es(answer)} remain${answer === 1 ? "s" : ""}.`], ["Dựng heap O(n), mỗi giây O(log n): <b>O(n + k log n)</b>.", "Building the heap is O(n), each second O(log n): <b>O(n + k log n)</b>."], ["Lặp đi lặp lại <b>lấy số lớn nhất, sửa nó, trả lại</b>? Dùng heap, như bài 1046 và 1962.", "Repeatedly <b>take the largest, change it, put it back</b>? Use a heap, as in problems 1046 and 1962."], { v: F.v, fin: 1, lines: [6] });
    return { answer, steps, n, G, as: num(answer) };
  },

  draw(st, g, { n, G, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 15) note("b", ["(nhiều đống quá, không vẽ)", "(too many piles to draw)"]); else {
      note("h", ["các đống quà", "the piles"], { size: 13.5 });
      cells("a", st.v.map(String), (v, i) => (st.h && ((st.top && i === st.h[0]) || st.ch === i) ? (st.top ? "g1#" : "g3#") : st.fin ? "g2" : "g0"), { max: 58, h: 42, idx: false, size: 20 });
      if (st.h) {
        note("h2", ["heap: lớn nhất ở đỉnh", "heap: the largest is on top"], { size: 13.5 });
        const R = 19, w = Math.min(W - 10, 340), dep = (s) => Math.floor(Math.log2(s + 1)), X = (s) => W / 2 - w / 2 + (s + 1 - 2 ** dep(s) + .5) * w / 2 ** dep(s), top = y + R + 4, Y = (s) => top + dep(s) * 54;
        st.h.forEach((id, s) => { if (s) g.line("e" + s, X(s), Y(s), X((s - 1) >> 1), Y((s - 1) >> 1), { c: "soft", w: 2 }); g.box("n" + id, X(s), Y(s), 2 * R, 2 * R, { t: String(st.v[id]), size: Math.min(16, 60 / String(st.v[id]).length), bold: true, r: R, c: st.top && s === 0 ? "g1" : st.ch === id ? "g3" : "g0", ink: (st.top && s === 0) || st.ch === id ? undefined : "ink", fill: (st.top && s === 0) || st.ch === id ? "solid" : "tint" }); });
        y = top + dep(n - 1) * 54 + R + 8;
      }
    }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
