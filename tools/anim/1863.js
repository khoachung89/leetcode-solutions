const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1863, Sum of All Subset XOR Totals. A bit that appears in any number is on in exactly half of all subset XORs, so the total is the OR of all numbers times 2 to the power n minus 1. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 2 or 3 numbers from 1 to 15.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 1, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3]] },
    ex1: { name: ["Các số trùng nhau", "Repeated numbers"], input: [[4, 4, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 3), () => r(1, 15))];
  },
  code: [
    "bits = 0",
    "for x in nums:",
    "    bits |= x",
    "return bits << (len(nums) - 1)",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, all = 1 << n, half = all / 2, X = Array.from({ length: all }, (_, m) => A.reduce((v, a, i) => (m >> i & 1 ? v ^ a : v), 0)), plain = X.reduce((a, v) => a + v, 0); let or = 0; const O = A.map((a) => (or |= a)); const answer = or * half; if (answer !== plain) throw new Error("recorded run differs from adding every subset");
    const bw = Math.max(1, or.toString(2).length), P = Array.from({ length: bw }, (_, k) => 1 << (bw - 1 - k)), top = P[0], who = A.find((a) => a & top) ?? A[0], bin = (v) => v.toString(2).padStart(bw, "0"), small = n <= 3, j0 = A.indexOf(who), sum = X.filter((v) => v).map(num).join(" + ") || "0";
    push(0, ["XOR của mọi tập con", "The XOR of every subset"], ["Với mỗi tập con, <b>XOR</b> các số trong đó. Rồi cộng tất cả kết quả lại. Tập rỗng cho 0.", "For every subset, <b>XOR</b> its numbers. Then add up all the results. The empty subset gives 0."], { view: "nums" });
    push(0, [`Tổng là ${num(answer)}`, `The total is ${numE(answer)}`], small ? [`Có ${num(all)} tập con: ${sum} = <b>${num(answer)}</b>.`, `There are ${numE(all)} subsets: ${sum} = <b>${numE(answer)}</b>.`] : [`Có ${num(all)} tập con.`, `There are ${numE(all)} subsets.`], { view: "subs" });
    push(1, ["Tính từng tập con?", "Work out every subset?"], [`Chạy được, nhưng cứ thêm một số thì số tập con <b>gấp đôi</b>: 12 số là 4.096 tập, 30 số là hơn <b>1 tỉ</b>.`, "It works, but each extra number <b>doubles</b> the subsets: 12 numbers make 4,096, and 30 make over <b>1 billion</b>."], { view: "subs" });
    push(1, ["Xét riêng từng bit", "Look at one bit at a time"], [`Lấy bit ${top}, có trong số ${who}. Thêm hay bớt ${who} thì bit này <b>đảo ngược</b>. Vậy nó bật ở <b>đúng một nửa</b> số tập con.`, `Take bit ${top}, found in ${who}. Adding or removing ${who} <b>flips</b> it. So it is on in <b>exactly half</b> of the subsets.`], { view: "bits", b: 0 });
    push(2, ["Tìm những bit có mặt", "Find the bits that appear"], ["Viết các số ra nhị phân. Dùng <b>OR</b> để gom mọi bit có trong ít nhất một số.", "Write the numbers in binary. Use <b>OR</b> to collect every bit that appears in at least one number."], { view: "or", i: -1, or: 0, lines: [0] });
    if (n <= 12) A.forEach((a, i) => { const p = i ? O[i - 1] : 0; push(2, [`${num(p)} OR ${num(a)} = ${num(O[i])}`, `${numE(p)} OR ${numE(a)} = ${numE(O[i])}`], O[i] === p ? [`${num(a)} không có bit nào mới.`, `${numE(a)} brings no new bit.`] : [`Các bit mới từ ${num(a)}: <b>${P.filter((q) => (O[i] & ~p) & q).join(", ")}</b>.`, `New from ${numE(a)}: <b>${P.filter((q) => (O[i] & ~p) & q).join(", ")}</b>.`], { view: "or", i, or: O[i], lines: [1, 2] }); });
    let run = 0; P.forEach((q, k) => { const on = (or & q) > 0, add = on ? q * half : 0; if (X.filter((v) => v & q).length !== (on ? half : 0)) throw new Error("not half"); run += add; push(2, on ? [`Bit ${q}: ${num(half)} × ${q} = ${num(add)}`, `Bit ${q}: ${numE(half)} × ${q} = ${numE(add)}`] : [`Bit ${q}: không số nào có`, `Bit ${q}: in none of the numbers`], on ? [`Bật ở ${num(half)} trong ${num(all)} tập con. Cộng dồn: <b>${num(run)}</b>.`, `It is on in ${numE(half)} of the ${numE(all)} subsets. Running total: <b>${numE(run)}</b>.`] : [`Không tập con nào bật bit này. Cộng dồn vẫn là <b>${num(run)}</b>.`, `No subset turns it on. The running total stays <b>${numE(run)}</b>.`], { view: "bits", b: k, lines: [3] }); });
    end([`${num(or)} × ${num(half)} = <b>${num(answer)}</b>.`, `${numE(or)} × ${numE(half)} = <b>${numE(answer)}</b>.`], ["OR một lượt: <b>O(n)</b>, thay vì đi qua cả <b>2ⁿ</b> tập con.", "One OR pass: <b>O(n)</b>, instead of going through all <b>2ⁿ</b> subsets."], ["Cộng rất nhiều kết quả XOR? <b>Tách theo từng bit</b> rồi đếm xem mỗi bit bật bao nhiêu lần. Bài 477 cũng vậy.", "Adding up many XOR results? <b>Split by bit</b> and count how often each one is on. Problem 477 works the same way."], { view: "or", i: n, or, fin: 1, lines: [3] });
    return { answer, steps, A, n, P, X, bw, half, or };
  },

  draw(st, g, { A, n, P, X, bw, half, or, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const bits = (v) => [...v.toString(2).padStart(bw, "0")], name = (m) => (m ? "{" + A.filter((_, i) => m >> i & 1).join(", ") + "}" : ["rỗng", "empty"]);
    if (st.view === "nums") { cells("a", A.map(String), () => "g0", { h: 44, max: 60, idx: false, size: 20 }); }
    else if (n > 3) note("big", ["(quá nhiều tập con để vẽ)", "(too many subsets to draw)"]);
    else if (st.view === "subs") table("s", X.map((v) => [String(v)]), (v) => (v === "0" ? "line" : "g0"), { top: ["XOR"], side: X.map((_, m) => name(m)), sw: 90, h: 28, max: 70 });
    else if (st.view === "bits") table("b", X.map((v) => [...bits(v), "= " + v]), (v, i, k) => (k === bw ? "line-" : k === st.b ? (v === "1" ? "g2#" : "line") : v === "1" ? "g0-" : "line-"), { top: [...P, "XOR"], side: X.map((_, m) => name(m)), sw: 90, h: 28, max: 50 });
    else { table("o", [...A.map(bits), bits(st.or)], (v, i, k) => (i === n ? (v === "1" ? "g2#" : "line") : v === "0" ? "line" : i === st.i ? "g1#" : i < st.i ? "g0" : "soft"), { top: P, side: [...A.map(String), "OR"], sw: 40, h: 38, max: 50 }); note("t", st.fin ? [`OR là ${or}, một nửa số tập con là ${half}`, `the OR is ${or}, half of the subsets is ${half}`] : [`OR tới giờ: ${st.or}`, `OR so far: ${st.or}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
