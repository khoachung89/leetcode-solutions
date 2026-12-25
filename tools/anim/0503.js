const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 503, Next Greater Element II. Write the array twice in a row and the circle is gone. Everyone who waits stands in a line that only falls, and each new larger number answers all the smaller ones at the end of it. Viewers play, pause, step or scrub, switch language, change speed and try random three to seven numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 5, 2, 4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 3]] },
    ex1: { name: ["Bằng nhau hết", "All equal"], input: [[7, 7, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(-2, 9))];
  },
  code: [
    ["đáp[i] = −1 với mọi i;     chờ = []", "ans[i] = −1 for all i;     waiting = []"],
    ["với i = 0 … 2n − 1,     x = A[i mod n]:", "for i = 0 … 2n − 1,     x = A[i mod n]:"],
    ["    khi A[cuối hàng chờ] < x:     đáp[nó] = x, bỏ nó khỏi hàng chờ", "    while A[last waiting] < x:     ans[it] = x, take it off"],
    ["    nếu i < n:     thêm i vào hàng chờ", "    if i < n:     add i to the waiting"],
    ["trả về đáp", "return ans"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = Array(n).fill(-1), st = [], S = []; for (let i = 0; i < 2 * n; i++) { const x = A[i % n], P = []; while (st.length && A[st.at(-1)] < x) { const j = st.pop(); answer[j] = x; P.push(j); } if (i < n) st.push(i); S.push({ i, x, P, w: [...st], r: [...answer], z: answer.map((_, q) => S.some((t) => t.P.includes(q)) || P.includes(q)) }); } const sm = n <= 9, none = Array(n).fill(false), sp = S.filter((t) => t.i < n || t.P.length), nm = (v) => num(v);
    push(0, ["Số lớn hơn đầu tiên khi đi vòng", "The first larger number going round"], ["Mảng là một <b>vòng tròn</b>: hết cuối thì quay lại đầu. Với mỗi số, đi tới cho tới khi gặp số <b>lớn hơn nó</b>. Không có thì −1.", "The array is a <b>circle</b>: after the end comes the start again. From each number walk on until you meet a <b>larger one</b>. If there is none, −1."], { u: -1, z: none, w: [] });
    push(0, n <= 8 ? [`[${answer.map(num).join(", ")}]`, `[${answer.map(numE).join(", ")}]`] : [`${n} đáp số`, `${n} answers`], ["Số lớn nhất luôn được −1.", "The largest number always gets −1."], { u: -1, z: none.map(() => true), w: [] });
    push(1, ["Từ mỗi số, đi một vòng?", "Walk round from every number?"], ["Mỗi số có thể phải đi <b>gần hết vòng</b>: O(n²). 10.000 số là tới <b>100 triệu</b> bước.", "Each number may walk <b>almost the full circle</b>: O(n²). 10,000 numbers take up to <b>100 million</b> steps."], { u: -1, z: none, w: [] });
    push(2, ["Trải vòng tròn thành hai lần mảng", "Unroll the circle: the array twice"], ["Số nào chưa có đáp thì <b>đứng chờ</b>. Số mới lớn hơn sẽ trả lời mọi số chờ nhỏ hơn nó. Vì vậy hàng chờ luôn <b>không tăng</b>: chỉ cần nhìn người đứng cuối.", "A number without an answer <b>waits</b>. A larger newcomer answers all smaller ones waiting. So the waiting line <b>never rises</b>: just look at its last."], { u: 0, z: none, w: [], lines: [0] });
    if (sm) sp.forEach((t) => { const two = t.i >= n; push(2, two ? [`Vòng hai: gặp lại ${num(t.x)}`, `Second round: ${numE(t.x)} again`] : [`Gặp ${num(t.x)}`, `Meet ${numE(t.x)}`], t.P.length ? [`Lớn hơn ${t.P.map((j) => `<b>${num(A[j])}</b>`).join(", ")} ở cuối hàng chờ: đó là đáp án của ${t.P.length > 1 ? "các số ấy" : "số ấy"}.${two ? " Vòng hai <b>không ai vào chờ nữa</b>." : ` Rồi ${num(t.x)} vào chờ.`}`, `Larger than ${t.P.map((j) => `<b>${numE(A[j])}</b>`).join(", ")} at the end of the line: it is the answer for ${t.P.length > 1 ? "them" : "that one"}.${two ? " In round two <b>nobody new waits</b>." : ` Then ${numE(t.x)} waits.`}`] : [`Không trả lời được ai${t.w.length > 1 ? ", vì người cuối hàng không nhỏ hơn" : ""}. ${num(t.x)} vào chờ.`, `It answers nobody${t.w.length > 1 ? ", the last one waiting is not smaller" : ""}. ${numE(t.x)} waits.`], { u: t.i + 1, z: t.z, w: t.w, P: t.P, cur: t.i, lines: two ? [1, 2] : t.P.length ? [1, 2, 3] : [1, 3] }); }); else push(2, ["Đi hai vòng", "Go round twice"], [`${num(2 * n)} bước.`, `${numE(2 * n)} steps.`], { u: 0, z: none, w: [], lines: [1, 2, 3] });
    { const L = S[2 * n - 1].w; push(2, ["Hết hai vòng: ai còn chờ thì −1", "After two rounds: −1 for those waiting"], [L.length === 1 ? "Chỉ còn số lớn nhất." : `Còn ${L.length} số, đều bằng số lớn nhất.`, L.length === 1 ? "Only the largest number is left." : `${L.length} numbers are left, all equal to the largest.`], { u: 2 * n, z: none.map(() => true), w: L, lines: [4] }); }
    end([n <= 12 ? `<b>[${answer.map(num).join(", ")}]</b>` : "Mọi số đã có đáp.", n <= 12 ? `<b>[${answer.map(numE).join(", ")}]</b>` : "Every number has its answer."], ["Mỗi số vào chờ một lần, ra một lần: <b>O(n)</b>.", "Each number starts waiting once and leaves once: <b>O(n)</b>."], ["Vòng tròn: <b>đi hai lượt</b>. “Số lớn hơn kế tiếp”: <b>ngăn xếp</b> giữ những ai còn chờ.", "A circle: <b>go round twice</b>. “Next larger”: a <b>stack</b> keeps those still waiting."], { u: 2 * n, z: none.map(() => true), w: [] });
    return { answer, steps, A, n, sm, R: sm ? answer : [], answer };
  },

  draw(st, g, { A, n, sm, R }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const V = [...new Set(A)].sort((a, b) => a - b), hh = (v) => 16 + (V.indexOf(v) * 78) / Math.max(1, V.length - 1), lab = 34, cw = Math.min(34, (W - lab - 6) / (2 * n)), x0 = (W - lab - 2 * n * cw) / 2 + lab, X = (i) => x0 + (i + 0.5) * cw, b0 = y + 134; for (let i = 0; i < 2 * n; i++) { const k = i % n, two = i >= n, hide = two && st.u < 0, cur = i === st.cur, wt = !two && st.w.includes(i), pp = !two && st.P && st.P.includes(i); if (hide) continue; g.box("b" + i, X(i), b0 - hh(A[k]) / 2, cw - 4, hh(A[k]), { t: "", r: 4, c: cur ? "g1" : pp ? "g2" : wt ? "g3" : two ? "line" : "g0", fill: two && !cur ? "none" : "tint", on: cur || wt || pp, dash: two && !cur }); g.text("v" + i, X(i), b0 + 12, mi(A[k]), { size: Math.max(11, Math.min(15, cw * 0.55)), bold: !two || cur, c: cur ? "g1" : two ? "soft" : "ink" }); } if (st.P) st.P.forEach((j) => { const top = Math.min(b0 - hh(A[j]) - 3, b0 - 20); g.line("a" + j, X(j), top, X(st.cur), b0 - hh(st.cur != null ? A[st.cur % n] : 0) - 3, { c: "g2", w: 2, arrow: true, bend: 14 }); }); g.text("al", x0 - 6, b0 + 38, g.t(["đáp", "ans"]), { size: 12.5, c: "soft", a: "end" }); for (let i = 0; i < n; i++) { const f = st.z[i]; g.box("r" + i, X(i), b0 + 38, cw - 3, 26, { t: f ? mi(R[i]) : "", size: Math.max(11, Math.min(14.5, cw * 0.5)), bold: true, r: 5, c: f ? "g2" : "line", fill: f ? "tint" : "none", on: !!(st.P && st.P.includes(i)) }); } y = b0 + 66; note("lg", st.u >= 0 && !st.done ? ["tím: đang chờ", "purple: waiting"] : [" ", " "], { size: 13, c: "g3" }); }
    g.text("floor", 0, y, "");
  },
};
