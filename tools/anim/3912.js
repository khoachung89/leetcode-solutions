const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3912, Valid Elements in an Array. Larger than everything on one side means larger than the maximum of that side, so prepare the right maxima and carry the left one. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 2, 4, 3, 4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 4, 2, 3, 2]] },
    ex1: { name: ["Bằng nhau hết", "All equal"], input: [[5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(1, 12))];
  },
  code: [
    "for i in range(n - 2, -1, -1):",
    "    right_max[i] = max(right_max[i + 1], nums[i + 1])",
    "left_max = 0",
    "for i, v in enumerate(nums):",
    "    if i in (0, n - 1) or v > left_max or v > right_max[i]:",
    "        result.append(v)",
    "    left_max = max(left_max, v)",
    "return result",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, R = Array(n).fill(0), L = Array(n).fill(0), sm = n <= 12, sh = (v) => "[" + (v.length > 16 ? v.slice(0, 16).join(", ") + ", …" : v.join(", ")) + "]";
    for (let i = n - 2; i >= 0; i--) R[i] = Math.max(R[i + 1], A[i + 1]);
    for (let i = 1; i < n; i++) L[i] = Math.max(L[i - 1], A[i - 1]);
    const keep = A.map((v, i) => i === 0 || i === n - 1 || v > L[i] || v > R[i]), answer = A.filter((_, i) => keep[i]), plain = A.filter((v, i) => A.slice(0, i).every((x) => x < v) || A.slice(i + 1).every((x) => x < v)), nb = A.filter((v, i) => i === 0 || i === n - 1 || v > A[i - 1] || v > A[i + 1]);
    if (String(plain) !== String(answer)) throw new Error("side maxima differ from brute force");
    const wrong = String(nb) !== String(answer), t = A.findIndex((v, i) => !keep[i] && (v > A[i - 1] || v > A[i + 1]));
    push(0, ["Giữ số lớn hơn mọi số ở một phía", "Keep numbers larger than all on one side"], ["Lớn hơn <b>hẳn</b> mọi số bên trái, hoặc mọi số bên phải. Hai đầu luôn được giữ.", "<b>Strictly</b> larger than everything on the left, or everything on the right. Both ends always stay."]);
    push(0, [`Giữ lại ${answer.length} số`, `${answer.length} number${es(answer.length)} stay${answer.length === 1 ? "s" : ""}`], [`Kết quả: <b>${sh(answer)}</b>.`, `The result: <b>${sh(answer)}</b>.`], { u: n - 1 });
    push(1, ["Chỉ so với hai số bên cạnh?", "Compare only with the two neighbours?"], wrong ? [`Sẽ ra ${sh(nb)}, <b>sai</b>: số ${A[t]} ở ô ${t} lớn hơn một số bên cạnh, nhưng phía nào cũng có số từ ${A[t]} trở lên.`, `That gives ${sh(nb)}, which is <b>wrong</b>: the ${A[t]} in slot ${t} beats a neighbour, yet each side has some number of ${A[t]} or more.`] : ["Ở đây tình cờ ra đúng, nhưng đề hỏi về <b>mọi số</b> ở một phía, không chỉ số bên cạnh.", "Here it happens to work, but the task is about <b>every number</b> on a side, not just the neighbour."], { t: wrong ? t : -1 });
    push(1, ["Ý chính: chỉ cần số lớn nhất mỗi phía", "Key idea: only each side's maximum matters"], ["Lớn hơn mọi số bên trái nghĩa là lớn hơn <b>số lớn nhất</b> bên trái. Bên phải cũng vậy.", "Larger than everything on the left means larger than the <b>largest</b> on the left. The same goes for the right."]);
    push(2, ["Đi ngược để lập hàng max phải", "Go backwards to build the right maxima"], ["Bên phải ô cuối không có gì, ghi 0.", "Nothing lies to the right of the last slot, so write 0."], { rf: n - 1, lines: [0] });
    if (sm) for (let i = n - 2; i >= 0; i--) push(2, [`Ô ${i}: max phải = ${R[i]}`, `Slot ${i}: right max = ${R[i]}`], [`Lớn hơn trong hai số ${R[i + 1]} và ${A[i + 1]}.`, `The larger of ${R[i + 1]} and ${A[i + 1]}.`], { rf: i, now: i, lines: [0, 1] });
    if (sm) A.forEach((v, i) => { const end0 = i === 0 || i === n - 1, l = v > L[i], rr = v > R[i]; push(2, keep[i] ? [`Giữ ${v} ở ô ${i}`, `Keep the ${v} in slot ${i}`] : [`Bỏ ${v} ở ô ${i}`, `Drop the ${v} in slot ${i}`], end0 ? ["Hai đầu mảng luôn được giữ.", "The ends of the array always stay."] : l ? [`${v} > ${L[i]}, lớn hơn mọi số bên trái.`, `${v} > ${L[i]}, larger than everything on the left.`] : rr ? [`Thua bên trái (${L[i]}), nhưng ${v} > ${R[i]} nên thắng cả bên phải.`, `It does not beat the left (${L[i]}), but ${v} > ${R[i]} beats the whole right.`] : [`Không lớn hơn hẳn ${L[i]} bên trái, cũng không lớn hơn hẳn ${R[i]} bên phải.`, `Not strictly above ${L[i]} on the left, nor above ${R[i]} on the right.`], { rf: 0, u: i, now: i, w: end0 ? "" : l ? "L" : rr ? "R" : "X", lines: keep[i] ? [3, 4, 5, 6] : [3, 4, 6] }); });
    end([`Trả về <b>${sh(answer)}</b>.`, `Return <b>${sh(answer)}</b>.`], ["Một lượt ngược, một lượt xuôi: <b>O(n)</b> thay vì O(n²), thêm một mảng phụ.", "One pass back, one pass forward: <b>O(n)</b> instead of O(n²), with one extra array."], ["Đổi <b>mọi phần tử</b> một phía thành <b>số lớn nhất</b> phía đó. Chú ý chữ <b>hẳn</b>: bằng nhau là không tính.", "Turn <b>every element</b> on a side into that side's <b>maximum</b>. Mind the word <b>strictly</b>: a tie does not count."], { rf: 0, u: n - 1, lines: [7] });
    return { answer, steps, A, n, L, R, keep };
  },

  draw(st, g, { A, n, L, R, keep, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 8;
    const sw = 62, ww = W - 8;
    bars("b", A, 84, (v, i) => (st.t === i ? "red#" : i === st.now ? (st.u === undefined ? "g1" : keep[i] ? "g2#!" : "red!") : st.u !== undefined && i <= st.u ? (keep[i] ? "g2#" : "line~") : "g0"), { x: W / 2 + sw / 2, w: ww - sw, max: 46 });
    if (st.rf !== undefined) { y += 4; table("m", [A.map((_, i) => (st.u !== undefined && i <= st.u ? L[i] : "")), A.map((_, i) => (i >= st.rf ? R[i] : ""))], (v, i, j) => (v === "" ? "line~" : j === st.now ? (i ? (st.u === undefined ? "g1#" : st.w === "R" ? "g2#" : st.w === "X" ? "red" : "g3") : st.w === "L" ? "g2#" : st.w === "X" || st.w === "R" ? "red" : "g3") : "g3"), { side: [["max trái", "left max"], ["max phải", "right max"]], sw, max: 46, top: A.map((_, i) => i) }); }
    else note("c", st.u !== undefined ? ["xanh ngọc: được giữ; nét đứt: bị bỏ", "teal: kept; dashed: dropped"] : ["số dưới cột là giá trị", "the number under a bar is its value"], { size: 13 });
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
