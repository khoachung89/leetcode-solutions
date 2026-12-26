const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2951, Find the Peaks. A place is a peak when it is strictly larger than both neighbours, so each inner place is checked on its own, and the two ends never count. Viewers play, pause, step or scrub, switch language, change speed and try random mountains of 5 to 8 heights.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 3, 6, 6, 2, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 3, 8, 5]] },
    ex1: { name: ["Không có đỉnh nào", "No peak at all"], input: [[1, 3, 3, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 8), () => r(1, 9))];
  },
  code: [
    "peaks = []",
    "for i in range(1, len(mountain) - 1):",
    "    left, right = mountain[i - 1], mountain[i + 1]",
    "    if mountain[i] > left and mountain[i] > right:",
    "        peaks.append(i)",
    "return peaks",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = [], S = []; for (let i = 1; i < n - 1; i++) { const ok = A[i] > A[i - 1] && A[i] > A[i + 1]; if (ok) answer.push(i); S.push({ i, ok, f: [...answer] }); }
    const plain = []; let up = -1; for (let i = 1; i < n; i++) { if (A[i] > A[i - 1]) up = i; else { if (A[i] < A[i - 1] && up === i - 1 && i > 1) plain.push(i - 1); up = -1; } } if (String(plain) !== String(answer)) throw new Error("scan differs from the climb-then-fall count");
    const loose = A.map((_, i) => i).filter((i) => (i === 0 || A[i] >= A[i - 1]) && (i === n - 1 || A[i] >= A[i + 1])), bad = loose.filter((i) => !answer.includes(i)), L = (a) => "[" + a.join(", ") + "]", flat = bad.find((i) => i > 0 && i < n - 1), edge = bad.find((i) => i === 0 || i === n - 1);
    push(0, ["Tìm mọi đỉnh của dãy núi", "Find every peak of the range"], ["Đỉnh là chỗ <b>cao hơn hẳn</b> cả hai chỗ sát bên. Chỗ đầu và chỗ cuối <b>không bao giờ</b> được tính. Trả về các <b>vị trí</b>.", "A peak is <b>strictly higher</b> than both places next to it. The first and the last place <b>never</b> count. Return the <b>positions</b>."]);
    push(0, answer.length ? [`Đỉnh ở vị trí ${answer.join(", ")}`, `Peak${es(answer.length)} at position${es(answer.length)} ${answer.join(", ")}`] : ["Không có đỉnh nào", "There is no peak"], answer.length ? [`Độ cao ${answer.map((i) => A[i]).join(", ")}. Trả về <b>${L(answer)}</b>.`, `Height${es(answer.length)} ${answer.map((i) => A[i]).join(", ")}. Return <b>${L(answer)}</b>.`] : ["Trả về danh sách rỗng <b>[]</b>.", "Return the empty list <b>[]</b>."], { f: answer });
    push(1, bad.length ? [`Xét lỏng tay: ra ${L(loose)}, sai`, `Too loose a check gives ${L(loose)}, wrong`] : ["Hai chỗ dễ nhầm", "Two easy mistakes"], bad.length ? [`Viết <b>≥</b> thay cho &gt;, hoặc xét cả hai đầu, là nhận nhầm.${flat !== undefined ? ` Vị trí ${flat} chỉ <b>bằng</b> hàng xóm.` : ""}${edge !== undefined ? ` Vị trí ${edge} nằm ở <b>đầu mút</b>.` : ""}`, `Writing <b>≥</b> instead of &gt;, or checking the ends, accepts too much.${flat !== undefined ? ` Position ${flat} only <b>equals</b> a neighbour.` : ""}${edge !== undefined ? ` Position ${edge} is an <b>end</b>.` : ""}`] : ["Bằng hàng xóm thì <b>chưa phải</b> đỉnh, và hai đầu mút không được tính.", "Being equal to a neighbour is <b>not enough</b>, and the two ends do not count."], { bad });
    push(1, ["Chỉ cần nhìn hai hàng xóm", "Only two neighbours matter"], [`Không gì ở xa ảnh hưởng tới một chỗ. Xét lần lượt vị trí 1 đến ${n - 2}, <b>bỏ qua hai đầu</b>.`, `Nothing farther away affects a place. Check positions 1 to ${n - 2} in turn and <b>skip both ends</b>.`], { ends: 1 });
    S.forEach(({ i, ok, f }) => { const v = A[i], a = A[i - 1], b = A[i + 1], side = v <= a ? 0 : 1, w = side ? b : a, s = side ? ["phải", "right"] : ["trái", "left"]; push(2, ok ? [`${v} > ${a} và ${v} > ${b}: đỉnh`, `${v} > ${a} and ${v} > ${b}: a peak`] : v === w ? [`${v} = ${w} bên ${s[0]}: không phải đỉnh`, `${v} = ${w} on the ${s[1]}: not a peak`] : [`${v} < ${w} bên ${s[0]}: không phải đỉnh`, `${v} < ${w} on the ${s[1]}: not a peak`], ok ? [`Cao hơn cả hai bên. Ghi lại vị trí <b>${i}</b>.`, `Higher than both sides. Keep position <b>${i}</b>.`] : v === w ? ["Phải cao hơn <b>hẳn</b>, bằng nhau là loại.", "It must be <b>strictly</b> higher, so a tie is out."] : [`Vị trí ${i} thua một bên là đủ để loại.`, `Losing to one side is enough to rule out position ${i}.`], { i, ok, f, ends: 1, lines: ok ? [1, 2, 3, 4] : [1, 2, 3] }); });
    end(answer.length ? [`Các vị trí đỉnh: <b>${L(answer)}</b>.`, `The peak position${es(answer.length)}: <b>${L(answer)}</b>.`] : ["Không có đỉnh nào: <b>[]</b>.", "There is no peak: <b>[]</b>."], ["Mỗi vị trí hai phép so: <b>O(n)</b>. Phải tìm hết các đỉnh nên không thể nhanh hơn.", "Two comparisons per position: <b>O(n)</b>. Every peak is wanted, so nothing can be faster."], ["Cần <b>mọi</b> đỉnh thì duyệt hết. Chỉ cần <b>một</b> đỉnh bất kỳ thì tìm nhị phân được, O(log n), như bài 162.", "To get <b>every</b> peak, scan it all. If <b>any one</b> peak will do, binary search finds it in O(log n), as in problem 162."], { f: answer, lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; const f = st.f || [], i = st.i ?? -9;
    bars("a", A, 130, (v, k) => (st.bad && st.bad.includes(k) ? "red#" : k === i ? (st.ok ? "g2#!" : "g1#") : f.includes(k) ? "g2#" : Math.abs(k - i) === 1 ? "g3" : st.ends && (k === 0 || k === n - 1) ? "line~" : "g0"), { idx: true });
    if (st.part === 2) note("f", f.length ? [`đỉnh đã thấy: ${f.join(", ")}`, `peaks so far: ${f.join(", ")}`] : ["chưa thấy đỉnh nào", "no peak yet"], { size: 14.5, bold: true, c: f.length ? "g2" : "soft" });
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
