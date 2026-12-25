const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3152, Special Array II. A part is ruined exactly when it holds two neighbors of the same parity. Count those bad spots from the left once, and each query only compares two of the counts. Viewers play, pause, step or scrub, switch language, change speed and try random a short array with several ranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 4, 7, 5, 2, 9, 6, 8], [[0, 2], [1, 4], [3, 6], [5, 7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 3, 1, 6], [[0, 2], [2, 3]]] },
    ex1: { name: ["Đoạn chỉ có một số", "Ranges of a single number"], input: [[2, 2, 2], [[0, 0], [1, 1], [0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9); return [arr(n, () => r(1, 9)), arr(r(2, 4), () => { const a = r(0, n - 1); return [a, r(a, n - 1)]; })];
  },
  code: [
    ["hỏng[0] = 0", "bad[0] = 0"],
    ["với i từ 1 tới n − 1:", "for i from 1 to n − 1:"],
    ["    hỏng[i] = hỏng[i − 1],     cộng 1 nếu số[i − 1] và số[i] cùng chẵn hoặc cùng lẻ", "    bad[i] = bad[i − 1],     plus 1 if nums[i − 1] and nums[i] are both even or both odd"],
    ["với mỗi truy vấn [l, r]:", "for each query [l, r]:"],
    ["    hỏng[l] = hỏng[r]:   đặc biệt          (không có chỗ hỏng nào ở giữa)", "    bad[l] = bad[r]:   special          (no bad spot in between)"],
    ["    khác nhau:   không đặc biệt", "    otherwise:   not special"],
  ],

  record([A, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = [0], sm = n <= 10 && Q.length <= 6 && A.every((v) => v < 1000); for (let i = 1; i < n; i++) B.push(B[i - 1] + ((A[i] ^ A[i - 1]) & 1 ? 0 : 1)); const answer = Q.map(([l, q]) => B[l] === B[q]), bd = []; if (sm) for (let i = 1; i < n; i++) if (B[i] > B[i - 1]) bd.push(i); const ye = answer.filter(Boolean).length;
    push(0, ["Đặc biệt: chẵn và lẻ xen kẽ", "Special: odd and even alternate"], ["Mỗi truy vấn hỏi một đoạn: <b>mọi hai số kề nhau</b> có khác tính chẵn lẻ không?", "Each query asks about a range: do <b>all neighbors</b> differ in parity?"], {});
    push(0, [`${num(ye)} trong ${num(Q.length)} đoạn đặc biệt`, `${numE(ye)} of ${numE(Q.length)} are special`], ["Xanh lá là được, đỏ là không.", "Green means yes, red means no."], { cl: true, k: Q.length });
    push(1, ["Mỗi truy vấn duyệt lại cả đoạn?", "Walk the range for every query?"], ["Tốn <b>O(n · q)</b>, tới 10 tỉ bước.", "That is <b>O(n · q)</b>, up to 10 billion steps."], {});
    push(2, ["Hãy tìm những chỗ hỏng", "Look for the bad spots"], [`Chỗ hỏng là hai số kề nhau <b>cùng loại</b>. Ở đây có ${num(B[n - 1])} chỗ.`, `A bad spot is two neighbors <b>of the same kind</b>. There ${B[n - 1] === 1 ? "is" : "are"} ${numE(B[n - 1])} here.`], { cl: true, bd, lines: [0] });
    push(2, ["Đếm dồn chỗ hỏng từ trái sang", "Count bad spots from the left"], ["Mỗi ô: có bao nhiêu chỗ hỏng <b>tính tới số đó</b>.", "Each cell: how many bad spots <b>up to that number</b>."], { cl: true, bd, pf: true, lines: [0, 1, 2] });
    if (sm) Q.forEach(([l, q], i) => push(2, [`Đoạn ${l} tới ${q}: ${answer[i] ? "đặc biệt" : "không đặc biệt"}`, `Range ${l} to ${q}: ${answer[i] ? "special" : "not special"}`], [`hỏng[${l}] = ${B[l]}, hỏng[${q}] = ${B[q]}: ${answer[i] ? "bằng nhau, <b>không có chỗ hỏng</b>." : `có <b>${B[q] - B[l]}</b> chỗ hỏng bên trong.`}`, `bad[${l}] = ${B[l]}, bad[${q}] = ${B[q]}: ${answer[i] ? "equal, <b>so no bad spot</b>." : `<b>${B[q] - B[l]}</b> bad spot${es(B[q] - B[l])} inside.`}`], { cl: true, bd, pf: true, i, l, q, k: i + 1, lines: answer[i] ? [3, 4] : [3, 5] })); else push(2, ["Mỗi truy vấn so hai số", "Each query compares two numbers"], ["Không phải duyệt lại đoạn nào.", "No range is walked again."], { lines: [3, 4, 5] });
    end([`${num(ye)} đoạn đặc biệt trong ${num(Q.length)} truy vấn.`, `${numE(ye)} special range${es(ye)} out of ${numE(Q.length)}.`], ["Đếm một lượt, mỗi truy vấn một phép so: <b>O(n + q)</b>.", "One counting pass, one comparison per query: <b>O(n + q)</b>."], ["“Mọi cặp đều tốt” khó kiểm tra? <b>Đếm cặp xấu</b> bằng tổng dồn.", "“All pairs good” is hard to test? <b>Count the bad ones</b> with running sums."], { cl: true, bd, pf: true, k: Q.length, lines: [3, 4, 5] });
    return { answer, steps, A, Q, n, B: sm ? B : [], sm, ye, m: Q.length };
  },

  draw(st, g, { A, Q, n, B, sm, ye, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const X = cells("a", A, (v, i) => (st.cl ? (v % 2 ? "g1" : "g0") + (st.i != null ? (i >= st.l && i <= st.q ? "!" : "-") : "") : ""), { max: 42, h: 34 }); (st.bd || []).forEach((i) => { const inn = st.i == null || (i > st.l && i <= st.q); g.box("x" + i, (X.X(i) + X.X(i - 1)) / 2, X.y, 14, 14, { t: "✗", size: 11, bold: true, r: 7, ...look(inn ? "red#" : "red-"), layer: 2 }); }); if (st.pf) { note("pn", ["số chỗ hỏng tính từ trái:", "bad spots counted from the left:"], { size: 13 }); cells("p", B, (_, i) => (st.i != null && (i === st.l || i === st.q) ? (answer[st.i] ? "g2!" : "red!") : ""), { max: 42, h: 26, idx: false, size: 14 }); } y += 6; Q.forEach(([a, b], i) => { const dn = i < (st.k || 0), k = dn ? (answer[i] ? "g2" : "red") + (i === st.i ? "!" : "") : "g3"; g.box("q" + i, (X.X(a) + X.X(b)) / 2, y + 9, X.X(b) - X.X(a) + X.c - 2, 18, { t: dn ? (answer[i] ? "✓" : "✗") : "?", size: 13, bold: true, r: 5, ...look(k) }); y += 24; }); }
    if (st.done) ans([`${ye} / ${m} đặc biệt`, `${ye} / ${m} special`]);
    g.text("floor", 0, y, "");
  },
};
