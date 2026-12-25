const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3994, Minimum Adjacent Swaps to Partition Array. Only the group of a number matters, so paint each number with one of three labels and add, for each one, how many larger labels already stand to its left. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 1, 5, 2], 3, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2, 4, 5, 6], 3, 4] },
    ex1: { name: ["Ngược hoàn toàn", "Fully reversed"], input: [[9, 7, 5, 3], 4, 8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = r(1, 8); return [arr(r(1, 8), () => r(1, 12)), a, a + r(1, 4)];
  },
  code: [
    ["đã_gặp = [0, 0, 0];   đổi = 0", "seen = [0, 0, 0];   swaps = 0"],
    ["với mỗi số v:", "for each number v:"],
    ["    nhãn = 0 nếu v < a;   1 nếu v ≤ b;   ngược lại 2", "    label = 0 if v < a;   1 if v ≤ b;   otherwise 2"],
    ["    đổi += số đã gặp có nhãn lớn hơn", "    swaps += how many seen have a larger label"],
    ["    đã_gặp[nhãn] += 1", "    seen[label] += 1"],
    ["return đổi mod (10⁹ + 7)", "return swaps mod (10⁹ + 7)"],
  ],

  record([A, a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const lab = A.map((v) => (v < a ? 0 : v <= b ? 1 : 2)), seen = [0, 0, 0]; let c = 0; const log = lab.map((q, i) => { const over = lab.map((x, j) => j).filter((j) => j < i && lab[j] > q); c += over.length; seen[q]++; return { i, q, over, c, seen: [...seen] }; }), answer = c;
    const fin = [0, 1, 2].flatMap((q) => A.map((v, i) => i).filter((i) => lab[i] === q)), full = A.reduce((s, v, i) => s + A.slice(0, i).filter((u) => u > v).length, 0), G = [["nhỏ", "small"], ["giữa", "middle"], ["lớn", "large"]];
    push(0, ["Chia mảng thành ba khúc", "Split the array into three blocks"], [`Trước hết là số nhỏ hơn ${num(a)}, rồi số từ ${num(a)} đến ${num(b)}, cuối cùng là số lớn hơn ${num(b)}. <b>Trong mỗi khúc, thứ tự tùy ý</b>.`, `First numbers below ${numE(a)}, then ${numE(a)} to ${numE(b)}, then above ${numE(b)}. <b>Inside a block any order is fine</b>.`], { col: true });
    push(0, ["Chỉ đổi chỗ hai số cạnh nhau", "Only swap neighbours"], [`Ít nhất cần <b>${num(answer)}</b> lần đổi, được [${fin.slice(0, 10).map((i) => A[i]).join(", ")}].`, `The fewest is <b>${numE(answer)}</b> swap${es(answer)}, giving [${fin.slice(0, 10).map((i) => A[i]).join(", ")}].`], { col: true, fin: true });
    push(1, ["Cứ sắp xếp cả mảng?", "Just sort the whole array?"], full > answer ? [`Sắp hết thì tốn <b>${num(full)}</b> lần đổi, thừa ${num(full - answer)}: hai số cùng khúc không cần đổi cho nhau.`, `A full sort costs <b>${numE(full)}</b> swaps, ${numE(full - answer)} too many: two numbers of one block need not trade places.`] : ["Ở đây tình cờ bằng nhau, nhưng thường thì thừa: hai số <b>cùng khúc</b> không cần đổi cho nhau.", "It happens to match here, but usually wastes swaps: numbers of <b>the same block</b> need not trade places."], { col: true });
    push(1, ["Làm thật từng lần đổi?", "Perform each swap?"], ["100.000 số có thể cần tới <b>hàng tỉ</b> lần đổi. Ta chỉ cần đếm, không cần làm.", "100,000 numbers may need <b>billions</b> of swaps. We only have to count them."], { col: true });
    push(2, ["Thay mỗi số bằng nhãn", "Replace numbers by labels"], ["Giá trị thật không còn quan trọng, chỉ còn <b>0, 1, 2</b>.", "The real values stop mattering; only <b>0, 1, 2</b> remain."], { col: true, lab: true, lines: [2] });
    push(2, ["Mỗi cặp ngược tốn đúng một lần đổi", "Each reversed pair costs one swap"], ["Một lần đổi cạnh nhau sửa được <b>nhiều nhất một cặp ngược</b>. Vậy số lần đổi ít nhất = số cặp ngược.", "One neighbour swap fixes <b>at most one reversed pair</b>. So the fewest swaps = the number of reversed pairs."], { col: true, lab: true, lines: [0] });
    log.slice(0, 10).forEach((l) => push(2, [`Số ${num(A[l.i])}, nhãn ${l.q}: thêm ${l.over.length}`, `Number ${numE(A[l.i])}, label ${l.q}: add ${l.over.length}`], l.over.length ? [`Bên trái có <b>${l.over.length}</b> số mang nhãn lớn hơn ${l.q}. Số này phải vượt qua hết. Tổng ${num(l.c)}.`, `<b>${l.over.length}</b> number${es(l.over.length)} on the left ha${l.over.length === 1 ? "s" : "ve"} a label above ${l.q}. It must pass them all. Total ${numE(l.c)}.`] : [`Bên trái không có nhãn nào lớn hơn ${l.q}. Tổng vẫn ${num(l.c)}.`, `No label above ${l.q} on the left. The total stays ${numE(l.c)}.`], { col: true, lab: true, i: l.i, over: l.over, seen: l.seen, c: l.c, lines: [1, 2, 3, 4] }));
    end([`Cần ít nhất <b>${num(answer)}</b> lần đổi.`, `The fewest is <b>${numE(answer)}</b> swap${es(answer)}.`], ["Chỉ ba ô đếm, đi qua mảng <b>một lần</b>.", "Just three counters and <b>one pass</b> over the array."], ["Số lần đổi chỗ cạnh nhau ít nhất = <b>số cặp ngược thứ tự</b>.", "The fewest neighbour swaps = <b>the number of pairs in the wrong order</b>."], { col: true, fin: true, lines: [5] });
    return { answer, steps, A, a, b, lab, fin, G };
  },

  draw(st, g, { A, a, b, lab, fin, G, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const C = ["g0", "g1", "g3"], fut = (i) => st.i !== undefined && i > st.i;
    chips("k", [[`nhỏ: < ${a}`, `small: < ${a}`], [`giữa: ${a} đến ${b}`, `middle: ${a} to ${b}`], [`lớn: > ${b}`, `large: > ${b}`]], (v, i) => C[i], { size: 13.5 });
    const c = cells("a", A, (v, i) => C[lab[i]] + (i === st.i ? "!" : fut(i) ? "-" : ""), { idx: false, max: 54 });
    if (st.lab) { note("ln", ["nhãn", "labels"], { size: 13 }); cells("l", lab, (v, i) => (i === st.i ? C[v] + "!" : st.over && st.over.includes(i) ? "red!" : fut(i) ? "-" : C[v]), { idx: false, max: 54, h: 34 }); }
    if (st.fin) { note("fn", ["sau khi đổi", "after the swaps"], { size: 13 }); cells("f", fin.map((i) => A[i]), (v, i) => C[lab[fin[i]]], { idx: false, max: 54 }); }
    if (st.seen) { note("sn", ["đã gặp", "seen so far"], { size: 13 }); chips("s", st.seen.map((v, i) => [`nhãn ${i}: ${v}`, `label ${i}: ${v}`]), (v, i) => (i > lab[st.i] && st.seen[i] ? "red" : C[i]), { size: 14 }); chips("c", [[`+${st.over.length}, tổng ${st.c}`, `+${st.over.length}, total ${st.c}`]], () => (st.over.length ? "g2" : "")); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
