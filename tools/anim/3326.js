const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3326, Minimum Division Operations to Make Array Non Decreasing. Dividing a number by its largest proper divisor leaves its smallest prime factor, and a second go changes nothing. So each number has two possible values, and going from right to left you shrink only when forced. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[15, 4, 25, 9, 14]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[25, 7]] },
    ex1: { name: ["Thu nhỏ rồi vẫn lớn", "Still too large after shrinking"], input: [[4, 9, 7, 6, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 7), a = []; let v = r(2, 6); for (let i = 0; i < n; i++) { v = Math.min(30, v + r(0, 5)); a.push(r(0, 2) ? v : r(4, 30)); } return [a];
  },
  code: [
    ["sàng:   nhỏ[v] = ước nguyên tố nhỏ nhất của v", "sieve:   small[v] = smallest prime factor of v"],
    ["với i đi từ phải sang trái,   bắt đầu sát số cuối:", "for i from right to left,   starting next to the last:"],
    ["    A[i] ≤ A[i + 1]:   giữ nguyên", "    A[i] ≤ A[i + 1]:   leave it"],
    ["    ngược lại:   A[i] = nhỏ[A[i]],   thao tác += 1", "    otherwise:   A[i] = small[A[i]],   operations += 1"],
    ["        vẫn lớn hơn A[i + 1]:   trả về −1", "        still more than A[i + 1]:   return −1"],
    ["trả về số thao tác", "return operations"],
  ],

  record([A0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = [...A0], n = A.length, sp = (v) => { for (let p = 2; p * p <= v; p++) if (v % p === 0) return p; return v; }, sm = n <= 9 && A.every((v) => v <= 200), T = [], ch = []; let answer = 0; if (sm) T.push({ i: n - 1, A: [...A], first: true, c: 0, ch: [] }); for (let i = n - 2; i >= 0; i--) { const o = A[i]; if (o > A[i + 1]) { const q = sp(o); if (q > A[i + 1]) { answer = -1; if (sm) T.push({ i, A: [...A], o, q, bad: true, c: ch.length, ch: [...ch] }); break; } A[i] = q; answer++; ch.push(i); if (sm) T.push({ i, A: [...A], o, q, cut: true, c: answer, ch: [...ch] }); } else if (sm) T.push({ i, A: [...A], o, c: answer, ch: [...ch] }); } const e0 = A0.find((v) => sp(v) < v) ?? 25;
    push(0, ["Làm cho mảng không giảm", "Make the array never go down"], ["Một thao tác: chia một số cho <b>ước lớn nhất nhỏ hơn chính nó</b>.", "One operation: divide a number by <b>its largest divisor below itself</b>."], {});
    push(0, answer < 0 ? ["Không làm được", "It cannot be done"] : [`Ít nhất ${num(answer)} thao tác`, `At least ${numE(answer)} operation${es(answer)}`], answer < 0 ? ["Khi đó trả về −1.", "Then we return −1."] : answer ? ["Các số màu xanh lá đã được thu nhỏ.", "The green numbers were shrunk."] : ["Mảng đã không giảm sẵn rồi.", "The array never goes down already."], { A: answer < 0 ? undefined : [...A], ch: [...ch] });
    push(1, ["Thử mọi cách chọn thao tác?", "Try every choice of operations?"], ["Mỗi số làm hoặc không: <b>2ⁿ</b> cách.", "Each number either way: <b>2ⁿ</b> choices."], {});
    push(1, ["Thao tác nhiều lần lên một số?", "Operate on a number many times?"], ["Sau một lần nó là <b>số nguyên tố</b>, mà ước nhỏ hơn duy nhất là 1. Làm nữa không đổi gì.", "After one go it is <b>a prime</b>, whose only smaller divisor is 1. More does nothing."], {});
    push(2, [`Ví dụ ${num(e0)} chỉ có thể thành ${num(sp(e0))}`, `For example, ${numE(e0)} can only become ${numE(sp(e0))}`], [sp(e0) < e0 ? `${num(e0)} ÷ ${num(e0 / sp(e0))} = <b>${num(sp(e0))}</b>, chính là <b>ước nguyên tố nhỏ nhất</b>.` : "Mọi số ở đây chia cho 1, nên không đổi.", sp(e0) < e0 ? `${numE(e0)} ÷ ${numE(e0 / sp(e0))} = <b>${numE(sp(e0))}</b>, its <b>smallest prime factor</b>.` : "Every number here divides by 1 and stays."], { lines: [0] });
    T.forEach((t) => push(2, t.first ? [`Số cuối ${num(t.A[t.i])}: giữ nguyên`, `The last one, ${numE(t.A[t.i])}: leave it`] : t.bad ? [`${num(t.o)} vẫn quá lớn`, `${numE(t.o)} is still too large`] : t.cut ? [`${num(t.o)} thu nhỏ còn ${num(t.q)}`, `${numE(t.o)} shrinks to ${numE(t.q)}`] : [`${num(t.o)}: giữ nguyên`, `${numE(t.o)}: leave it`], t.first ? ["Số cuối càng lớn thì bên trái <b>càng dễ</b>.", "The larger the last number, <b>the easier</b> for those on the left."] : t.bad ? [`Cùng lắm chỉ còn ${num(t.q)}, vẫn hơn ${num(t.A[t.i + 1])}. <b>Trả về −1</b>.`, `At best it becomes ${numE(t.q)}, still above ${numE(t.A[t.i + 1])}. <b>Return −1</b>.`] : t.cut ? [`${num(t.o)} > ${num(t.A[t.i + 1])} nên <b>buộc phải thu nhỏ</b>. Giờ ${num(t.q)} ≤ ${num(t.A[t.i + 1])}.`, `${numE(t.o)} > ${numE(t.A[t.i + 1])}, so it <b>must shrink</b>. Now ${numE(t.q)} ≤ ${numE(t.A[t.i + 1])}.`] : [`${num(t.o)} ≤ ${num(t.A[t.i + 1])}, không cần làm gì.`, `${numE(t.o)} ≤ ${numE(t.A[t.i + 1])}, nothing to do.`], { ...t, lines: t.first ? [1] : t.bad ? [3, 4] : t.cut ? [3] : [2] })); if (!sm) push(2, ["Đi từ phải sang trái", "Go from right to left"], ["Chỉ thu nhỏ khi số này lớn hơn số bên phải.", "Shrink only when a number exceeds the one to its right."], { lines: [1, 2, 3, 4] });
    end(answer < 0 ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Ít nhất <b>${num(answer)}</b> thao tác.`, `At least <b>${numE(answer)}</b> operation${es(answer)}.`], ["Sàng một lần rồi quét một lượt: <b>O(M log log M + n)</b>.", "One sieve, one sweep: <b>O(M log log M + n)</b>."], ["Thao tác nghe rắc rối? Xem nó <b>thực sự biến số thành gì</b>.", "An odd-looking operation? Work out <b>what it really turns a number into</b>."], { A: answer < 0 ? undefined : [...A], ch: [...ch], lines: [answer < 0 ? 4 : 5] });
    return { answer, steps, A0, sm };
  },

  draw(st, g, { A0, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài hoặc số quá lớn để vẽ)", "(array too long or numbers too large to draw)"]); else { const L = st.A || A0, H = 130, mx = Math.max(...A0), ch = new Set(st.ch || []), n = A0.length; const y0 = y, B = bars("a", L, H, (_, i) => (i === st.i ? (st.bad ? "red!" : st.cut ? "g2!" : "g1!") : ch.has(i) ? "g2" : st.i != null && i > st.i ? "g0" : ""), { max: 46, top: mx }); A0.forEach((v, i) => { if (ch.has(i)) g.box("o" + i, B.X(i), (B.Y(v) + B.Y(L[i])) / 2, B.c, B.Y(L[i]) - B.Y(v), { t: "", r: 3, ...look("soft-~") }); });
    if (st.i != null) chips("z", [[`thao tác: ${st.c}`, `operations: ${st.c}`]], () => "g4"); }
    if (st.done) ans(answer < 0 ? "−1" : [`${answer} thao tác`, `${answer} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
