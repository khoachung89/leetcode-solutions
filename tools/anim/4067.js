const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4067, Longest Subarray With Restricted Pair Sums. Find the longest stretch in which no number is the sum of two others. A sliding window grows on the right and shrinks on the left while it holds a forbidden triple. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 3, 5, 9, 4, 1, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 5, 3, 2, 1]] },
    ex1: { name: ["Hai số giống nhau", "Two equal parts"], input: [[2, 4, 2, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(1, 9))];
  },
  code: [
    ["trái = 0, tốt = 0", "left = 0, best = 0"],
    ["với mỗi đầu phải:", "for each right end:"],
    ["    thêm nums[phải] vào cửa sổ, cập nhật số bộ ba xấu", "    add nums[right], update the number of bad triples"],
    ["    khi còn bộ ba xấu a + b = c trong cửa sổ:", "    while a bad triple a + b = c is in the window:"],
    ["        bỏ nums[trái], trái += 1", "        drop nums[left], left += 1"],
    ["    tốt = max(tốt, phải − trái + 1)", "    best = max(best, right − left + 1)"],
    ["return tốt", "return best"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, tri = (l, r) => { for (let c = l; c <= r; c++) for (let i = l; i <= r; i++) if (i !== c) for (let j = i + 1; j <= r; j++) if (j !== c && A[i] + A[j] === A[c]) return [i, j, c]; return null; };
    let l = 0, answer = 0, win = [0, 0]; const log = []; for (let r = 0; r < n; r++) { let t = tri(l, r); log.push({ l, r, t, add: true, best: answer }); while (t) { l++; const u = tri(l, r); log.push({ l, r, t: u, drop: l - 1, was: t, best: answer }); t = u; } if (r - l + 1 > answer) { answer = r - l + 1; win = [l, r]; } log.at(-1).best = answer; }
    const T = tri(0, n - 1), say = (t) => `${A[t[0]]} + ${A[t[1]]} = ${A[t[2]]}`, len = (x) => x.r - x.l + 1;
    push(0, ["Không số nào bằng tổng hai số khác", "No number is the sum of two others"], [T ? `Ở đây ${say(T)}, nên ba số đó <b>không được ở chung một đoạn</b>.` : "Dãy này không có bộ ba nào như vậy.", T ? `Here ${say(T)}, so those three <b>may not share a subarray</b>.` : "This array has no such triple."], T ? { tr: T } : {});
    push(0, ["Đoạn tốt dài nhất?", "The longest good subarray?"], [`Dài nhất <b>${answer}</b>: ${A.slice(win[0], win[0] + 12).slice(0, answer).join(", ")}.`, `At most <b>${answer}</b>: ${A.slice(win[0], win[0] + 12).slice(0, answer).join(", ")}.`], { win });
    push(1, ["Thử mọi đoạn, mọi bộ ba?", "Every subarray, every triple?"], ["1.000 số có nửa triệu đoạn, mỗi đoạn hàng triệu bộ ba: <b>không bao giờ xong</b>.", "1,000 numbers make half a million subarrays with millions of triples each: <b>it never ends</b>."], {});
    push(2, ["Bỏ bớt số không làm đoạn xấu đi", "Removing numbers never hurts"], ["Đoạn tốt thì mọi đoạn con của nó cũng tốt. Vậy dùng <b>cửa sổ trượt</b>: mở rộng bên phải, xấu thì thu bên trái.", "Every part of a good subarray is good. So use a <b>sliding window</b>: grow on the right, shrink on the left when it turns bad."], { lines: [0] });
    push(2, ["Nghĩ theo giá trị", "Think in values"], ["Giá trị chỉ tới 500. Đếm mỗi giá trị có mấy lần trong cửa sổ. Thêm hay bớt số v thì chỉ những cặp <b>nhắc tới v</b> đổi trạng thái: tối đa vài trăm phép.", "Values only go up to 500. Count each value in the window. Adding or dropping v changes only the pairs <b>that mention v</b>: a few hundred checks."], { lines: [2] });
    log.slice(0, 40).forEach((x) => push(2, x.add ? [`Thêm ${A[x.r]}${x.t ? ": hỏng" : ""}`, `Add ${A[x.r]}${x.t ? ": bad" : ""}`] : [`Bỏ ${A[x.drop]} bên trái`, `Drop ${A[x.drop]} on the left`], x.t ? [`Trong cửa sổ có <b>${say(x.t)}</b>. Phải bỏ bớt từ bên trái.`, `The window holds <b>${say(x.t)}</b>. Drop from the left.`] : [`Không còn bộ ba xấu. Cửa sổ dài ${len(x)}, dài nhất tới giờ <b>${x.best}</b>.`, `No bad triple. The window has ${len(x)} number${es(len(x))}, longest so far <b>${x.best}</b>.`], { x, lines: x.add ? [1, 2, x.t ? 3 : 5] : [3, 4, ...(x.t ? [] : [5])] }));
    end([`Đoạn tốt dài nhất có <b>${answer}</b> số.`, `The longest good subarray has <b>${answer}</b> number${es(answer)}.`], ["Mỗi số vào và ra cửa sổ một lần, mỗi lần khoảng 500 phép kiểm tra: <b>1 triệu</b> bước.", "Each number enters and leaves once, with about 500 checks each time: <b>1 million</b> steps."], ["Tính chất <b>còn đúng khi đoạn ngắn lại</b> là dấu hiệu của cửa sổ trượt.", "A property that <b>survives shrinking</b> calls for a sliding window."], { win, lines: [6] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const x = st.x, t = st.tr || (x && x.t), l = x ? x.l : st.win ? st.win[0] : 0, r = x ? x.r : st.win ? st.win[1] : A.length - 1;
    const c = cells("a", A, (v, i) => (t && t.includes(i) ? (i === t[2] ? "red#" : "red!") : i < l || i > r ? "-" : x || st.win ? "g2" + (x && x.add && i === r ? "!" : "") : ""));
    if (x || st.win) { const a = c.X(l), b = c.X(r); g.box("w", (a + b) / 2, y + 6, b - a + c.c - 8, 9, { r: 4, c: t ? "red" : "g2", fill: "solid" }); } y += 18;
    if (t) chips("t", [`${A[t[0]]} + ${A[t[1]]} = ${A[t[2]]}`], () => "red"); else if (x) chips("t", [["không có bộ ba xấu", "no bad triple"]], () => "g2");
    if (x) chips("b", [[`cửa sổ ${r - l + 1}`, `window ${r - l + 1}`], [`dài nhất ${x.best}`, `longest ${x.best}`]], (v, i) => (i ? "g2" : ""));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
