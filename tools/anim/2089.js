const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2089, Find Target Indices After Sorting Array. After sorting, the copies of the target stand right behind all smaller values, so counting the smaller and the equal values gives their places without sorting. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 4, 2, 9, 1, 3], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 5, 2, 3], 2] },
    ex1: { name: ["Không có đích", "Target missing"], input: [[1, 2, 5, 2, 3], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(5, 8), () => r(1, 9)); return [A, r(0, 4) ? A[r(0, A.length - 1)] : r(1, 9)];
  },
  code: [
    "less = equal = 0",
    "for x in nums:",
    "    if x < target:",
    "        less += 1",
    "    elif x == target:",
    "        equal += 1",
    "return list(range(less, less + equal))",
  ],

  record([A, T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [], L = [], E = [];
    A.forEach((x, i) => { if (x < T) L.push(i); else if (x === T) E.push(i); S.push({ i, x, L: [...L], E: [...E] }); });
    const less = L.length, eq = E.length, answer = E.map((_, j) => less + j), sorted = [...A].sort((a, b) => a - b), plain = sorted.flatMap((v, i) => (v === T ? [i] : []));
    if (String(answer) !== String(plain)) throw new Error("recorded run differs from sorting");
    const show = answer.slice(0, 10).join(", "), wrong = E.slice(0, 10).join(", "), fooled = eq && wrong !== show, o0 = { L: [], E: [] };
    push(0, [`Sắp xếp xong, số ${T} nằm ở đâu?`, `Once sorted, where is ${T}?`], [`Trả về mọi vị trí của số <b>${T}</b> trong mảng <b>đã sắp xếp tăng dần</b>, đếm từ 0.`, `Return every index of <b>${T}</b> in the array <b>after sorting it</b>, counting from 0.`], o0);
    push(0, eq ? [`Đáp án: ${show}`, `The answer: ${show}`] : ["Không có vị trí nào", "There is no such index"], eq ? ["Hàng dưới là mảng sau khi sắp xếp.", "The lower row is the array after sorting."] : [`Số ${T} không có trong mảng, trả về danh sách rỗng.`, `${T} is not in the array, so return an empty list.`], { ...o0, sorted: true });
    push(1, fooled ? ["Lấy vị trí trong mảng ban đầu?", "Take the indexes in the given array?"] : ["Sắp xếp rồi mới tìm?", "Sort first, then look?"], fooled ? [`Được ${wrong}: <b>sai</b>, vì đề hỏi vị trí sau khi sắp xếp. Còn sắp xếp thật thì tốn <b>O(n log n)</b>.`, `That gives ${wrong}: <b>wrong</b>, since the places are asked after sorting. Really sorting costs <b>O(n log n)</b>.`] : ["Đúng, nhưng tốn <b>O(n log n)</b> để xếp cả những số không ai hỏi tới.", "That works, but costs <b>O(n log n)</b> and orders numbers nobody asked about."], { ...o0, wrong: fooled ? 1 : 0 });
    push(1, ["Chỉ cần biết bao nhiêu số nhỏ hơn", "Just count how many are smaller"], [`Sau khi sắp xếp, mọi số <b>nhỏ hơn ${T}</b> đứng trước, rồi tới các số ${T}. Số lượng đứng trước chính là <b>vị trí đầu tiên</b>.`, `After sorting, everything <b>smaller than ${T}</b> comes first, then the copies of ${T}. The count in front is the <b>first index</b>.`], o0);
    push(2, ["Hai bộ đếm bắt đầu từ 0", "Two counters start at 0"], ["Một đếm số nhỏ hơn, một đếm số bằng. Thứ tự giữa các số nhỏ hơn <b>không quan trọng</b>.", "One for smaller values, one for equal values. The order among the smaller ones <b>does not matter</b>."], { ...o0, cnt: true, lines: [0] });
    S.forEach((q) => push(2, q.x < T ? [`${q.x} < ${T}: thêm một số nhỏ hơn`, `${q.x} < ${T}: one more smaller value`] : q.x === T ? [`${q.x} = ${T}: thêm một số bằng`, `${q.x} = ${T}: one more equal value`] : [`${q.x} > ${T}: bỏ qua`, `${q.x} > ${T}: skip it`], q.x < T ? q.E.length ? ["Nó sẽ đứng trước, đẩy các số bằng đích lùi sang phải <b>một chỗ</b>.", "It will stand in front, pushing the equal ones <b>one place</b> to the right."] : [`Nó sẽ đứng trước mọi số ${T}.`, `It will stand in front of any ${T}.`] : q.x === T ? ["Nó đứng ngay sau các số nhỏ hơn.", "It stands right behind the smaller values."] : ["Nó sẽ đứng phía sau, không ảnh hưởng gì.", "It will stand behind them, so it changes nothing."], { i: q.i, L: q.L, E: q.E, cnt: true, lines: q.x < T ? [1, 2, 3] : q.x === T ? [1, 4, 5] : [1, 2, 4] }));
    end(eq ? [`Bắt đầu từ ${less}, gồm ${eq} vị trí: <b>${show}</b>.`, `Starting at ${less}, ${eq} place${es(eq)}: <b>${show}</b>.`] : ["Không có số nào bằng đích: danh sách <b>rỗng</b>.", "Nothing equals the target: an <b>empty</b> list."], ["Một lượt duyệt, hai bộ đếm: <b>O(n)</b>, bộ nhớ O(1).", "One pass, two counters: <b>O(n)</b>, with O(1) memory."], ["Vị trí sau khi sắp xếp = <b>số phần tử nhỏ hơn nó</b>. Bài 1365 cũng dùng ý này.", "The place after sorting = <b>how many values are smaller</b>. Problem 1365 uses the same idea."], { L, E, cnt: true, fin: true, lines: [6] });
    return { answer, steps, A, T, n, sorted };
  },

  draw(st, g, { A, T, n, sorted, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("l1", ["mảng ban đầu", "the array as given"], { size: 13 });
    const tone = (x) => (x < T ? "g0" : x === T ? "g2" : "line");
    const R = cells("a", A, (x, i) => (i === st.i ? "g1#" : st.wrong && x === T ? "red#" : st.i > i || st.fin ? tone(x) : "line"), { max: 46, h: 38 });
    if (st.sorted) { y += 8; note("l2", ["sau khi sắp xếp", "after sorting"], { size: 13 }); cells("s", sorted, (x) => (x === T ? "g2#" : "line"), { max: 46, h: 38 }); }
    if (st.cnt) {
      y += 8;
      note("l3", ["chỗ đứng sau khi sắp xếp", "places after sorting"], { size: 13 });
      const cy = y + 21, l = st.L.length;
      for (let i = 0; i < n; i++) { if (i >= l + st.E.length) g.box("e" + i, R.X(i), cy, R.c - 5, 38, { t: "", c: "line", dash: true, fill: "none", r: 7, layer: 0 }); const hit = i >= l && i < l + st.E.length; g.text("ei" + i, R.X(i), cy + 31, i, { size: hit ? 14 : 12.5, bold: hit, c: hit ? "g2" : undefined }); }
      st.L.concat(st.E).forEach((q, i) => g.box("p" + q, R.X(i), cy, R.c - 5, 38, { t: A[q], size: 18, bold: true, r: 7, c: i < l ? "g0" : "g2", fill: i < l ? "tint" : "solid", ink: i < l ? "ink" : undefined }));
      y += 62;
      note("c", [`nhỏ hơn: ${l}, bằng: ${st.E.length}`, `smaller: ${l}, equal: ${st.E.length}`], { size: 15, bold: true, c: "ink" });
    }
    if (st.done) ans(answer.length ? answer.join(", ") : ["rỗng", "empty"]);
    g.text("floor", 0, y, "");
  },
};
