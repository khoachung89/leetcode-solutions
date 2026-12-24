const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2382, Maximum Segment Sum After Removals. Play the removals backwards, so segments only join and never split. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a union-find visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 5, 6, 1], [0, 3, 2, 4, 1]] },
    four: { name: ["Bốn số", "Four numbers"], input: [[3, 2, 11, 1], [3, 2, 1, 0]] },
    ones: { name: ["Toàn số 1", "All ones"], input: [[1, 1, 1, 1], [1, 2, 0, 3]] },
  },
  random() { const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), n = R(5, 7), q = [...Array(n).keys()].sort(() => Math.random() - 0.5); return [Array.from({ length: n }, () => R(1, 12)), q]; },
  code: [
    ["bắt đầu khi mọi số đã bị xóa;  nhất = 0", "start with everything removed;  best = 0"],
    ["đi ngược từ lần xóa cuối, i = n − 1 … 0:", "go back from the last removal, i = n − 1 … 0:"],
    ["    kết quả[i] = nhất", "    answer[i] = best"],
    ["    đặt lại số ở vị trí xóa[i]", "    put back the number at query[i]"],
    ["    gộp với đoạn bên trái, đoạn bên phải", "    join the left and right segments"],
    ["    nhất = max(nhất, tổng đoạn vừa gộp)", "    best = max(best, sum of the joined one)"],
  ],

  record([A, Q]) {
    const n = A.length, par = [...Array(n).keys()], S = Array(n).fill(0), on = Array(n).fill(false), find = (x) => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; }, ans = Array(n).fill(0), small = n <= 8 && A.every((x) => x < 100), log = []; let best = 0; for (let i = n - 1; i >= 0; i--) { ans[i] = best; const p = Q[i]; on[p] = true; S[p] = A[p]; const pt = [A[p]]; if (p > 0 && on[p - 1]) { const r = find(p - 1); pt.unshift(S[r]); par[p] = r; S[r] += S[p]; } if (p + 1 < n && on[p + 1]) { const a = find(p), b = find(p + 1); pt.push(S[b]); par[b] = a; S[a] += S[b]; } const s = S[find(p)], o = best; best = Math.max(best, s); if (small) log.push({ i, p, s, o, best, pt, on: [...on] }); }
    if (n <= 200) { const B = [...A]; for (let i = 0; i < n; i++) { B[Q[i]] = 0; let m = 0, t = 0; for (const x of B) { t = x ? t + x : 0; m = Math.max(m, t); } if (m !== ans[i]) throw new Error("removing for real disagrees"); } }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), all = Array(n).fill(true), S0 = small ? { on: all } : {}, sho = (x) => x.join(", ");
    push(0, ["Xóa dần, đoạn nào nặng nhất?", "Which piece is heaviest?"], [`Xóa lần lượt từng vị trí theo danh sách cho trước. Sau <b>mỗi lần xóa</b>, trong các đoạn còn liền nhau, <b>tổng lớn nhất</b> là bao nhiêu?`, `Positions are removed one by one in a given order. After <b>each removal</b>, what is the <b>largest sum</b> of an unbroken piece?`], S0);
    push(1, ["Xóa rồi quét lại?", "Remove, then scan again?"], ["Mỗi lần xóa làm một đoạn <b>vỡ làm hai</b>, phải tính lại tổng. Quét lại mỗi lần thì tốn <b>n² bước</b>.", "Each removal <b>breaks a piece in two</b>, and sums must be redone. Rescanning each time takes <b>n² steps</b>."], S0);
    push(2, ["Chiếu ngược lại", "Play it backwards"], ["Bắt đầu lúc <b>đã xóa hết</b>, rồi đặt lại từng số từ lần xóa cuối. Lúc này các đoạn chỉ <b>gộp vào nhau</b>, và số lớn nhất chỉ tăng.", "Start with <b>everything gone</b> and put numbers back, last removal first. Now pieces only <b>join</b>, and the maximum only grows."], small ? { on: Array(n).fill(false), k: n, best: 0, lines: [0, 1] } : { lines: [0, 1] });
    if (small) log.forEach((l) => { const j = l.pt.length - 1; push(2, [`Đặt lại số ${A[l.p]}`, `Put ${A[l.p]} back`], [`Trước khi đặt, lớn nhất là <b>${l.o}</b>: đó là đáp án sau lần xóa thứ ${l.i + 1}. ` + (j ? `Số này nối với <b>${j} đoạn bên cạnh</b>.` : "Hai bên đều trống."), `Before that the largest is <b>${l.o}</b>, the answer after removal ${l.i + 1}. ` + (j ? `This number joins <b>${j} ${j === 1 ? "piece" : "pieces"} beside it</b>.` : "Both sides are empty.")], { on: l.on, at: l.p, k: l.i, best: l.best, calc: j ? [{ t: `${l.pt.join(" + ")} = ${l.s}`, c: "g2" }] : undefined, lines: j ? [2, 3, 4, 5] : [2, 3, 5] }); });
    else push(2, ["Đặt lại từng số", "Put the numbers back"], ["Dùng <b>tập hợp gộp nhanh</b> (union-find): mỗi đoạn có một đại diện giữ tổng.", "Use <b>union-find</b>: each piece has one representative holding its sum."], { lines: [2, 3, 4, 5] });
    const F = small ? { on: all, k: 0, end: true } : {}; push(3, ["Kết quả", "Result"], small ? [`Đọc xuôi lại: <b>${sho(ans)}</b>.`, `Read forwards: <b>${sho(ans)}</b>.`] : ["Đáp án được ghi <b>từ cuối về đầu</b>, rồi đọc xuôi.", "Answers are filled in <b>from the end</b>, then read forwards."], F);
    push(3, ["Chi phí", "Cost"], ["Mỗi lần đặt lại gộp nhiều nhất <b>hai lần</b>, gần như O(1).", "Putting one back makes at most <b>two joins</b>, almost O(1) each."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Xóa thì khó, thêm thì dễ. Biết trước mọi lần xóa thì <b>làm ngược từ cuối</b>.", "Removing is hard, adding is easy. If all removals are known, <b>work from the last one back</b>."], F);
    return { answer: ans, steps, A, Q, n, ans, small };
  },

  draw(st, g, { A, Q, n, ans, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} số`, `${n} ${n === 1 ? "number" : "numbers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = 58, u = Math.min(74, (W - lab - 6) / n), x0 = W / 2 - (lab + n * u) / 2 + lab, X = (i) => x0 + (i + 0.5) * u; for (let i = 0; i < n; i++) { if (!st.on[i] || (i && st.on[i - 1])) continue; let j = i; while (j + 1 < n && st.on[j + 1]) j++; const s = A.slice(i, j + 1).reduce((a, b) => a + b, 0), me = st.at >= i && st.at <= j; if (!st.end) { g.box("s" + i, (X(i) + X(j)) / 2, 58, X(j) - X(i) + u - 4, 54, { c: me ? "g2" : "line", fill: "none", r: 9, layer: 0 }); g.text("t" + i, (X(i) + X(j)) / 2, 17, String(s), { size: 17, bold: true, c: me ? "g2" : "soft" }); } } A.forEach((v, i) => g.box("a" + i, X(i), 58, u - 14, 40, { t: String(v), size: 18, bold: true, c: i === st.at ? "g1" : st.on[i] ? "g0" : "line", fill: st.on[i] ? "tint" : "pane", dash: !st.on[i], dim: !st.on[i], on: i === st.at, r: 6, layer: 1 })); g.text("la", x0 - 8, 58, ["số", "nums"], { size: 14, a: "end" }); g.text("lq", x0 - 8, 112, ["xóa số", "cut"], { size: 14, a: "end", c: "red" }); g.text("lr", x0 - 8, 150, ["đáp án", "answer"], { size: 14, a: "end", c: "g3" });
    Q.forEach((q, i) => { const z = st.k !== undefined && i >= st.k; g.text("q" + i, X(i), 112, String(A[q]), { size: 16, bold: i === st.k && !st.end, c: i === st.k && !st.end ? "red" : "soft" }); g.box("r" + i, X(i), 150, u - 8, 34, { t: z ? String(ans[i]) : "", size: 17, bold: true, c: z ? "g3" : "line", fill: z ? "tint" : "pane", on: i === st.k && !st.end, r: 6 }); }); g.text("b", W / 2, 192, st.best !== undefined ? [`lớn nhất lúc này: ${st.best}`, `largest now: ${st.best}`] : ["xóa từ trái sang phải trong hàng giữa", "removals run left to right"], { size: st.best !== undefined ? 17 : 14, bold: st.best !== undefined, c: st.best !== undefined ? "g2" : undefined }); g.text("floor", 0, 210, "");
  },
};
