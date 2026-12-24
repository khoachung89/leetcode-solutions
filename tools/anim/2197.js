const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2197, Replace Non-Coprime Numbers in Array. A stack holds numbers that no longer clash, and each new number merges with the top as long as they share a factor. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a stack merging visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 4, 3, 2, 7, 6, 2]] },
    ones: { name: ["Có số 1", "With ones"], input: [[2, 2, 1, 1, 3, 3, 3]] },
    chain: { name: ["Gộp dây chuyền", "Chain of merges"], input: [[3, 5, 7, 105]] },
  },
  random() { const V = [2, 3, 4, 5, 6, 7, 9, 10, 1, 15]; return [Array.from({ length: 5 + Math.floor(Math.random() * 3) }, () => V[Math.floor(Math.random() * V.length)])]; },
  code: [
    ["ngăn xếp = []", "stack = []"],
    ["với mỗi x trong dãy:", "for each x in the array:"],
    ["    khi còn đỉnh và gcd(đỉnh, x) > 1:", "    while there is a top and gcd(top, x) > 1:"],
    ["        lấy đỉnh ra;  x = lcm(đỉnh, x)", "        pop the top;  x = lcm(top, x)"],
    ["    đặt x lên ngăn xếp", "    push x"],
    ["return ngăn xếp", "return the stack"],
  ],

  record([A]) {
    const n = A.length, gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; }, small = n <= 8 && A.every((x) => x < 1000), s = [], log = []; A.forEach((x0, i) => { let x = x0; const ms = [], b4 = small ? [...s] : null; while (s.length) { const t = s.at(-1), g = gcd(t, x); if (g === 1) break; s.pop(); const l = (t / g) * x; ms.push({ t, x, g, l }); x = l; } s.push(x); if (small) log.push({ i, x0, x, ms, b4, af: [...s] }); });
    if (n <= 300) { const B = [...A]; for (;;) { const c = []; for (let i = 0; i + 1 < B.length; i++) if (gcd(B[i], B[i + 1]) > 1) c.push(i); if (!c.length) break; const i = c[c.length >> 1]; B.splice(i, 2, (B[i] / gcd(B[i], B[i + 1])) * B[i + 1]); } if (B.join() !== s.join()) throw new Error("merging in another order disagrees"); }
    const big = small && s.every((x) => x < 1e6), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = big ? { i: -1, s: [] } : {}, f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ",");
    push(0, ["Gộp hai số cạnh nhau còn ước chung", "Merge neighbours that share a factor"], ["Hai số cạnh nhau có <b>ước chung lớn hơn 1</b> thì thay cả hai bằng <b>bội chung nhỏ nhất</b>. Làm tới khi không còn cặp nào. Dãy còn lại là gì?", "Two neighbours sharing <b>a factor above 1</b> are replaced by their <b>least common multiple</b>. Repeat until no such pair remains. What is left?"], S);
    push(1, ["Dò lại từ đầu sau mỗi lần gộp?", "Rescan after every merge?"], ["Gộp xong, số mới lại có thể <b>vướng số bên trái</b>. Dò lại từ đầu mỗi lần thì tới <b>n² bước</b>, mà n là 100\u00a0000.", "After a merge the new number may <b>clash with its left neighbour</b>. Rescanning each time is <b>n² steps</b>, with n at 100,000."], S);
    push(2, ["Bên trái luôn sạch", "Keep the left side clean"], ["Giữ các số <b>đã yên</b> trong ngăn xếp. Số mới chỉ có thể vướng với <b>đỉnh</b>. Gộp xong thì xét tiếp với đỉnh kế.", "Keep <b>settled</b> numbers on a stack. A new number can clash only with <b>the top</b>. After merging, check the next top."], { ...S, lines: [0, 1, 2] });
    if (big) log.forEach((l) => { const c = l.ms.length, m = l.ms; push(2, c ? [`Số ${l.x0}: gộp thành ${f(l.x)}`, `${l.x0}: merged into ${e(l.x)}`] : [`Số ${l.x0}: đặt lên`, `${l.x0}: push it`], c ? [c === 1 ? `Cùng chia hết cho ${m[0].g} với đỉnh <b>${f(m[0].t)}</b>, nên gộp lại.` : `Vướng đỉnh, gộp xong <b>lại vướng tiếp</b>: ${c} lần gộp liền.`, c === 1 ? `It shares ${m[0].g} with the top, <b>${e(m[0].t)}</b>, so they merge.` : `It clashes with the top, and <b>clashes again</b> after merging: ${c} merges in a row.`] : l.b4.length ? [`Không có ước chung với đỉnh <b>${f(l.b4.at(-1))}</b>.`, `It shares nothing with the top, <b>${e(l.b4.at(-1))}</b>.`] : ["Ngăn xếp đang trống.", "The stack is empty."], { i: l.i, s: l.af, mg: c, calc: c ? [...m.slice(0, 3).map((q) => ({ t: `lcm(${f(q.t)}, ${f(q.x)}) = ${f(q.l)}`, c: "g1" }))] : undefined, lines: c ? [1, 2, 3, 4] : [1, 2, 4] }); });
    else push(2, ["Đi hết dãy", "Go through the array"], ["Mỗi số vào ngăn xếp <b>một lần</b>, bị lấy ra <b>nhiều nhất một lần</b>.", "Each number goes on the stack <b>once</b> and comes off <b>at most once</b>."], { lines: [1, 2, 3, 4] });
    const F = big ? { i: n, s: [...s], end: true } : {}, w = big && s.length <= 5; push(3, w ? [`Kết quả: ${s.map(f).join(", ")}`, `Result: ${s.map(e).join(", ")}`] : ["Kết quả", "Result"], [`Còn <b>${f(s.length)} số</b>, hai số cạnh nhau nào cũng không có ước chung.`, `<b>${e(s.length)} ${s.length === 1 ? "number is" : "numbers are"}</b> left${s.length === 1 ? "" : ", and no neighbours share a factor"}.`], { ...F, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Nhiều nhất <b>n lần gộp</b>, mỗi lần một phép gcd.", "At most <b>n merges</b>, each with one gcd."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Gộp theo thứ tự nào cũng ra <b>cùng kết quả</b>, nên chọn thứ tự dễ nhất: <b>trái sang phải với ngăn xếp</b>.", "Any merging order gives <b>the same result</b>, so take the easiest: <b>left to right with a stack</b>."], F);
    return { answer: s, steps, A, n, small: big };
  },

  draw(st, g, { A, n, small }) {
    const { W, vi } = g; if (!small) { g.text("big", W / 2, 60, [`dãy ${n} số`, `${n} ${n === 1 ? "number" : "numbers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(66, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y = 28; A.forEach((x, i) => g.box("a" + i, X(i), y, u - 9, 40, { t: String(x), size: 17, bold: true, c: i === st.i ? "g1" : "g0", fill: i === st.i ? "tint" : i < st.i ? "none" : "pane", on: i === st.i, dim: i < st.i, dash: i < st.i, r: 6 })); const m = Math.max(st.s.length, 1), w = Math.min(84, (W - 12) / Math.max(m, 4)), x0 = W / 2 - (Math.max(m, 4) * w) / 2, y2 = 116; g.box("tray", W / 2, y2, Math.max(m, 4) * w + 8, 56, { c: "line", fill: "pane", r: 8, layer: 0 }); st.s.forEach((x, i) => { const top = i === m - 1 && !st.end; g.box("s" + i, x0 + (i + 0.5) * w, y2, w - 8, 42, { t: String(x), size: String(x).length > 5 ? 14 : 18, bold: true, c: st.end ? "g2" : top && st.mg ? "g1" : "g3", fill: "tint", on: top, r: 6, layer: 1 }); });
    g.text("cap", W / 2, y2 + 46, st.end ? ["dãy cuối cùng", "the final array"] : ["ngăn xếp, đỉnh ở bên phải", "the stack, top on the right"], { size: 14 }); g.text("floor", 0, y2 + 62, "");
  },
};
