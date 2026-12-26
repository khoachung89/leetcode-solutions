const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 189, Rotate Array. Turning an array right by k swaps two blocks. Reversing the whole array puts both blocks in place but backwards, and reversing each block once more puts them right, all without a second array. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 6, 7], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-1, -100, 3, 99], 2] },
    ex1: { name: ["Quay quá một vòng", "More than a full turn"], input: [[1, 2, 3, 4, 5], 12] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9); return [arr(n, () => r(1, 20)), r(0, 14)];
  },
  code: [
    ["k = k mod n", "k = k mod n"],
    ["đảo ngược cả mảng", "reverse the whole array"],
    ["đảo ngược k số đầu", "reverse the first k"],
    ["đảo ngược n − k số còn lại", "reverse the other n − k"],
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, k = K % n, id = A.map((_, i) => i), rev = (p, a, b) => { const q = [...p]; for (; a < b; a++, b--) [q[a], q[b]] = [q[b], q[a]]; return q; }, p1 = rev(id, 0, n - 1), p2 = rev(p1, 0, k - 1), p3 = rev(p2, k, n - 1), answer = p3.map((i) => A[i]), sm = n <= 10 && A.every((v) => Math.abs(v) < 1000), ls = (l, f) => l.slice(0, 10).map((i) => f(A[i])).join(", ") + (l.length > 10 ? ", …" : ""), nk = n - k;
    if (A.some((v, i) => answer[(i + K) % n] !== v)) throw new Error("rotate");
    push(0, [`Dịch sang phải ${num(K)} vị trí`, `Turn right by ${numE(K)} place${es(K)}`], ["Số nào rơi khỏi cuối thì <b>quay lên đầu</b>. Phải sửa ngay trên mảng này.", "Whatever falls off the end <b>comes back at the front</b>. The array itself must change."], { p: id });
    push(0, k ? ["Kết quả", "The result"] : ["Kết quả: y như cũ", "The result: just as before"], [`${ls(p3, num)}.`, `${ls(p3, numE)}.`], { p: p3, bl: 1 });
    push(1, ["Dịch từng ô một, lặp lại k lần?", "Shift by one place, k times?"], [`Mỗi lần dịch động tới cả ${num(n)} ô, ${num(K)} lần là <b>${num(n * K)}</b> lần ghi. Dùng mảng phụ thì nhanh nhưng tốn thêm bộ nhớ.`, `Each shift touches all ${numE(n)} cell${es(n)}, so ${numE(K)} of them make <b>${numE(n * K)}</b> writes. A second array is fast but costs memory.`], { p: id });
    push(2, k ? ["Thực ra là hai khối đổi chỗ", "Really, two blocks trade places"] : ["Quay trọn vòng là về chỗ cũ", "Full turns change nothing"], k ? [`Khối <b>${num(k)}</b> số cuối lên đầu, khối <b>${num(nk)}</b> số đầu xuống cuối. Bên trong mỗi khối, thứ tự <b>giữ nguyên</b>.`, `The last <b>${numE(k)}</b> go to the front, the first <b>${numE(nk)}</b> to the back. Inside each block the order <b>stays</b>.`] : [`${num(K)} mod ${num(n)} = 0, nên không có gì phải đổi chỗ.`, `${numE(K)} mod ${numE(n)} = 0, so nothing has to move.`], { p: id, bl: 1 });
    push(2, [`k = ${num(K)} mod ${num(n)} = ${num(k)}`, `k = ${numE(K)} mod ${numE(n)} = ${numE(k)}`], K >= n ? ["Cứ n lần dịch là về như cũ, nên <b>chỉ phần dư</b> là đáng kể.", "Every n shifts bring it back, so <b>only the remainder</b> counts."] : ["k nhỏ hơn n nên giữ nguyên.", "k is smaller than n, so it stays."], { p: id, bl: 1, lines: [0] });
    push(2, ["Đảo ngược cả mảng", "Reverse the whole array"], k ? ["Hai khối đã <b>đúng phía</b>, nhưng bên trong mỗi khối bị ngược.", "Both blocks are now <b>on the right side</b>, but each is backwards inside."] : ["Cả mảng bị ngược.", "The whole array is backwards."], { p: p1, bl: 1, a: 0, b: n - 1, lines: [1] });
    push(2, [`Đảo ngược ${num(k)} số đầu`, `Reverse the first ${numE(k)}`], k > 1 ? ["Khối đầu đã <b>đúng thứ tự</b>.", "The front block is <b>in order</b> again."] : [k ? "Chỉ có một số nên không đổi gì." : "Không có số nào.", k ? "Just one number, so nothing changes." : "There are none."], { p: p2, bl: 1, a: 0, b: k - 1, lines: [2] });
    push(2, [`Đảo ngược ${num(nk)} số còn lại`, `Reverse the other ${numE(nk)}`], nk > 1 ? ["Khối sau cũng đúng thứ tự. <b>Xong</b>.", "The back block is in order too. <b>Done</b>."] : ["Chỉ có một số nên không đổi gì. <b>Xong</b>.", "Just one number, so nothing changes. <b>Done</b>."], { p: p3, bl: 1, a: k, b: n - 1, lines: [3] });
    end([`${ls(p3, num)}.`, `${ls(p3, numE)}.`], ["Mỗi số được đổi chỗ tối đa hai lần: <b>O(n)</b>, bộ nhớ thêm <b>O(1)</b>.", "Each number is swapped at most twice: <b>O(n)</b>, extra memory <b>O(1)</b>."], ["Đổi chỗ hai khối ngay trong mảng? <b>Đảo cả mảng, rồi đảo từng khối</b>.", "Swapping two blocks in place? <b>Reverse everything, then each block</b>."], { p: p3, bl: 1 });
    return { answer, steps, A: sm ? A : [], n, k, sm, answer };
  },

  draw(st, g, { A, n, k, sm }) {
    const { W } = g;
    let y = 0;
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng không tiện vẽ)", "(array not practical to draw)"]); else { const c = Math.min(52, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, yy = y + 30, T = A.map((v) => String(v).replace("-", "−")), size = sizeOf(T, c - 7, 18); st.p.forEach((o, i) => { g.box("n" + o, X(i), yy, c - 5, 40, { t: T[o], size, bold: true, r: 7, c: st.bl ? (o >= n - k ? "g1" : "g0") : "soft", fill: "tint" }); }); for (let i = 0; i < n; i++) g.text("i" + i, X(i), yy + 32, String(i), { size: 12.5 }); if (st.a != null && st.b >= st.a) { const l = X(st.a) - c / 2 + 4, q = X(st.b) + c / 2 - 4; g.line("u", l, yy + 47, q, yy + 47, { c: "red", w: 3 }); const m = g.t(["đảo ngược đoạn này", "this part is reversed"]), hw = m.length * 3.7; g.text("ut", Math.max(hw + 2, Math.min(W - hw - 2, (l + q) / 2)), yy + 62, m, { size: 13.5, c: "red", bold: true }); } y = yy + 78; note("lg", st.bl && k ? [`cam: ${k} số cuối ban đầu`, `orange: the last ${k} at the start`] : [" ", " "], { size: 13, c: "g1" }); }
    if (st.done) ans(sm ? st.p.map((o) => String(A[o]).replace("-", "−")).join(", ") : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
