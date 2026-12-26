const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3903, Smallest Stable Index I. The prefix maximum can be carried along and the suffix minima prepared by one backward pass, so every index is checked in O(1). Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 1, 9, 2, 10, 11], 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 0, 1, 4], 3] },
    ex1: { name: ["Không có chỗ nào", "No stable index"], input: [[4, 3, 2, 1], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(0, 12)), r(0, 5)];
  },
  code: [
    "cur = nums[-1]",
    "for i in range(n - 1, -1, -1):",
    "    cur = min(cur, nums[i]);  suffix_min[i] = cur",
    "prefix_max = nums[0]",
    "for i in range(n):",
    "    prefix_max = max(prefix_max, nums[i])",
    "    if prefix_max - suffix_min[i] <= k: return i",
    "return -1",
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = [...A], P = [...A], sm = n <= 12;
    for (let i = n - 2; i >= 0; i--) M[i] = Math.min(M[i + 1], A[i]);
    for (let i = 1; i < n; i++) P[i] = Math.max(P[i - 1], A[i]);
    const answer = A.findIndex((_, i) => P[i] - M[i] <= K), plain = A.findIndex((_, i) => Math.max(...A.slice(0, i + 1)) - Math.min(...A.slice(i)) <= K), last = answer < 0 ? n - 1 : answer;
    if (plain !== answer) throw new Error("prefix and suffix arrays differ from brute force");
    const f = (t) => [num(t), numE(t)], [kv, ke] = f(K);
    push(0, [`Chỉ số đầu tiên có hiệu không quá ${kv}`, `The first index whose gap is at most ${ke}`], ["Hiệu tại i = số lớn nhất từ đầu <b>tới i</b> trừ số nhỏ nhất <b>từ i</b> tới cuối.", "The gap at i = the largest from the start <b>up to i</b> minus the smallest <b>from i</b> to the end."]);
    push(0, answer < 0 ? ["Không có chỉ số nào: −1", "No such index: −1"] : [`Đáp án là chỉ số ${answer}`, `The answer is index ${answer}`], answer < 0 ? [`Hiệu nào cũng lớn hơn ${kv}.`, `Every gap is above ${ke}.`] : [`Tại đó ${num(P[answer])} − ${num(M[answer])} = <b>${num(P[answer] - M[answer])}</b>, không quá ${kv}.`, `There ${numE(P[answer])} − ${numE(M[answer])} = <b>${numE(P[answer] - M[answer])}</b>, at most ${ke}.`], { hit: 1 });
    push(1, ["Với mỗi i, quét lại cả hai phía?", "Rescan both sides for each i?"], [`Mỗi chỉ số phải đọc ${n + 1} ô, tối đa ${n} × ${n + 1} = <b>${num(n * (n + 1))}</b> lần đọc cho ${n} số. Phần lớn là đọc lại.`, `Each index reads ${n + 1} slots, up to ${n} × ${n + 1} = <b>${numE(n * (n + 1))}</b> reads for ${n} number${es(n)}. Most are repeats.`], { scan: 1 });
    push(1, ["Ý chính: dùng lại kết quả của ô bên cạnh", "Key idea: reuse the neighbouring result"], ["Max tính dần từ <b>trái sang phải</b>. Min tính dần từ <b>phải sang trái</b>, nên phải chuẩn bị trước.", "The max grows from <b>left to right</b>. The min grows from <b>right to left</b>, so prepare it first."]);
    push(2, ["Lập hàng min phải, đi từ cuối", "Build the suffix minima from the end"], [`Bắt đầu với số cuối: ${num(A[n - 1])}.`, `Start from the last number: ${numE(A[n - 1])}.`], { mf: n, lines: [0] });
    if (sm) for (let i = n - 1; i >= 0; i--) push(2, [`Ô ${i}: min phải = ${num(M[i])}`, `Slot ${i}: suffix min = ${numE(M[i])}`], i === n - 1 ? ["Từ ô cuối tới cuối chỉ có chính nó.", "From the last slot to the end there is only itself."] : [`Nhỏ hơn trong hai số ${num(M[i + 1])} và ${num(A[i])}.`, `The smaller of ${numE(M[i + 1])} and ${numE(A[i])}.`], { mf: i, now: i, lines: [1, 2] });
    if (sm) for (let i = 0; i <= last; i++) { const d = P[i] - M[i], ok = d <= K; push(2, [`Ô ${i}: ${num(P[i])} − ${num(M[i])} = ${num(d)}, ${ok ? "được" : "quá " + kv}`, `Slot ${i}: ${numE(P[i])} − ${numE(M[i])} = ${numE(d)}, ${ok ? "fine" : "above " + ke}`], ok ? [`Không quá ${kv}: <b>dừng</b>, đây là chỉ số đầu tiên.`, `At most ${ke}: <b>stop</b>, this is the first such index.`] : [i && P[i] === P[i - 1] ? `Max trái vẫn là ${num(P[i])}. Đi tiếp.` : `Max trái bây giờ là ${num(P[i])}. Đi tiếp.`, i && P[i] === P[i - 1] ? `The prefix max is still ${numE(P[i])}. Go on.` : `The prefix max is now ${numE(P[i])}. Go on.`], { mf: 0, u: i, now: i, lines: i ? [4, 5, 6] : [3, 4, 5, 6] }); }
    end(answer < 0 ? ["Không ô nào đạt: trả về <b>−1</b>.", "No slot qualifies: return <b>−1</b>."] : [`Trả về chỉ số <b>${answer}</b>.`, `Return the index <b>${answer}</b>.`], ["Một lượt ngược, một lượt xuôi: <b>O(n)</b>, thêm một mảng phụ.", "One pass back, one pass forward: <b>O(n)</b>, with one extra array."], ["Cần <b>max, min hay tổng</b> của mọi thứ bên trái hoặc bên phải? Dùng <b>mảng tiền tố, hậu tố</b>.", "Need the <b>max, min or sum</b> of everything to the left or right? Use <b>prefix and suffix arrays</b>."], { mf: 0, u: last, lines: [answer < 0 ? 7 : 6] });
    return { answer, steps, A, K, n, M, P, sm };
  },

  draw(st, g, { A, K, n, M, P, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    if (!sm) note("c", ["(mảng không tiện vẽ)", "(array not practical to draw)"]);
    else {
      const rows = [A], side = [["nums", "nums"]], u = st.u ?? -1;
      if (st.mf !== undefined) { rows.push(A.map((_, i) => (i <= u ? P[i] : "")), A.map((_, i) => (i >= st.mf ? M[i] : "")), A.map((_, i) => (i <= u ? P[i] - M[i] : ""))); side.push(["max trái", "prefix max"], ["min phải", "suffix min"], ["hiệu", "gap"]); }
      table("t", rows, (v, i, j) => { if (v === "") return "line~"; if (i === 0) return st.hit && j === answer ? "g2#" : j === st.now ? "g1#" : "g0"; if (i === 3) return v <= K ? "g2#" : j === st.now ? "red#" : "red"; return (i === 1 ? "g3" : "g4") + (j === st.now ? "!" : ""); }, { side, sw: 74, max: 46, h: 38, top: A.map((_, i) => i) });
      note("k", [`k = ${K}: hiệu phải từ ${K} trở xuống`, `k = ${K}: the gap must be ${K} or less`], { size: 13.5 });
    }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
