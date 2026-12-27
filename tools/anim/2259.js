const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2259, Remove Digit From Number to Maximize Result. Deleting a digit pulls the next one into its place, so delete the first occurrence that is followed by a larger digit, or the last occurrence if there is none. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 4 to 8 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["3137362", "3"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1231", "1"] },
    ex1: { name: ["Không chỗ nào tăng", "Never a gain"], input: ["5351", "5"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(4, 8), () => r(1, 5)); return [A.join(""), String(A[r(0, A.length - 1)])];
  },
  code: [
    "last = -1",
    "for i, ch in enumerate(number):",
    "    if ch == digit:",
    "        last = i",
    "        if i + 1 < len(number) and number[i + 1] > ch:",
    "            break",
    "return number[:last] + number[last + 1:]",
  ],

  record([S, D]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, cut = (i) => S.slice(0, i) + S.slice(i + 1), occ = [...S].flatMap((c, i) => (c === D ? [i] : [])), toy = n <= 11; let last = -1, gain = false; const Q = []; for (const i of occ) { last = i; const x = S[i + 1]; gain = x !== undefined && x > D; Q.push({ i, x, gain }); if (gain) break; }
    const answer = cut(last), plain = occ.map(cut).reduce((a, b) => (b > a ? b : a)); if (plain !== answer) throw new Error("differs from trying every deletion");
    const f = occ[0], l = occ.at(-1), sh = (t) => (t.length > 14 ? t.slice(0, 12) + "…" : t), m = occ.length;
    push(0, [`Xoá đúng một số ${D} để số còn lại lớn nhất`, `Delete one ${D} to leave the largest number`], [`Số ${D} xuất hiện ${m} lần. Chỉ được xoá <b>một</b> chỗ.`, `The digit ${D} appears ${m === 1 ? "once" : m + " times"}. Only <b>one</b> of them may go.`], { i: -1 });
    push(0, [`Tốt nhất còn ${sh(answer)}`, `The best result is ${sh(answer)}`], [`Xoá số ${D} ở vị trí ${last}. Các số phía sau dồn sang trái.`, `Delete the ${D} at index ${last}. The digits after it move left.`], { i: last, cut: 1, win: 1 });
    const bad = [f, l].filter((i) => cut(i) !== answer);
    push(1, bad.length === 2 ? ["Xoá số đầu tiên? Hay số cuối cùng?", "Delete the first one? Or the last one?"] : bad.length ? (bad[0] === f ? ["Xoá số đầu tiên?", "Delete the first one?"] : ["Xoá số cuối cùng?", "Delete the last one?"]) : ["Thử hết mọi chỗ?", "Try every place?"], bad.length ? [`Được <b>${bad.map((i) => sh(cut(i))).join("</b> hoặc <b>")}</b>, đều kém ${sh(answer)}. Thử hết mọi chỗ thì đúng, nhưng tốn O(n²).`.replace("đều kém", bad.length > 1 ? "đều kém" : "kém"), `That gives <b>${bad.map((i) => sh(cut(i))).join("</b> or <b>")}</b>, less than ${sh(answer)}. Trying every place is right but costs O(n²).`] : ["Đúng, nhưng mỗi lần thử phải so cả chuỗi: O(n²).", "It is right, but each try compares a whole string: O(n²)."], { i: -1, all: 1 });
    push(1, ["Xoá xong, số kế tiếp thế chỗ", "The next digit takes the empty place"], [`Bên trái chỗ xoá <b>không đổi</b>. Số kế tiếp <b>lớn hơn ${D}</b> thì kết quả tăng ngay tại đó, càng sớm càng lợi. Nhỏ hơn thì giảm.`, `The left side <b>does not change</b>. If the next digit is <b>larger than ${D}</b>, the result grows right there, and earlier is better. If it is smaller, it shrinks.`], { i: -1, lines: [0] });
    if (toy) Q.forEach((q, j) => push(2, q.x === undefined ? [`Vị trí ${q.i}: số cuối cùng`, `Index ${q.i}: the last digit`] : q.gain ? [`Vị trí ${q.i}: ${q.x} > ${D}, xoá ngay ở đây`, `Index ${q.i}: ${q.x} > ${D}, delete it here`] : [`Vị trí ${q.i}: ${q.x} ${q.x === D ? "=" : "<"} ${D}, chưa lợi`, `Index ${q.i}: ${q.x} ${q.x === D ? "=" : "<"} ${D}, no gain`], q.x === undefined ? ["Không có số nào phía sau để thế chỗ.", "Nothing follows it to take its place."] : q.gain ? [`Số ${q.x} thế chỗ số ${D}: tăng ở vị trí sớm nhất có thể. <b>Dừng</b>.`, `The ${q.x} replaces the ${D}: a gain at the earliest possible place. <b>Stop</b>.`] : [q.x === D ? `Lại là ${D}: chưa thấy tăng. Nhớ vị trí này rồi tìm tiếp.` : "Xoá ở đây thì số nhỏ đi. Nhớ vị trí này rồi tìm tiếp.", q.x === D ? `Another ${D}: no gain yet. Remember this index and go on.` : "Deleting here makes the number smaller. Remember this index and go on."], { i: q.i, cut: 1, win: q.gain, cmp: 1, lines: q.gain ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] })); else push(2, ["Duyệt từ trái sang phải", "Go from left to right"], [`Dừng ở vị trí ${last}.`, `Stop at index ${last}.`], { i: last, lines: [1, 2, 3, 4, 5] });
    if (!gain) push(2, [`Không chỗ nào tăng: xoá ở vị trí ${last}`, `No gain anywhere: delete at index ${last}`], ["Xoá chỗ <b>cuối cùng</b> để phần đầu được giữ nguyên lâu nhất.", "Delete the <b>last</b> one, so the front stays unchanged for as long as possible."], { i: last, cut: 1, win: 1, lines: [6] });
    end([`Số lớn nhất: <b>${sh(answer)}</b>.`, `The largest number: <b>${sh(answer)}</b>.`], ["Đi qua các chữ số một lần: <b>O(n)</b>.", "One pass over the digits: <b>O(n)</b>."], ["Hai số dài bằng nhau được quyết định ở <b>chữ số khác nhau đầu tiên</b>. Vì vậy hãy tìm chỗ tăng <b>sớm nhất</b>. Bài 402 dùng cùng ý này cho k chữ số.", "Two numbers of equal length are decided at the <b>first digit that differs</b>, so look for the <b>earliest</b> gain. Problem 402 uses the same idea for k digits."], { i: last, cut: 1, win: 1, lines: [6] });
    return { answer, steps, S, D, n, occ, toy, last };
  },

  draw(st, g, { S, D, n, occ, toy, last, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(số quá dài để vẽ)", "(number too long to draw)"]); else {
      const A = [...S]; y += 6;
      const R = cells("a", A, (v, i) => (i === st.i ? "red#" : st.cmp && i === st.i + 1 ? (v > D ? "g2" : "g1") : v === D && !st.done ? "g3" : "g0"), { max: 46, h: 38 });
      if (st.all) { note("h", [`xoá từng số ${D}:`, `delete each ${D}:`], { size: 13.5 }); const p = Math.min(30, (W - 96) / n), x0 = W / 2 - (n - 1) * p / 2 + 24; occ.slice(0, 7).forEach((o, q) => { const best = S.slice(0, o) + S.slice(o + 1) === answer, Y = y + 15 + q * 29; g.text("o" + q, x0 - p / 2 - 10, Y, g.t(["vị trí ", "index "]) + o, { size: 13, a: "end" }); A.filter((_, i) => i !== o).forEach((v, j) => g.box("p" + q + "_" + j, x0 + j * p, Y, p - 3, 25, { t: v, size: 14.5, bold: true, r: 4, c: best ? "g2" : "line", fill: best ? "tint" : "pane", ink: "ink" })); }); y += Math.min(7, occ.length) * 29 + 8; }
      if (st.cut) { note("h2", ["còn lại", "what is left"], { size: 13.5 }); const Y = y + 21, dx = R.c / 2, bad = st.cmp && !st.win; A.forEach((v, i) => { if (i === st.i) return; const j = i < st.i ? i : i - 1; g.box("b" + i, R.X(j) + dx, Y, R.c - 5, 38, { t: v, size: 18, bold: true, r: 7, c: i === st.i + 1 && !st.done ? (st.win && v > D ? "g2" : bad && v < D ? "red" : "g1") : "g2", fill: i === st.i + 1 && !st.done ? "solid" : "tint", ink: i === st.i + 1 && !st.done ? undefined : "ink", from: [R.X(i), R.y] }); }); y += 50; }
    }
    if (st.done) ans(answer.length > 24 ? answer.slice(0, 22) + "…" : answer);
    g.text("floor", 0, y, "");
  },
};
