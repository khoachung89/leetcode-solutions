const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2708, Maximum Strength of a Group. Take every number that is not zero, since it only makes the product bigger in size. Then fix the sign: with an odd number of negatives, drop the one nearest zero. The running product is shown below. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays from −9 to 9.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -1, 0, -5, 2, 5, -9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, -1, -5, 2, 5, -9]] },
    ex1: { name: ["Chỉ còn số 0", "Only a zero is left"], input: [[-5, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => r(-6, 6))];
  },
  code: [
    ["chỉ có một số:   trả về chính nó", "only one number:   return it"],
    ["lấy mọi số dương          (số 0 thì bỏ)", "take every positive number          (skip the zeros)"],
    ["số lượng số âm lẻ:   bỏ số âm gần 0 nhất", "odd number of negatives:   drop the one nearest 0"],
    ["lấy các số âm còn lại", "take the remaining negatives"],
    ["không lấy được số nào:   trả về 0", "nothing taken:   return 0"],
    ["trả về tích các số đã lấy", "return the product of what was taken"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, NG = A.map((v, i) => i).filter((i) => A[i] < 0), Z = A.map((v, i) => i).filter((i) => A[i] === 0), P = A.map((v, i) => i).filter((i) => A[i] > 0), one = n === 1; let drop = -1; if (!one && NG.length % 2) { drop = NG[0]; for (const i of NG) if (A[i] >= A[drop]) drop = i; } const T = one ? [0] : [...P, ...NG.filter((i) => i !== drop)].sort((a, b) => a - b); const answer = T.length ? T.reduce((p, i) => p * A[i], 1) : 0; const X = T.map((i) => (A[i] < 0 ? `(${num(A[i])})` : num(A[i]))).join(" × ");
    push(0, ["Tích lớn nhất của một nhóm", "The largest product of a group"], ["Chọn <b>ít nhất một số</b> sao cho tích của chúng lớn nhất.", "Pick <b>at least one number</b> so that their product is largest."], {});
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], ["Hai số âm nhân nhau thành số <b>dương</b>.", "Two negatives multiply to a <b>positive</b> number."], { f: true });
    push(1, ["Lấy hết mọi số?", "Take them all?"], Z.length ? ["Có số 0 là tích thành <b>0</b> ngay.", "A zero makes the whole product <b>0</b>."] : [`Tích là <b>${num(A.reduce((p, v) => p * v, 1))}</b>${A.reduce((p, v) => p * v, 1) === answer ? ". May là đủ, nhưng có số 0 hay lẻ số âm thì hỏng." : ": số âm lẻ làm hỏng dấu."}`, `The product is <b>${numE(A.reduce((p, v) => p * v, 1))}</b>${A.reduce((p, v) => p * v, 1) === answer ? ". Fine here, but a zero or an odd number of negatives would ruin it." : ": an odd number of negatives spoils the sign."}`], { all: true });
    if (one) push(2, ["Chỉ có một số", "Only one number"], ["Phải chọn nó, dù nó <b>âm</b>.", "It must be picked, even if <b>negative</b>."], { f: true, lines: [0] }); else { push(2, ["Bỏ các số 0, lấy số dương", "Skip zeros, take positives"], ["Mọi số khác 0 đều <b>không làm tích nhỏ đi</b> về độ lớn. Nên lấy càng nhiều càng tốt.", "A number other than 0 never makes the product <b>smaller in size</b>. So take as many as possible."], { k: 1, lines: [0, 1] }); push(2, [`Có ${NG.length} số âm: ${NG.length % 2 ? "lẻ" : "chẵn"}`, `${NG.length} negative${es(NG.length)}: ${NG.length % 2 ? "odd" : "even"}`], NG.length % 2 ? [`Phải bỏ một số âm. Bỏ <b>${num(A[drop])}</b>, số gần 0 nhất, để mất ít nhất.`, `One must go. Drop <b>${numE(A[drop])}</b>, the nearest to 0, to lose the least.`] : ["Số lượng chẵn: tích sẽ <b>dương</b>, không phải bỏ số nào.", "An even number: the product is <b>positive</b>, so drop none."], { k: 2, lines: [2] }); push(2, T.length ? ["Nhân các số đã lấy", "Multiply what was taken"] : ["Không lấy được số nào", "Nothing was taken"], T.length ? (n <= 8 ? [`${X} = <b>${num(answer)}</b>.`, `${X} = <b>${numE(answer)}</b>.`] : [`Tích là <b>${num(answer)}</b>.`, `The product is <b>${numE(answer)}</b>.`]) : ["Phải chọn ít nhất một số, nên chọn <b>số 0</b>.", "At least one is needed, so pick <b>a zero</b>."], { f: true, lines: T.length ? [3, 5] : [4] }); }
    end([`Tích lớn nhất: <b>${num(answer)}</b>.`, `The largest product: <b>${numE(answer)}</b>.`], ["Chỉ cần tìm số âm gần 0 nhất: <b>O(n)</b>.", "Only the negative nearest 0 must be found: <b>O(n)</b>."], ["Tích lớn nhất? Xét <b>độ lớn</b> trước, rồi mới sửa <b>dấu</b>.", "Largest product? Look at <b>size</b> first, then fix <b>the sign</b>."], { f: true, lines: [5] });
    return { answer, steps, A, drop, T: T.length ? T : [Z[0]], one, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, drop, T, one, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const inn = (i) => T.includes(i), kd = (i) => (A[i] > 0 ? "g0" : A[i] < 0 ? "g3" : "");
    cells("a", A.map((v) => String(v).replace("-", "−")), (v, i) => (st.f ? (inn(i) ? "g2!" : i === drop && !one ? "red-" : "-") : st.all ? "red" : st.k === 1 ? (A[i] > 0 ? "g2!" : A[i] < 0 ? "g3" : "-") : st.k === 2 ? (A[i] > 0 ? "g2" : A[i] < 0 ? (i === drop ? "red!" : "g3!") : "-") : kd(i)), { max: 44 });
    note("n", st.f ? ["xanh lá: các số được chọn", "green: the chosen numbers"] : st.k === 2 && drop >= 0 ? ["đỏ: số âm bị bỏ", "red: the dropped negative"] : ["xanh: số dương, tím: số âm", "blue: positive, purple: negative"], { size: 12.5 });
    if (st.done) ans([`tích ${out}`, `product ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
