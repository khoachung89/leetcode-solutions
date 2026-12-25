const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4063, Longest Subarray Divisible by K with At Most One Negation I. A subarray counts when its sum divides by k, possibly after flipping the sign of one number x, which lowers the sum by 2x. Keep the remainders of 2x in a set while the right end moves. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 4, 2, 6], 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 1, 2], 3] },
    ex1: { name: ["Có số âm", "With negatives"], input: [[-4, 2, -6, 1], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(-4, 9)), r(3, 11)];
  },
  code: [
    ["với mỗi đầu trái:", "for each left end:"],
    ["    S = 0, tập = {}", "S = 0, set = {}"],
    ["    với mỗi đầu phải, thêm x:", "    for each right end, add x:"],
    ["        S += x, thêm 2x mod k vào tập", "        S += x, put 2x mod k into the set"],
    ["        nếu S mod k = 0 hoặc S mod k có trong tập:", "        if S mod k = 0 or S mod k is in the set:"],
    ["            dài = max(dài, số phần tử)", "            longest = max(longest, length)"],
    ["return dài", "return longest"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, md = (x) => ((x % k) + k) % k, f = (x) => String(x).replace("-", "−"), runs = []; let answer = 0, win = null; for (let l = 0; l < n; l++) { let S = 0; const M = new Set(), w = []; for (let r = l; r < n; r++) { S += A[r]; M.add(md(2 * A[r])); const q = md(S), ok = q === 0 || M.has(q); if (ok && r - l + 1 > answer) { answer = r - l + 1; win = { l, r, S, q }; } if (n < 10) w.push({ l, r, S, q, ok, M: [...M], best: answer }); } if (n < 10) runs.push(w); }
    if (win) win.neg = win.q === 0 ? -1 : A.findIndex((x, i) => i >= win.l && i <= win.r && md(2 * x) === win.q); const say = (w, L) => { const p = A.slice(w.l, w.r + 1).map((x, i) => f(w.neg === w.l + i ? -x : x)); return p.length < 12 ? p.map((s, i) => (i ? (s[0] === "−" ? " − " + s.slice(1) : " + " + s) : s)).join("") + " = " + f(w.S - (w.neg >= 0 ? 2 * A[w.neg] : 0)) : "…"; };
    const wn = win && { ...win, neg: win.neg }, W1 = win ? [`Dài nhất <b>${answer}</b>: ${say(win)}, chia hết cho ${num(k)}${win.neg >= 0 ? ` (đã đổi dấu ${f(A[win.neg])})` : ""}.`, `At most <b>${answer}</b>: ${say(win)}, divisible by ${numE(k)}${win.neg >= 0 ? ` (sign of ${f(A[win.neg])} flipped)` : ""}.`] : ["Không có đoạn nào: <b>0</b>.", "No subarray works: <b>0</b>."];
    push(0, ["Tổng chia hết cho k", "A sum divisible by k"], [`Tìm đoạn dài nhất có tổng chia hết cho <b>${num(k)}</b>. Được phép <b>đổi dấu một số</b> trong đoạn.`, `Find the longest subarray whose sum is divisible by <b>${numE(k)}</b>. You may <b>flip the sign of one number</b> in it.`], {});
    push(0, ["Đoạn dài nhất?", "How long can it be?"], W1, wn ? { win: wn } : {});
    push(1, ["Thử đổi dấu từng số của từng đoạn?", "Try every flip in every subarray?"], ["Nửa triệu đoạn, mỗi đoạn tới 1.000 lần đổi, mỗi lần cộng lại: <b>quá chậm</b>.", "Half a million subarrays, up to 1,000 flips each, each re-added: <b>far too slow</b>."], {});
    push(2, ["Đổi dấu x làm tổng giảm 2x", "Flipping x lowers the sum by 2x"], ["S thành S − 2x. Muốn chia hết cho k thì <b>S và 2x có cùng số dư</b>. Vậy cứ cất sẵn số dư của 2x cho mọi số trong đoạn.", "S becomes S − 2x. For divisibility, <b>S and 2x must leave the same remainder</b>. So store the remainders of 2x for the numbers in the window."], { two: true, lines: [3] });
    if (runs.length) runs.forEach((w, l) => { if (l === 0 || (win && l === win.l)) w.forEach((s) => push(2, [`Đoạn ${s.l}…${s.r}: S = ${f(s.S)}${s.ok ? ", được" : ""}`, `Subarray ${s.l}…${s.r}: S = ${f(s.S)}${s.ok ? ", works" : ""}`], [s.q === 0 ? `${f(s.S)} chia ${k} dư <b>0</b>, không cần đổi dấu.` : s.ok ? `${f(s.S)} chia ${k} dư <b>${s.q}</b>, và ${s.q} <b>có trong tập</b>: đổi dấu một số là được.` : `${f(s.S)} chia ${k} dư <b>${s.q}</b>, không có trong tập.`, s.q === 0 ? `${f(s.S)} mod ${k} is <b>0</b>, no flip needed.` : s.ok ? `${f(s.S)} mod ${k} is <b>${s.q}</b>, and ${s.q} <b>is in the set</b>: one flip does it.` : `${f(s.S)} mod ${k} is <b>${s.q}</b>, not in the set.`], { s, two: true, lines: s.ok ? [2, 3, 4, 5] : [2, 3, 4] })); else push(2, [`Đầu trái ${l}`, `Left end ${l}`], [`Làm lại từ đầu với đầu trái mới. Dài nhất tới giờ: <b>${w.at(-1).best}</b>.`, `Start afresh with the new left end. Longest so far: <b>${w.at(-1).best}</b>.`], { s: w.at(-1), two: true, lines: [0, 1] }); });
    end(W1, ["1.000 đầu trái × 1.000 đầu phải: <b>1 triệu</b> bước tra tập hợp.", "1,000 left ends × 1,000 right ends: <b>1 million</b> set look-ups."], ["Hãy tính xem một lần sửa <b>làm tổng thay đổi bao nhiêu</b>, rồi biến câu hỏi thành tra cứu.", "Work out <b>how much one change moves the sum</b>, then turn the question into a look-up."], { ...(wn ? { win: wn } : {}), lines: [6] });
    return { answer, steps, A, k };
  },

  draw(st, g, { A, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (x) => String(x).replace("-", "−"), md = (x) => ((x % k) + k) % k, s = st.s, w = st.win, inn = (i) => (s ? i >= s.l && i <= s.r : w ? i >= w.l && i <= w.r : true), hot = (i) => s && s.ok && s.q !== 0 && i === A.findIndex((x, j) => j >= s.l && j <= s.r && md(2 * x) === s.q);
    note("cap", `k = ${k}`); cells("a", A.map((x, i) => f(w && i === w.neg ? -x : x)), (v, i) => (!inn(i) ? "-" : w ? (i === w.neg ? "g1!" : "g2") : s ? (hot(i) ? "g1!" : i === s.r ? "g0!" : "g0") : ""));
    if (st.two) { note("tn", ["số dư của 2x", "remainder of 2x"]); cells("t", A.map((x) => md(2 * x)), (v, i) => (!inn(i) ? "-" : s && v === s.q ? "g1!" : s ? "g3" : ""), { idx: false, h: 30, size: 16 }); }
    if (s) chips("r", [[`S = ${f(s.S)}, dư ${s.q}`, `S = ${f(s.S)}, remainder ${s.q}`], s.q === 0 ? ["dư 0: được", "remainder 0: works"] : s.ok ? ["có trong tập: được", "in the set: works"] : ["không có trong tập", "not in the set"], [`dài nhất ${s.best}`, `longest ${s.best}`]], (v, i) => ["g0", s.ok ? "g2" : "red", ""][i], { size: 14 });
    if (w) note("wn", w.neg >= 0 ? ["cam: số đã đổi dấu", "orange: the flipped number"] : ["không cần đổi dấu", "no flip needed"], { c: w.neg >= 0 ? "g1" : "soft" });
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
