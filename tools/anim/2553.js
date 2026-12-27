const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2553, Separate the Digits in an Array. Written as text, a number already shows its digits in the right order, so copy them one by one. Taking them with remainders by 10 would give them backwards. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 2 to 4 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[13, 205, 80, 7]] },
    ex1: { name: ["Mỗi số một chữ số", "One digit each"], input: [[7, 1, 3, 9]] },
    ex2: { name: ["Nhiều số 0", "Many zeros"], input: [[1000, 20]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 4), () => r(1, [9, 99, 999][r(0, 2)]))];
  },
  code: [
    "result = []",
    "for x in nums:",
    "    for ch in str(x):",
    "        result.append(int(ch))",
    "return result",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = [], own = []; A.forEach((x, i) => { for (const c of String(x)) { answer.push(+c); own.push(i); } });
    const plain = A.flatMap((x) => { const d = []; while (x) { d.unshift(x % 10); x = Math.floor(x / 10); } return d; }); if (JSON.stringify(plain) !== JSON.stringify(answer)) throw new Error("recorded run differs from remainders by 10");
    const m = answer.length, rev = A.flatMap((x) => [...String(x)].reverse().map(Number)), ex = A.find((x) => x > 9 && [...String(x)].reverse().join("") !== String(x)), zero = answer.includes(0), sh = (L) => L.slice(0, 12).join(", ") + (L.length > 12 ? ", …" : "");
    push(0, ["Tách từng số thành các chữ số", "Break every number into its digits"], ["Trả về một dãy phẳng gồm mọi chữ số, <b>giữ đúng thứ tự</b> như khi đọc từ trái sang phải.", "Return one flat list of all the digits, <b>in the same order</b> as you read them from left to right."], { k: 0 });
    push(0, [`Có ${num(m)} chữ số`, `There ${m === 1 ? "is" : "are"} ${numE(m)} digit${es(m)}`], [zero ? "Các số 0 cũng là chữ số, không được bỏ." : `${num(n)} số tách ra thành ${num(m)} chữ số.`, zero ? "Zeros are digits too and must not be dropped." : `${numE(n)} number${es(n)} give${n === 1 ? "s" : ""} ${numE(m)} digit${es(m)}.`], { k: m, fin: 1 });
    push(1, ["Lấy chữ số bằng phép chia cho 10?", "Peel digits off by dividing by 10?"], ex ? [`${num(ex)} chia 10 dư ${ex % 10}, nên <b>chữ số cuối</b> ra trước. Cả dãy thành [${sh(rev)}]: sai thứ tự.`, `${numE(ex)} divided by 10 leaves ${ex % 10}, so the <b>last digit</b> comes out first. The list becomes [${sh(rev)}]: the wrong order.`] : ["Ở đây thì không sao. Nhưng với 13, <b>chữ số cuối</b> ra trước: được 3, 1 thay vì 1, 3.", "It does no harm here. But with 13 the <b>last digit</b> comes out first: 3, 1 instead of 1, 3."], { k: 0, bad: ex ? A.indexOf(ex) : -1 });
    push(1, ["Viết ra chữ là đã đúng thứ tự", "As text, the order is already right"], ["Đổi số thành chữ rồi chép từng ký tự. Không phải đảo ngược, và số 0 ở giữa hay ở cuối vẫn còn.", "Turn the number into text and copy each character. Nothing to reverse, and zeros in the middle or at the end stay."], { k: 0 });
    push(2, ["Dãy kết quả còn trống", "The result starts empty"], ["Xem từng số từ trái sang.", "Take the numbers from left to right."], { k: 0, i: -1, lines: [0] });
    if (m <= 13) for (let k = 0; k < m; k++) { const i = own[k], s = String(A[i]), p = k - own.indexOf(i), lst = p === s.length - 1; push(2, s.length === 1 ? [`${A[i]} chỉ có một chữ số`, `${A[i]} has just one digit`] : [`${num(A[i])}: chép số ${s[p]}`, `${numE(A[i])}: copy the ${s[p]}`], s.length === 1 ? ["Chép nguyên nó sang.", "Copy it as it is."] : s[p] === "0" ? ["Là số 0 nhưng vẫn phải chép.", "It is a zero, but it still has to be copied."] : lst ? ["Đó là chữ số cuối của số này.", "That is the last digit of this number."] : p === 0 ? ["Bắt đầu từ chữ số bên trái.", "Start with the digit on the left."] : ["Sang chữ số kế tiếp.", "On to the next digit."], { k: k + 1, i, p, lines: [1, 2, 3] }); }
    else { let k = 0; A.slice(0, 20).forEach((x, i) => { k += String(x).length; push(2, [`${num(x)}: chép ${String(x).length} chữ số`, `${numE(x)}: copy ${String(x).length} digit${es(String(x).length)}`], ["Từ trái sang phải.", "From left to right."], { k, i, lines: [1, 2, 3] }); }); }
    end([`Đáp án: <b>[${sh(answer)}]</b>.`, `The answer: <b>[${sh(answer)}]</b>.`], [`Mỗi chữ số chép một lần, ở đây là ${num(m)} lần: <b>O(tổng số chữ số)</b>.`, `Each digit is copied once, ${numE(m)} time${es(m)} here: <b>O(total digits)</b>.`], ["Cần chữ số <b>từ trái</b>: đổi thành chữ. Chia cho 10 thì ra <b>từ phải</b>, phải đảo lại.", "Digits <b>from the left</b>: use text. Dividing by 10 gives them <b>from the right</b>, so they need reversing."], { k: m, fin: 1, lines: [4] });
    return { answer, steps, A, own, m };
  },

  draw(st, g, { A, own, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (m > 20) note("b", ["(mảng dài quá, không vẽ)", "(the array is too long to draw)"]); else {
      note("h", ["mảng", "the array"], { size: 13.5 });
      chips("a", A.map(String), (v, i) => (i === st.bad ? "red" : i === st.i ? "g1#" : st.i !== undefined && i < st.i ? "line-" : "g0"), { min: 52, h: 38, size: 20 });
      if (st.i !== undefined) { const on = st.i >= 0; note("h2", ["các chữ số của số đang xem", "digits of the current number"], { size: 13.5 }); if (on) cells("d", [...String(A[st.i])], (v, i) => (st.p === undefined || i === st.p ? "g1#" : i < st.p ? "line-" : "g1"), { max: 46, h: 40, idx: false, size: 20 }); else y += 50; }
      note("h3", ["kết quả", "result"], { size: 13.5, bold: true, c: "g2" });
      const per = m > 10 ? Math.ceil(m / 2) : m;
      for (let s = 0; s < m; s += per) cells("r" + s + "_", answer.slice(s, s + per).map((v, i) => (s + i < st.k ? String(v) : "")), (v, i) => (s + i >= st.k ? "line-" : s + i === st.k - 1 && st.i >= 0 ? "g2#" : "g2"), { max: 44, h: 38, idx: false, size: 19 });
    }
    if (st.done) ans(`[${answer.slice(0, 10).join(", ")}${m > 10 ? ", …" : ""}]`);
    g.text("floor", 0, y, "");
  },
};
