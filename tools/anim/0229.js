const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 229, Majority Element II. At most two values can fill more than a third of the array. Throw out three different numbers at a time, and such a value can never be used up, so two candidates are enough, and one more count confirms them. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 3, 2, 1, 3, 4, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 3]] },
    ex1: { name: ["Hai đáp án", "Two answers"], input: [[1, 1, 1, 2, 2, 2, 3, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 4))];
  },
  code: [
    ["hai ứng viên,     mỗi ứng viên có một số phiếu,     ban đầu 0", "two candidates,     each with a vote count,     at first 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    x là một ứng viên:     thêm một phiếu cho nó", "    x is a candidate:     one more vote for it"],
    ["    có ứng viên hết phiếu:     x thay chỗ,     được 1 phiếu", "    some candidate has no votes:     x takes its place with 1"],
    ["    không thì:     trừ mỗi ứng viên 1 phiếu     (bỏ ba số khác nhau)", "    otherwise:     take 1 vote from each     (three different numbers go)"],
    ["đếm lại từng ứng viên,     giữ ai có nhiều hơn n / 3", "recount each candidate,     keep those with more than n / 3"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, c = [0, 1], V = [[], []], S = [], X = [], used = [false, false]; A.forEach((x, i) => { let t, k = -1; if (x === c[0]) { k = 0; t = V[0].length || used[0] ? 0 : 1; } else if (x === c[1]) { k = 1; t = V[1].length || used[1] ? 0 : 1; } else if (!V[0].length) { k = 0; t = 1; c[0] = x; } else if (!V[1].length) { k = 1; t = 1; c[1] = x; } else { t = 2; const tr = [V[0].pop(), V[1].pop(), i]; X.push(tr); } if (k >= 0) { V[k].push(i); used[k] = true; } S.push({ i, x, t, k, c: [...c], V: V.map((v) => [...v]), X: X.map((v) => [...v]) }); }); const lim = Math.floor(n / 3), ct = (v) => A.filter((x) => x === v).length, Cd = [0, 1].filter((k) => used[k]).map((k) => c[k]), answer = c.filter((v) => ct(v) > lim), sm = n <= 9 && A.every((v) => Math.abs(v) < 100), ls = (l, f) => (l.length ? l.map(f).join(", ") : "–"), ds = new Set(A).size;
    push(0, [`Số nào chiếm hơn một phần ba?`, `Which numbers fill more than a third?`], [`Có ${num(n)} số, nên phải xuất hiện <b>nhiều hơn ${num(lim)}</b> lần. Mục tiêu: một lượt đi, bộ nhớ <b>O(1)</b>.`, `There are ${numE(n)} number${es(n)}, so it must appear <b>more than ${numE(lim)}</b> time${es(lim)}. The goal: linear time and <b>O(1)</b> memory.`], { s: -1 });
    push(0, answer.length ? [`Đáp án: ${ls(answer, num)}`, `Answer: ${ls(answer, numE)}`] : ["Không có số nào", "There is none"], answer.length ? [`${answer.map((v) => `Số ${num(v)} có mặt ${num(ct(v))} lần`).join(", ")}.`, `${answer.map((v) => `${numE(v)} appears ${numE(ct(v))} time${es(ct(v))}`).join(", ")}.`] : [`Không số nào xuất hiện quá ${num(lim)} lần.`, `Nothing appears more than ${numE(lim)} time${es(lim)}.`], { s: -1, hi: 1 });
    push(1, ["Đếm từng giá trị trong một bảng?", "Count every value in a table?"], [`Bảng phải nhớ mọi giá trị khác nhau, ở đây là ${num(ds)}, có khi tới <b>n</b>. Trong khi nhiều nhất chỉ có <b>hai</b> đáp án: ba số cùng chiếm hơn một phần ba thì vượt quá n.`, `The table must hold every distinct value, ${numE(ds)} here but maybe <b>n</b>. Yet at most <b>two</b> answers can exist: three values above a third would exceed n.`], { s: -1 });
    push(2, ["Bỏ mỗi lần ba số khác nhau", "Throw out three different numbers at a time"], ["Mỗi lần bỏ, một giá trị mất <b>nhiều nhất 1</b> trong 3 số. Bỏ được nhiều nhất n / 3 lần, nên giá trị có hơn n / 3 lần <b>không thể hết</b>. Vậy chỉ cần giữ hai ứng viên.", "Each time a value loses <b>at most 1</b> of the 3. There are at most n / 3 rounds, so a value with more than n / 3 copies <b>cannot run out</b>. Two candidates are enough."], { s: 0, k0: 1, lines: [0] });
    if (sm) S.forEach((q, i) => push(2, q.t === 0 ? [`${num(q.x)}: thêm phiếu cho ứng viên ${num(q.x)}`, `${numE(q.x)}: another vote for ${numE(q.x)}`] : q.t === 1 ? [`${num(q.x)}: thành ứng viên mới`, `${numE(q.x)}: becomes a candidate`] : [`${num(q.x)}: bỏ ${q.X.at(-1).map((j) => num(A[j])).join(", ")}`, `${numE(q.x)}: throw out ${q.X.at(-1).map((j) => numE(A[j])).join(", ")}`], q.t === 0 ? [`Giờ có ${q.V[q.k].length} phiếu.`, `It now has ${q.V[q.k].length} vote${es(q.V[q.k].length)}.`] : q.t === 1 ? ["Còn một chỗ trống nên nó vào thế.", "There was an empty place, so it moves in."] : ["Khác cả hai ứng viên, mà cả hai còn phiếu: <b>ba số khác nhau triệt tiêu</b>.", "It differs from both candidates and both have votes: <b>three different numbers cancel</b>."], { s: i, lines: [1, 2 + q.t] })); else push(2, ["Bỏ phiếu cho hai ứng viên", "Vote for two candidates"], [`${num(X.length)} lần triệt tiêu.`, `${numE(X.length)} cancellation${es(X.length)}.`], { s: -1, lines: [1, 2, 3, 4] });
    push(2, ["Đếm lại để chắc chắn", "Recount to be sure"], [`${Cd.map((v) => `Số ${num(v)}: ${num(ct(v))} lần, ${ct(v) > lim ? "<b>đạt</b>" : "không đạt"}`).join(". ")}. Ứng viên chỉ là <b>có thể</b>, phải kiểm tra.`, `${Cd.map((v) => `${numE(v)}: ${numE(ct(v))} time${es(ct(v))}, ${ct(v) > lim ? "<b>enough</b>" : "not enough"}`).join(". ")}. A candidate is only <b>a possibility</b> and must be checked.`], { s: n - 1, ck: 1, hi: 1, lines: [5] });
    end(answer.length ? [`<b>${ls(answer, num)}</b>.`, `<b>${ls(answer, numE)}</b>.`] : ["Không có số nào.", "None."], ["Hai lượt đi, bốn biến: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "Two passes, four variables: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Hơn n / k lần? Giữ <b>k − 1</b> ứng viên và triệt tiêu từng nhóm k số khác nhau.", "More than n / k times? Keep <b>k − 1</b> candidates and cancel groups of k different numbers."], { s: n - 1, ck: 1, hi: 1 });
    return { answer, steps, A, S: sm ? S : [], n, lim, sm, us: used.filter(Boolean).length, as: ls(answer, num), answer };
  },

  draw(st, g, { A, S, n, lim, sm, us, as, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const mi = (v) => String(v).replace("-", "−"), s = st.s >= 0 && !st.k0 ? S[st.s] : null, ok = new Set(answer); cells("a", A.map(mi), (v, i) => (s && !st.ck && s.i === i ? "g1#" : st.hi && ok.has(A[i]) ? "g2" : s && i <= s.i ? "soft" : st.s >= 0 ? "line" : ""), { idx: false, max: 40, h: 32 }); y += 8; const sw = 96, u = Math.min(32, (W - sw - 4) / Math.max(3, n)), X = (k) => sw + (k + 0.5) * u, rh = 42, y1 = y + 16; if (st.s >= 0) { [["g0", ["ứng viên 1", "candidate 1"]], ["g3", ["ứng viên 2", "candidate 2"]]].forEach(([c, t], k) => { const yy = y1 + k * rh, on = s && (s.V[k].length || k < us), v = s ? s.c[k] : 0, l = s ? s.V[k] : [], good = st.ck && ok.has(v); g.text("t" + k, 6, yy, g.t(t), { size: 13.5, bold: true, c, a: "start" }); if (!l.length) g.box("e" + k, X(0), yy, u - 4, 28, { t: "", r: 5, c: "line", fill: "none", dash: true }); l.forEach((i, q) => g.box("m" + i, X(q), yy, u - 4, 28, { t: mi(A[i]), size: 15, bold: true, r: 5, c, fill: s.i === i && !st.ck ? "solid" : "tint" })); }); const yy = y1 + 2 * rh; g.text("t2", 6, yy, g.t(["đã bỏ", "thrown out"]), { size: 13.5, bold: true, c: "red", a: "start" }); (s ? s.X : []).forEach((tr, z) => tr.forEach((i, q) => g.box("m" + i, X(z * 3 + q) + z * 3, yy, u - 4, 28, { t: mi(A[i]), size: 15, r: 5, c: "red", fill: s.i === tr[2] && !st.ck ? "tint" : "pane", dash: true }))); } y = y1 + 2 * rh + 20; }
    if (st.done) ans(answer.length ? [as, as.replace(/\./g, ",")] : ["Không có", "None"]);
    g.text("floor", 0, y, "");
  },
};
