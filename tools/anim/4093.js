const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4093, Maximize Sum After At Most K Digit Rearrangements. Rearranging the digits of a number pays best when they go from largest to smallest. Each number has its own independent gain, so the k largest gains are the ones to take. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[214, 90, 37, 158], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[102, 90, 14], 2] },
    ex1: { name: ["Số lớn không lời", "Big but no gain"], input: [[953, 19, 48], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5); return [arr(n, () => r(1, 9) * (r(0, 1) ? 100 : 10) + r(0, 99)), r(1, n)];
  },
  code: [
    ["với mỗi số x:", "for each number x:"],
    ["    tốt = các chữ số của x xếp giảm dần", "    best = digits of x in descending order"],
    ["    lời = tốt − x", "    gain = best − x"],
    ["sắp các mức lời giảm dần", "sort the gains in descending order"],
    ["return tổng(nums) + k mức lời lớn nhất", "return sum(nums) + the k largest gains"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = A.map((x) => +[...String(x)].sort().reverse().join("")), G = B.map((b, i) => b - A[i]), ord = A.map((_, i) => i).sort((a, b) => G[b] - G[a] || a - b), pick = ord.slice(0, k), sum = A.reduce((a, b) => a + b, 0), answer = sum + pick.reduce((a, i) => a + G[i], 0);
    const bigs = A.map((_, i) => i).sort((a, b) => A[b] - A[a]).slice(0, k), v = sum + bigs.reduce((a, i) => a + G[i], 0), e = ord[0];
    push(0, ["Xếp lại chữ số để tổng lớn hơn", "Rearrange digits for a larger sum"], [`Mỗi thao tác chọn một số và <b>xếp lại các chữ số</b> của nó. Được làm nhiều nhất <b>${num(k)}</b> lần.`, `Each operation picks one number and <b>rearranges its digits</b>. At most <b>${numE(k)}</b> operation${es(k)}.`], {});
    push(0, ["Tổng lớn nhất là bao nhiêu?", "What is the largest sum?"], [`Từ ${num(sum)} lên được <b>${num(answer)}</b>.`, `From ${numE(sum)} we can reach <b>${numE(answer)}</b>.`], { pick, on: true });
    push(1, ["Chọn các số lớn nhất?", "Pick the largest numbers?"], v < answer ? [`Sửa ${bigs.map((i) => num(A[i])).slice(0, 6).join(", ")} chỉ được <b>${num(v)}</b>. Số lớn chưa chắc có chữ số để đổi cho lời.`, `Changing ${bigs.map((i) => numE(A[i])).slice(0, 6).join(", ")} gives only <b>${numE(v)}</b>. A large number may have nothing to gain.`] : ["Ở đây tình cờ đúng. Nhưng số như 953 đã xếp giảm dần rồi, đổi cũng <b>không lời gì</b>.", "It works here by luck. But a number like 953 is already descending and <b>gains nothing</b>."], { pick: bigs, on: true, bad: v < answer });
    push(2, ["Một số nên đổi thành gì?", "What should a number become?"], [`Chữ số lớn nhất ra trước, rồi giảm dần: ${num(A[e])} → <b>${num(B[e])}</b>. Đổi một lần là đã tốt nhất, làm lại chẳng thêm gì.`, `Largest digit first, then descending: ${numE(A[e])} → <b>${numE(B[e])}</b>. Once is enough; a second time adds nothing.`], { upto: -1, lines: [1] });
    if (n < 12) A.forEach((x, i) => push(2, [`${x} → ${B[i]}: lời ${G[i]}`, `${x} → ${B[i]}: gain ${G[i]}`], G[i] ? [`${B[i]} − ${x} = <b>${G[i]}</b>.`, `${B[i]} − ${x} = <b>${G[i]}</b>.`] : ["Các chữ số đã giảm dần sẵn, <b>không lời gì</b>.", "Its digits already descend: <b>no gain</b>."], { upto: i, cur: i, lines: [0, 1, 2] }));
    push(2, [`Lấy ${num(k)} mức lời lớn nhất`, `Take the ${numE(k)} largest gain${es(k)}`], [`Các số không ảnh hưởng nhau, nên cứ lấy lời nhất: ${pick.slice(0, 8).map((i) => num(G[i])).join(", ")}.`, `The numbers do not affect each other, so take the best: ${pick.slice(0, 8).map((i) => numE(G[i])).join(", ")}.`], { upto: n, pick, lines: [3] });
    end([`${num(sum)} + ${num(answer - sum)} = <b>${num(answer)}</b>.`, `${numE(sum)} + ${numE(answer - sum)} = <b>${numE(answer)}</b>.`], ["Sắp xếp các mức lời: <b>O(n log n)</b>. Mỗi số có không quá 10 chữ số.", "Sorting the gains: <b>O(n log n)</b>. Each number has at most 10 digits."], ["Khi các lựa chọn <b>độc lập với nhau</b>, tính mức lời của từng cái rồi lấy k cái lớn nhất.", "When choices are <b>independent</b>, compute each gain and take the k largest."], { pick, on: true, upto: n, lines: [4] });
    return { answer, steps, A, B, G };
  },

  draw(st, g, { A, B, G, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const hit = (i) => st.pick && st.pick.includes(i), show = (i) => (st.on ? hit(i) : st.upto >= i), L = Math.max(...B.map((b) => String(b).length)), d = Math.min(34, (W - 150) / (2 * L)), h = 42, x0 = W / 2 - (2 * L * d + 110) / 2;
    note("cap", st.on ? ["các số được đổi", "the numbers that change"] : ["số ban đầu, sau khi xếp lại, và mức lời", "original, rearranged, and the gain"]);
    A.forEach((a, i) => { const Y = y + 18 + i * h, col = hit(i) ? (st.bad ? "red" : "g2") : i === st.cur ? "g1" : ""; [...String(a)].forEach((c, j) => g.box("a" + i + "_" + j, x0 + (j + L - String(a).length + .5) * d, Y, d - 3, 34, { t: c, size: 17, bold: true, r: 5, ...look(i === st.cur ? "g0" : "") })); if (show(i)) { g.line("r" + i, x0 + L * d + 5, Y, x0 + L * d + 25, Y, { arrow: true, c: col || "soft" }); [...String(B[i])].forEach((c, j) => g.box("b" + i + "_" + j, x0 + L * d + 32 + (j + L - String(B[i]).length + .5) * d, Y, d - 3, 34, { t: c, size: 17, bold: true, r: 5, ...look(col) })); g.text("g" + i, x0 + 2 * L * d + 42, Y, `+${G[i]}`, { size: 16, bold: true, a: "start", c: hit(i) && st.bad ? "red" : hit(i) ? "g2" : "soft" }); } });
    y += A.length * h + 6; if (st.on && !st.done) chips("t", [[`tổng ${A.reduce((s, a, i) => s + (hit(i) ? B[i] : a), 0)}`, `sum ${A.reduce((s, a, i) => s + (hit(i) ? B[i] : a), 0)}`]], () => (st.bad ? "red" : "g2"));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
