const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3937, Minimum Operations to Make Array Modulo Alternating I. Only remainders matter, and they sit on a circle; two small cost rows, one for even places and one for odd, are filled once and then every pair of different targets is tried. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 12, 17, 1], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 2, 8], 3] },
    ex1: { name: ["Hai nhóm tranh nhau", "Both want the same"], input: [[7, 7], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 30)), r(2, 7)];
  },
  code: [
    ["phí[chẵn/lẻ][r] = 0", "cost[even/odd][r] = 0"],
    ["với mỗi chỉ số i,  mỗi số dư r = 0 … k − 1:", "for each index i,  each remainder r = 0 … k − 1:"],
    ["    d = |nums[i] mod k − r|", "    d = |nums[i] mod k − r|"],
    ["    phí[i chẵn/lẻ][r] += min(d, k − d)        (đi vòng)", "    cost[parity of i][r] += min(d, k − d)        (around the circle)"],
    ["return min theo x ≠ y của  phí[chẵn][x] + phí[lẻ][y]", "return min over x ≠ y of  cost[even][x] + cost[odd][y]"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, R = A.map((v) => v % k), C = [Array(k).fill(0), Array(k).fill(0)], dst = (a, r) => { const d = Math.abs(a - r); return Math.min(d, k - d); }; R.forEach((v, i) => { for (let r = 0; r < k; r++) C[i % 2][r] += dst(v, r); }); let answer = Infinity, bx = 0, by = 0; for (let x = 0; x < k; x++) for (let z = 0; z < k; z++) if (x !== z && C[0][x] + C[1][z] < answer) { answer = C[0][x] + C[1][z]; bx = x; by = z; }
    const mn = C.map((q) => Math.min(...q)), ix = C.map((q, i) => q.indexOf(mn[i])), odd = n > 1, free = mn[0] + mn[1], clash = free < answer, E = (p) => R.filter((_, i) => i % 2 === p), far = R.findIndex((v) => Math.abs(v - (k - 1)) > k / 2);
    push(0, ["Chỉ số chẵn và lẻ, hai số dư khác nhau", "Even and odd places, two remainders"], [`Sau khi sửa, mọi số ở vị trí chẵn phải <b>cùng dư x</b>, mọi số ở vị trí lẻ <b>cùng dư y</b> khi chia cho ${k}, và x ≠ y.`, `Afterwards every number at an even place must have <b>the same remainder x</b>, every odd place <b>the same y</b>, modulo ${k}, with x ≠ y.`], { rem: false });
    push(0, ["Mỗi bước cộng hoặc trừ 1", "Each step adds or subtracts 1"], [`Ít nhất cần <b>${num(answer)}</b> bước, chẳng hạn x = ${bx}, y = ${by}.`, `The fewest is <b>${numE(answer)}</b> step${es(answer)}, for example with x = ${bx}, y = ${by}.`], { rem: true });
    push(1, ["Mỗi nhóm tự chọn cái rẻ nhất?", "Each group takes its cheapest?"], clash ? [`Cả hai nhóm đều thích dư <b>${ix[0]}</b>, tổng ${free}. Nhưng x phải khác y, nên không được.`, `Both groups like remainder <b>${ix[0]}</b>, total ${free}. But x must differ from y, so it is not allowed.`] : ["Ở đây may mà hai nhóm chọn khác nhau. Nếu <b>cùng thích một số dư</b> thì phải nhường.", "Luckily the groups choose differently here. When both <b>like the same remainder</b>, one must give way."], { rem: true, C: 2, cl: clash ? ix[0] : undefined });
    push(1, ["Dư 0 và dư k − 1 cách xa nhau?", "Are 0 and k − 1 far apart?"], [`Không: từ dư ${k - 1} cộng 1 là về dư <b>0</b>. Số dư nằm trên <b>vòng tròn</b>.`, `No: adding 1 to remainder ${k - 1} gives <b>0</b>. Remainders sit on <b>a circle</b>.`], { rem: true });
    push(2, ["Chỉ giữ số dư", "Keep only the remainders"], [`Chia cho ${k}: ${R.slice(0, 9).join(", ")}. Số lớn cỡ nào cũng <b>không quan trọng</b>.`, `Modulo ${k}: ${R.slice(0, 9).join(", ")}. How large the numbers are <b>does not matter</b>.`], { rem: true, C: 0, lines: [0] });
    for (const p of odd ? [0, 1] : [0]) { const L = E(p), s = ix[p]; push(2, p ? ["Phí của nhóm lẻ", "Cost of the odd group"] : ["Phí của nhóm chẵn", "Cost of the even group"], [`Đưa các số dư ${L.slice(0, 5).join(", ")} về cùng r, đi đường ngắn trên vòng tròn. Rẻ nhất: r = <b>${s}</b>, phí ${mn[p]}.`, `Bring remainders ${L.slice(0, 5).join(", ")} to one r, the short way round. Cheapest: r = <b>${s}</b>, cost ${mn[p]}.`], { rem: true, C: p + 1, p, lines: [1, 2, 3] }); }
    if (!odd) push(2, ["Nhóm lẻ rỗng", "The odd group is empty"], ["Không có vị trí lẻ nào, nên phí <b>toàn 0</b>.", "There are no odd places, so every cost is <b>0</b>."], { rem: true, C: 2, p: 1, lines: [0] });
    push(2, ["Thử mọi cặp x khác y", "Try every pair x ≠ y"], [`Rẻ nhất là x = ${bx} (phí ${C[0][bx]}) và y = ${by} (phí ${C[1][by]}): <b>${answer}</b>.${clash ? ` Không được dùng chung ${ix[0]}.` : ""}`, `The cheapest is x = ${bx} (cost ${C[0][bx]}) and y = ${by} (cost ${C[1][by]}): <b>${answer}</b>.${clash ? ` Sharing ${ix[0]} is not allowed.` : ""}`], { rem: true, C: 2, best: true, lines: [4] });
    end([`Ít nhất <b>${num(answer)}</b> bước.`, `The fewest is <b>${numE(answer)}</b> step${es(answer)}.`], ["100 số × 100 số dư, rồi 10.000 cặp: <b>rất nhỏ</b>.", "100 numbers × 100 remainders, then 10,000 pairs: <b>tiny</b>."], ["Hai nhóm chỉ vướng nhau <b>một điều kiện</b>: tính riêng từng nhóm, rồi ghép.", "When two groups share only <b>one condition</b>, work each out alone, then combine."], { rem: true, C: 2, best: true, lines: [4] });
    return { answer, steps, A, k, R, C, bx, by, mn };
  },

  draw(st, g, { A, k, R, C, bx, by, mn, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const rows = [A], side = [["số", "nums"]]; if (st.rem) { rows.push(R); side.push(["dư", "rem"]); }
    table("a", rows, (v, i, j) => (j % 2 ? "g1" : "g0") + (st.p !== undefined && j % 2 === st.p && i ? "!" : ""), { top: A.map((_, i) => i), side, sw: 34, max: 52, h: 36 }); note("n", ["xanh: vị trí chẵn; cam: vị trí lẻ", "blue: even places; orange: odd places"], { size: 13 });
    if (st.C !== undefined) { note("cn", [`phí để cả nhóm có số dư r, chia cho ${k}`, `cost to give the group remainder r mod ${k}`], { size: 13 }); table("c", C.map((q, p) => q.map((v) => (p < st.C ? v : ""))), (v, i, j) => (v === "" ? "-" : st.best ? ((i ? by : bx) === j ? "g2!" : "") : st.cl === j ? "red!" : st.p === i && v === mn[i] ? "g2!" : i ? "g1" : "g0"), { top: C[0].map((_, i) => i), side: [["chẵn", "even"], ["lẻ", "odd"]], sw: 38, max: 48, h: 36 }); }
    if (st.best) chips("s", [`${C[0][bx]} + ${C[1][by]} = ${answer}`], () => "g3"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
