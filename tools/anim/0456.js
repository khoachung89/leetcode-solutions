const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 456, 132 Pattern. Read from the right and keep the best possible “2”, the largest number that already has something larger before it. The first number below that mark is the “1”, and the pattern is found. Viewers play, pause, step or scrub, switch language, change speed and try random three to nine numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 9, 7, 8, 2, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 4, 2]] },
    ex1: { name: ["Luôn tăng", "Always rising"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(-3, 9))];
  },
  code: [
    ["hai = −∞,     chờ = []          (các ứng viên cho “3”)", "two = −∞,     waiting = []          (candidates for “3”)"],
    ["với x của A, từ phải sang trái:", "for x in A, from right to left:"],
    ["    x < hai:     trả về có          (x là “1”)", "    x < two:     return true          (x is the “1”)"],
    ["    khi số cuối của chờ < x:     hai = số đó, bỏ nó ra", "    while the last waiting < x:     two = that number, take it off"],
    ["    thêm x vào chờ", "    add x to waiting"],
    ["trả về không", "return false"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 12, S = [], st = []; let two = null, answer = false, tr = null; for (let i = n - 1; i >= 0 && !answer; i--) { const x = A[i]; if (two && x < A[two[0]]) { answer = true; tr = [i, two[1], two[0]]; S.push({ i, hit: 1, w: [...st], two: two[0] }); break; } const P = []; while (st.length && A[st[st.length - 1]] < x) P.push(st.pop()); const old = two; if (P.length) two = [P[P.length - 1], i]; st.push(i); S.push({ i, P, w: [...st], two: two ? two[0] : -1, old: old ? old[0] : -1 }); } const sg = (N) => tr.map((i) => N(A[i])).join(", ");
    push(0, ["Tìm ba số theo dạng 1 – 3 – 2", "Find three numbers shaped 1 – 3 – 2"], ["Theo thứ tự từ trái sang: số đầu <b>nhỏ nhất</b>, số giữa <b>lớn nhất</b>, số cuối <b>nằm giữa</b> hai số kia. Không cần đứng cạnh nhau.", "From left to right: the first is <b>smallest</b>, the middle one <b>largest</b>, the last <b>in between</b>. They need not be adjacent."], { u: n });
    push(0, answer ? ["Có", "Yes"] : ["Không có", "No"], answer ? [`Ví dụ <b>${sg(num)}</b>.`, `For example <b>${sg(numE)}</b>.`] : ["Không bộ ba nào có dạng đó.", "No three numbers have that shape."], { u: n, tr: tr || undefined });
    push(1, ["Thử mọi bộ ba?", "Try every triple?"], [`${num(n)} số có ${num((n * (n - 1) * (n - 2)) / 6)} bộ; 200.000 số thì là hơn <b>một triệu tỉ</b>. Kể cả chỉ thử mọi “3” và mọi “2” cũng là O(n²).`, `${numE(n)} number${es(n)} give${n === 1 ? "s" : ""} ${numE((n * (n - 1) * (n - 2)) / 6)}; 200,000 give over <b>a million billion</b>. Even trying each “3” with each “2” is O(n²).`], { u: n });
    push(2, ["Đi từ phải sang, nhớ số “2” tốt nhất", "Go from the right, keep the best “2”"], ["Một số làm “2” được khi trước nó có <b>số lớn hơn</b>. Nhớ số “2” <b>lớn nhất</b> như vậy: gặp số nào nhỏ hơn nó là có ngay “1”.", "A number can be the “2” if something <b>larger</b> stands before it. Keep the <b>largest</b> such “2”: any smaller number met next is the “1”."], { u: n, w: [], lines: [0] });
    if (sm) S.forEach((t) => { const x = A[t.i]; if (t.hit) push(2, [`${num(x)} < ${num(A[t.two])}: tìm thấy “1”`, `${numE(x)} < ${numE(A[t.two])}: here is the “1”`], [`Bộ ba <b>${sg(num)}</b>.`, `The triple <b>${sg(numE)}</b>.`], { u: t.i, w: t.w, cur: t.i, two: t.two, tr, lines: [1, 2] }); else push(2, [`Gặp ${num(x)}`, `Meet ${numE(x)}`], t.P.length ? [`Lớn hơn ${t.P.map((j) => num(A[j])).join(", ")} đang chờ: các số ấy làm “2” được vì đã có “3” là ${num(x)}. Lớn nhất là <b>${num(A[t.two])}</b>.`, `Above the waiting ${t.P.map((j) => numE(A[j])).join(", ")}: each can be a “2” now, with ${numE(x)} as the “3”. The largest is <b>${numE(A[t.two])}</b>.`] : [t.old >= 0 ? `Không nhỏ hơn ${num(A[t.old])}, cũng không lớn hơn số nào đang chờ. Vào chờ làm “3”.` : t.w.length > 1 ? "Không lớn hơn số cuối đang chờ. Vào chờ làm “3”." : "Vào chờ, sau này có thể là “3” hoặc “2”.", t.old >= 0 ? `Not below ${numE(A[t.old])} and not above the last one waiting. It waits as a “3”.` : t.w.length > 1 ? "Not above the last one waiting. It waits as a “3”." : "It waits; later it may be a “3” or a “2”."], { u: t.i, w: t.w, P: t.P, cur: t.i, two: t.two, lines: t.P.length ? [1, 3, 4] : [1, 4] }); }); else push(2, ["Đi hết từ phải sang", "All the way from the right"], [answer ? "Gặp được một số “1”." : "Không gặp số “1” nào.", answer ? "A “1” turns up." : "No “1” turns up."], { u: n, w: [], lines: [1, 2, 3, 4] });
    if (!answer) push(2, ["Hết mảng mà không có “1”", "The end, and no “1”"], ["Trả về <b>không</b>.", "Return <b>false</b>."], { u: 0, w: [], two: two ? two[0] : -1, lines: [5] });
    end(answer ? ["<b>Có</b> dạng 1 – 3 – 2.", "<b>Yes</b>, the pattern is there."] : ["<b>Không có</b> dạng 1 – 3 – 2.", "<b>No</b>, the pattern is not there."], ["Mỗi số vào chờ một lần, ra một lần: <b>O(n)</b>.", "Each number starts and stops waiting once: <b>O(n)</b>."], ["Ba vai trò: đi theo chiều mà <b>chỉ cần nhớ một số tốt nhất</b>, ngăn xếp lo phần còn lại.", "Three roles: walk in the direction where <b>one best number is enough</b>, and let a stack do the rest."], { u: 0, w: [], tr: tr || undefined });
    return { answer, steps, A: sm ? A : [], n, sm, answer };
  },

  draw(st, g, { A, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const V = [...new Set(A)].sort((a, b) => a - b), hh = (v) => 18 + (V.indexOf(v) * 92) / Math.max(1, V.length - 1), cw = Math.min(46, (W - 10) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, b0 = y + 142, nm = ["1", "3", "2"]; A.forEach((v, i) => { const k = st.tr ? st.tr.indexOf(i) : -1, cur = i === st.cur, wt = st.w && st.w.includes(i), pp = st.P && st.P.includes(i), unseen = i < st.u && st.w; g.box("b" + i, X(i), b0 - hh(v) / 2, cw - 6, hh(v), { t: "", r: 5, c: k >= 0 ? "g2" : cur ? "g1" : pp || i === st.two ? "g2" : wt ? "g3" : st.w && !unseen ? "soft" : "g0", fill: k >= 0 ? "solid" : "tint", on: cur || wt || pp || i === st.two, dim: st.w && !unseen && !cur && !wt && !pp && k < 0 && i !== st.two }); g.text("v" + i, X(i), b0 + 13, mi(v), { size: Math.min(16, cw * 0.55), bold: true, c: k >= 0 ? "g2" : cur ? "g1" : "ink" }); if (k >= 0) g.text("k" + i, X(i), b0 - hh(v) - 13, "“" + nm[k] + "”", { size: 15, bold: true, c: "g2" }); }); if (st.two >= 0 && !st.tr) { const yy = b0 - hh(A[st.two]); g.line("lv", X(0) - cw / 2, yy, X(n - 1) + cw / 2, yy, { c: "g2", w: 1.8, dash: true, layer: 2 }); } y = b0 + 30; note("tw", st.w && !st.done ? (st.two >= 0 ? [`“2” tốt nhất: ${mi(A[st.two])}`, `best “2”: ${mi(A[st.two])}`] : ["chưa có “2” nào", "no “2” yet"]) : [" ", " "], { size: 15, bold: true, c: "g2" }); note("lg", st.w && !st.done ? ["tím: đang chờ làm “3”", "purple: waiting to be a “3”"] : [" ", " "], { size: 13, c: "g3" }); }
    if (st.done) ans(answer ? ["có", "true"] : ["không", "false"]);
    g.text("floor", 0, y, "");
  },
};
