const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2899, Last Visited Integers. Keep every positive number in a list as it appears and count the current run of -1 values; the k-th -1 in a run reads the k-th number from the end of the list. Viewers play, pause, step or scrub, switch language, change speed and try random mixes of positive numbers and -1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 8, -1, -1, 3, -1, -1, -1, -1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, -1, -1, -1]] },
    ex1: { name: ["Chưa gặp số nào", "Nothing seen yet"], input: [[-1, -1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(5, 9), () => (r(0, 1) ? r(1, 9) : -1)); return [A];
  },
  code: [
    "seen, ans, k = [], [], 0",
    "for x in nums:",
    "    if x == -1:",
    "        k += 1",
    "        ans.append(seen[-k] if k <= len(seen) else -1)",
    "    else:",
    "        seen.append(x)",
    "        k = 0",
    "return ans",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, brute = [], pop = [], st0 = []; A.forEach((x, i) => { if (x > 0) { st0.push(x); return; } pop.push(st0.length ? st0.pop() : -1); let j = i, c = 0; while (j >= 0 && A[j] === -1) { c++; j--; } for (; j >= 0; j--) if (A[j] > 0 && --c === 0) break; brute.push(j >= 0 ? A[j] : -1); });
    const S = A.filter((x) => x > 0), q = A.length - S.length, answer = [], L = (a) => (a.length ? a.map(num).join(", ") : "–"), bad = String(pop) !== String(brute);
    push(0, ["Mỗi −1 là một câu hỏi: “lúc nãy gặp số nào?”", "Each −1 asks: “which number did we see?”"], ["Trong một chuỗi −1 liên tiếp, dấu thứ <b>k</b> muốn biết số dương gần nhất <b>thứ k</b> tính ngược về trước. Không đủ k số thì trả lời −1.", "Within a run of consecutive −1 values, the <b>k-th</b> one wants the <b>k-th</b> most recent positive number. With fewer than k numbers, the reply is −1."], { i: -1, m: 0 });
    push(0, q ? [`Các câu trả lời: ${L(brute)}`, `The replies: ${L(brute)}`] : ["Không có câu hỏi nào", "There are no questions"], q ? [`Có ${q} dấu −1 nên có ${q} câu trả lời, theo đúng thứ tự.`, `−1 appears ${q === 1 ? "once" : q + " times"}, so there ${q === 1 ? "is 1 reply" : "are " + q + " replies, in order"}.`] : ["Mảng không có dấu −1: kết quả là danh sách rỗng.", "The array has no −1, so the result is an empty list."], { i: -1, m: 0, o: brute });
    push(1, ["Lấy ra rồi bỏ đi như ngăn xếp?", "Pop them off like a stack?"], bad ? [`Bỏ số vừa đọc thì chuỗi −1 sau <b>không còn gì để đọc</b>: ra ${L(pop)}, sai. Các số đã gặp không hề mất đi.`, `If a number is thrown away once read, a later run of −1 has <b>nothing left to read</b>: ${L(pop)}, wrong. Seen numbers never disappear.`] : ["Ở đây tình cờ vẫn đúng, nhưng khi có <b>hai chuỗi −1</b> thì chuỗi sau không còn gì để đọc. Các số đã gặp không hề mất đi.", "Here it happens to work, but with <b>two runs</b> of −1 the later run finds nothing left. Seen numbers never disappear."], { i: -1, m: 0, o: pop, w: brute });
    push(1, ["Giữ nguyên danh sách, chỉ đếm k", "Keep the list, only count k"], ["Lưu mọi số dương theo thứ tự gặp. <b>k</b> tăng khi gặp −1 và <b>về 0</b> khi gặp số dương. Câu trả lời nằm ở chỗ thứ k tính từ cuối.", "Store every positive number in order. <b>k</b> grows at each −1 and goes <b>back to 0</b> at a positive number. The reply sits k places from the end."], { i: -1, m: 0 });
    push(2, ["Danh sách rỗng, k là 0", "An empty list, and k is 0"], ["Đi từ trái sang phải một lượt.", "Walk once from left to right."], { i: -1, m: 0, k: 0, lines: [0] });
    let m = 0, k = 0; A.forEach((x, i) => { if (x > 0) { m++; const was = k; k = 0; push(2, [`Gặp ${num(x)}: cất vào danh sách`, `${num(x)}: store it in the list`], was ? [`Chuỗi −1 bị ngắt nên k từ ${was} <b>về 0</b>.`, `The run of −1 is broken, so k drops from ${was} <b>back to 0</b>.`] : [`Danh sách có ${m} số.`, `The list holds ${m} number${es(m)}.`], { i, m, k, fresh: 1, o: [...answer], lines: [5, 6, 7] }); return; } k++; const at = m - k, v = at >= 0 ? S[at] : -1; answer.push(v); push(2, at >= 0 ? [`−1 thứ ${k}: trả lời ${num(v)}`, `−1 number ${k} of the run: reply ${num(v)}`] : [`−1 thứ ${k}: trả lời −1`, `−1 number ${k} of the run: reply −1`], at >= 0 ? [`Số thứ ${k} tính từ cuối danh sách là <b>${num(v)}</b>.`, `Number ${k} counted from the end of the list is <b>${num(v)}</b>.`] : [`Danh sách ${m ? "chỉ có " + m + " số" : "chưa có số nào"}, không đủ ${k}.`, `The list has ${m ? "only " + m : "no"} number${es(m)}, fewer than ${k}.`], { i, m, k, at, o: [...answer], lines: [2, 3, 4] }); });
    if (String(answer) !== String(brute)) throw new Error("recorded run differs from the scan back");
    end(q ? [`Kết quả: <b>${L(answer)}</b>.`, `The result: <b>${L(answer)}</b>.`] : ["Không có −1: danh sách <b>rỗng</b>.", "No −1 at all: an <b>empty</b> list."], ["Mỗi phần tử một bước: <b>O(n)</b>. Quét ngược lại từ mỗi −1 thì tốn O(n²).", "One step per element: <b>O(n)</b>. Scanning back from every −1 would take O(n²)."], ["Hỏi “phần tử gần nhất thứ k”? Giữ danh sách <b>chỉ thêm vào cuối</b> và đọc theo chỉ số từ cuối.", "Asked for the “k-th most recent”? Keep a list that <b>only grows at the end</b> and index from the back."], { i: -1, m: S.length, o: [...answer], lines: [8] });
    return { answer, steps, A, S, q };
  },

  draw(st, g, { A, S, q }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const M = (v) => String(v).replace("-", "−");
    note("la", ["mảng", "array"], { size: 13 });
    cells("a", A.map(M), (v, i) => (i === st.i ? "g1#" : A[i] < 0 ? "g3" : st.i > i || st.done || st.m > 0 && i < st.i ? "g0" : "g0"), { max: 46, h: 36, idx: false });
    y += 4;
    note("lb", ["các số đã gặp", "numbers seen"], { size: 13 });
    if (S.length) { const R = cells("s", S.map((v, i) => (i < st.m ? String(v) : "")), (v, i) => (i >= st.m ? "line~" : i === st.at ? "g2#" : st.fresh && i === st.m - 1 ? "g1#" : "g0"), { max: 46, h: 36, idx: false }); S.forEach((v, i) => { if (st.k > 0 && i < st.m) g.text("d" + i, R.X(i), y + 2, String(st.m - i), { size: 12.5, bold: true, c: i === st.at ? "g2" : "soft" }); }); y += 14; } else note("e", ["(chưa có số nào)", "(none)"], { c: "soft" });
    note("k", st.k === undefined ? [" ", " "] : [`k = ${st.k}`, `k = ${st.k}`], { size: 17, bold: true, c: "g1" });
    note("lc", ["câu trả lời", "replies"], { size: 13 });
    if (q) { const o = st.o || []; cells("o", arrq(q).map((i) => (i < o.length ? M(o[i]) : "")), (v, i) => (i >= o.length ? "line~" : st.w ? (o[i] === st.w[i] ? "g2" : "red#") : st.i >= 0 && i === o.length - 1 && !st.fresh ? "g2#" : "g2"), { max: 46, h: 36, idx: false }); } else note("e2", ["(rỗng)", "(empty)"], { c: "soft" });
    function arrq(n) { return Array.from({ length: n }, (_, i) => i); }
    g.text("floor", 0, y, "");
  },
};
