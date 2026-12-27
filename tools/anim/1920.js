const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1920, Build Array from Permutation. Every value is smaller than n, so one cell can hold the old value and the new one at once, as old + n × new. Viewers play, pause, step or scrub, switch language, change speed and try random permutations of 4 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 0, 4, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 2, 1, 5, 3, 4]] },
    ex1: { name: ["Một phần tử", "A single element"], input: [[0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 7), a = arr(n, (i) => i); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return [a];
  },
  code: [
    "n = len(nums)",
    "for i in range(n):",
    "    nums[i] += n * (nums[nums[i]] % n)",
    "for i in range(n):",
    "    nums[i] //= n",
    "return nums",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, plain = A.map((v) => A[v]), L = { a: ["nums", "nums"], ans: ["ans", "ans"], c: ["ô", "cell"], o: ["cũ", "old"], w: ["mới", "new"], b: ["ghi đè", "in place"] };
    const row = (side, vals, look = []) => ({ side, vals: vals.map(String), look });
    const paint = (f) => A.map((_, i) => f(i));
    push(0, ["Nhảy hai lần từ mỗi ô", "Jump twice from every cell"], ["Cần mảng mới với <b>ans[i] = nums[nums[i]]</b>. Các số là một hoán vị của 0 đến n − 1.", "Build a new array with <b>ans[i] = nums[nums[i]]</b>. The numbers are a permutation of 0 to n − 1."], { rows: [row(L.a, A)] });
    push(0, [`Từ ô 0: tới ô ${A[0]}, lấy được ${plain[0]}`, `From cell 0: go to cell ${A[0]}, read ${plain[0]}`], [`nums[0] = ${A[0]}, rồi nums[${A[0]}] = <b>${plain[0]}</b>. Hàng dưới là đáp án của mọi ô.`, `nums[0] = ${A[0]}, then nums[${A[0]}] = <b>${plain[0]}</b>. The lower row is the answer for every cell.`], { rows: [row(L.a, A, paint((i) => (i === 0 ? "g1#" : i === A[0] ? "g3#" : "g0"))), row(L.ans, plain, paint(() => "g2"))] });
    const B = [...A]; let bad = -1, seen = -1; for (let i = 0; i < n; i++) { const from = B[i]; B[i] = B[from]; if (bad < 0 && B[i] !== plain[i]) { bad = i; seen = B[i]; } }
    push(1, ["Ghi đè ngay tại chỗ?", "Overwrite in place?"], bad < 0 ? ["Ghi thẳng <b>nums[i] = nums[nums[i]]</b> ở đây may mà đúng, nhưng thường thì ô sau cần <b>số cũ</b> đã bị xóa.", "Writing <b>nums[i] = nums[nums[i]]</b> happens to work here, but usually a later cell needs an <b>old value</b> that is gone."] : [`Ghi thẳng thì ô ${bad} thành <b>${seen}</b>, đúng ra là <b>${plain[bad]}</b>: số cũ ở ô ${A[bad]} đã bị ghi đè từ trước.`, `Writing directly turns cell ${bad} into <b>${seen}</b> instead of <b>${plain[bad]}</b>: the old value in cell ${A[bad]} was overwritten earlier.`], { rows: [row(L.b, B, paint((i) => (B[i] === plain[i] ? "g0" : "red#"))), row(L.ans, plain, paint(() => "g2"))] });
    push(1, ["Một ô chứa được hai số", "One cell can hold two numbers"], [`Mọi số đều nhỏ hơn n = ${n}. Ghi <b>cũ + ${n} × mới</b>: chia ${n} lấy <b>dư</b> ra số cũ, lấy <b>thương</b> ra số mới.`, `Every number is below n = ${n}. Store <b>old + ${n} × new</b>: dividing by ${n}, the <b>remainder</b> is the old number and the <b>quotient</b> is the new one.`], { rows: [row(L.a, A)], lines: [0] });
    const C = [...A], N = Array(n).fill("");
    const view = (i, j) => [row(L.c, C, paint((k) => (k === i ? "g1#" : k === j ? "g3" : "g0"))), row(L.o, A, paint((k) => (k === j ? "g3#" : "line"))), row(L.w, N, paint((k) => (k === i ? "g1#" : N[k] === "" ? "line~" : "g2")))];
    push(2, ["Chưa ô nào có số mới", "No cell has a new number yet"], ["Đi từ trái sang phải. Số cũ của mọi ô <b>luôn đọc lại được</b>.", "Go from left to right. The old number of every cell <b>can always be read back</b>."], { rows: view(-1, -1), lines: [0] });
    for (let i = 0; i < n; i++) { const j = A[i], was = C[j], nw = C[j] % n; C[i] += n * nw; N[i] = nw; push(2, [`Ô ${i}: ghi ${A[i]} + ${n} × ${nw} = ${C[i]}`, `Cell ${i}: store ${A[i]} + ${n} × ${nw} = ${C[i]}`], [was >= n ? `Nhìn sang ô ${j}: đang là ${was}, chia ${n} dư <b>${nw}</b>, đúng số cũ.` : `Nhìn sang ô ${j}: đang là <b>${nw}</b>, vẫn là số cũ.`, was >= n ? `Look at cell ${j}: it holds ${was}, and the remainder by ${n} is <b>${nw}</b>, its old number.` : `Look at cell ${j}: it holds <b>${nw}</b>, still its old number.`], { rows: view(i, j), lines: [1, 2] }); }
    const answer = C.map((v) => Math.floor(v / n)); if (String(answer) !== String(plain)) throw new Error("recorded run differs from the plain way");
    push(2, [`Chia mọi ô cho ${n}, giữ phần thương`, `Divide every cell by ${n}, keep the quotient`], [`Ô 0: ${C[0]} chia ${n} được <b>${answer[0]}</b>. Số cũ biến mất, chỉ còn số mới.`, `Cell 0: ${C[0]} divided by ${n} gives <b>${answer[0]}</b>. The old numbers vanish and only the new ones stay.`], { rows: [row(L.c, C, paint(() => "g0")), row(L.ans, answer, paint(() => "g2#"))], lines: [3, 4] });
    const fin = { rows: [row(L.a, A), row(L.ans, answer, paint(() => "g2#"))] };
    end([`ans = <b>[${answer.join(", ")}]</b>.`, `ans = <b>[${answer.join(", ")}]</b>.`], ["Hai lượt đi: <b>O(n)</b>, không cần mảng thứ hai. Tạo mảng mới cũng đúng, nhưng tốn thêm O(n) bộ nhớ.", "Two passes: <b>O(n)</b>, with no second array. A new array is also correct but takes O(n) extra memory."], ["Phải sửa tại chỗ mà còn cần số cũ, và các số đều nhỏ hơn n? <b>Gói hai số vào một ô</b> bằng phép chia lấy dư.", "Editing in place while the old values are still needed, all below n? <b>Pack two numbers into one cell</b> using the remainder."], { ...fin, lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    table("t", st.rows.map((q) => q.vals), (v, i, j) => st.rows[i].look[j] || "g0", { top: A.map((_, i) => i), side: st.rows.map((q) => q.side), sw: 58, h: 40, max: 50 });
    y += 6;
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
