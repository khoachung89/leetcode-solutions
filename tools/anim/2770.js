const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2770, Maximum Number of Jumps to Reach the Last Index. Jumps only go forward, so place j depends on places before it. For each j, look back at every reachable place whose value is close enough and take the longest way plus one. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with a small target.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 7, 4, 2, 1, 3], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 6, 4, 1, 2], 2] },
    ex1: { name: ["Không tới được cuối", "The end cannot be reached"], input: [[1, 3, 6, 4, 1, 2], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(1, 9)), r(1, 5)];
  },
  code: [
    ["bước[0] = 0,     các ô khác = −1          (chưa tới được)", "jumps[0] = 0,     others = −1          (not reachable yet)"],
    ["với mỗi j từ 1,     với mỗi i trước j:", "for each j from 1,     for each i before j:"],
    ["    i tới được   và   |nums[j] − nums[i]| ≤ target:", "    i is reachable   and   |nums[j] − nums[i]| ≤ target:"],
    ["        bước[j] = max(bước[j],   bước[i] + 1)", "        jumps[j] = max(jumps[j],   jumps[i] + 1)"],
    ["trả về bước[cuối]", "return jumps[last]"],
  ],

  record([A, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => Math.abs(v) < 1000), D = Array(n).fill(-1), P = Array(n).fill(-1), T = []; D[0] = 0; for (let j = 1; j < n; j++) { const S = []; for (let i = 0; i < j; i++) if (D[i] >= 0 && Math.abs(A[j] - A[i]) <= t) { S.push(i); if (D[i] + 1 > D[j]) { D[j] = D[i] + 1; P[j] = i; } } if (sm) T.push({ j, S, d: D[j], p: P[j] }); } const answer = D[n - 1], path = []; if (answer >= 0) for (let i = n - 1; i >= 0; i = P[i]) path.unshift(i); const gr = [0]; if (sm) for (let j = 1; j < n; j++) if (Math.abs(A[j] - A[gr.at(-1)]) <= t) gr.push(j); const stuck = sm && gr.at(-1) !== n - 1;
    push(0, ["Nhảy tới cuối với nhiều bước nhất", "Reach the end in the most jumps"], [`Chỉ nhảy sang phải. Hai giá trị ở hai đầu bước nhảy lệch nhau <b>không quá ${num(t)}</b>.`, `Only jump right. The two values of a jump differ by <b>at most ${numE(t)}</b>.`], {});
    push(0, answer >= 0 ? [`Nhiều nhất ${num(answer)} bước`, `At most ${numE(answer)} jump${es(answer)}`] : ["Không tới được cuối", "The end cannot be reached"], answer >= 0 ? (sm ? [`<b>${path.map((i) => A[i]).join(" → ")}</b>.`, `<b>${path.map((i) => A[i]).join(" → ")}</b>.`] : ["Đi qua càng nhiều ô càng tốt.", "Visit as many cells as possible."]) : ["Trả về <b>−1</b>.", "Return <b>−1</b>."], { path });
    push(1, ["Luôn nhảy tới ô gần nhất được phép?", "Always take the nearest legal jump?"], stuck ? [`Sẽ <b>kẹt ở số ${A[gr.at(-1)]}</b>, không tới được cuối.`, `It <b>gets stuck at ${A[gr.at(-1)]}</b> and never reaches the end.`] : ["Ở đây may mắn tới nơi, nhưng cách này có thể <b>bị kẹt</b>.", "Lucky here, but this way can <b>get stuck</b>."], { path: gr, bad: stuck });
    push(2, ["Hỏi: bước cuối tới j từ đâu?", "Ask: where did the last jump to j start?"], ["Từ một ô i đứng trước, đã tới được và giá trị đủ gần. Lấy đường <b>dài nhất</b> tới i, cộng 1.", "From some earlier reachable i with a close enough value. Take the <b>longest</b> way to i, plus 1."], { k: 1, lines: [0, 1] });
    T.forEach((q) => push(2, [q.d < 0 ? `Tới số ${A[q.j]}: chưa có đường` : `Tới số ${A[q.j]}: ${q.d} bước`, q.d < 0 ? `To ${A[q.j]}: no way` : `To ${A[q.j]}: ${q.d} jump${es(q.d)}`], q.d < 0 ? ["Không ô tới được nào đủ gần.", "No reachable cell is close enough."] : [`${q.S.length > 1 ? `${q.S.length} ô nhảy tới được. Tốt nhất là` : "Chỉ từ"} số <b>${A[q.p]}</b>: ${q.d - 1} + 1.`, `${q.S.length > 1 ? `${q.S.length} cells can jump here. The best is` : "Only from"} <b>${A[q.p]}</b>: ${q.d - 1} + 1.`], { k: q.j + 1, ...q, on: true, lines: q.d < 0 ? [1, 2] : [1, 2, 3] })); if (!sm) push(2, ["Xét từng ô từ trái sang", "Work through the cells"], ["Mỗi ô nhìn lại mọi ô trước nó.", "Each looks back at all before it."], { lines: [1, 2, 3] });
    end(answer >= 0 ? [`Nhiều nhất <b>${num(answer)}</b> bước.`, `At most <b>${numE(answer)}</b> jump${es(answer)}.`] : ["Không tới được: <b>−1</b>.", "Not reachable: <b>−1</b>."], ["Mỗi cặp xét một lần: <b>O(n²)</b>.", "Each pair once: <b>O(n²)</b>."], ["Chỉ đi về phía trước? Thứ tự trái sang phải là đủ để tìm <b>đường dài nhất</b>.", "Only forward moves? Left-to-right order is enough for the <b>longest path</b>."], { path, k: sm ? n : 0, lines: [4] });
    return { answer, steps, A, t, D, sm, n, tv: num(t), tE: numE(t), out: num(answer), outE: numE(answer), bad: answer < 0 };
  },

  draw(st, g, { A, t, D, sm, n, tv, tE, out, outE, bad }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { y += 50; const top = y, P = st.path && st.path.length ? st.path : null, C = cells("a", A, (_, i) => (st.on ? (i === st.j ? "g1!" : i > st.j ? "-" : i === st.p ? "g2!" : st.S.includes(i) ? "g0" : "") : P ? (P.includes(i) ? (st.bad ? "red!" : "g2!") : "-") : ""), { max: 46 }); const arc = (k, a, b, c, w) => g.line(k, C.X(a), top - 2, C.X(b), top - 2, { c, w, bend: Math.min(44, 12 + (C.X(b) - C.X(a)) * 0.16), arrow: true }); if (st.on) st.S.forEach((i) => arc("s" + i, i, st.j, i === st.p ? "g2" : "soft", i === st.p ? 3 : 1.6)); else if (P) P.forEach((i, q) => { if (q) arc("p" + i, P[q - 1], i, st.bad ? "red" : "g2", 2.6); }); if (st.k) { note("dn", ["số bước nhiều nhất tới mỗi ô:", "most jumps to each cell:"], { size: 13 }); cells("d", A.map((_, i) => (i < st.k ? (D[i] < 0 ? "✗" : String(D[i])) : "")), (v, i) => (i >= st.k ? "~" : st.on && i === st.j ? (D[i] < 0 ? "red!" : "g1!") : v === "✗" ? "red" : st.on && i === st.p ? "g2!" : ""), { max: 46, h: 30, idx: false }); } }
    chips("z", [[`lệch ≤ ${tv}`, `differ ≤ ${tE}`]], () => "soft", { size: 13 });
    if (st.done) ans(bad ? "−1" : [`${out} bước`, `${outE} jump${outE === "1" ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
