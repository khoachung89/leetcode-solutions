const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2934, Minimum Operations to Maximize Last Elements in Arrays. The last pair sets the limits for every other column. Keep it or swap it, that is only two cases; with the limits known each column decides alone whether to stay, swap or fail. Viewers play, pause, step or scrub, switch language, change speed and try random two short arrays of equal length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 7, 2, 4, 8], [6, 5, 8, 7, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 7], [4, 5, 3]] },
    ex1: { name: ["Không thể", "It is impossible"], input: [[1, 5, 4], [2, 5, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 6); return [[...arr(n - 1, () => r(1, 7)), r(5, 9)], [...arr(n - 1, () => r(1, 7)), r(4, 9)]];
  },
  code: [
    ["đếm(a, b):          (a, b là hai số cuối mong muốn)", "count(a, b):          (a, b are the wanted last numbers)"],
    ["    với mỗi cột i trừ cột cuối:", "    for each column i but the last:"],
    ["        x ≤ a và y ≤ b:   để yên", "        x ≤ a and y ≤ b:   leave it"],
    ["        y ≤ a và x ≤ b:   đổi, +1", "        y ≤ a and x ≤ b:   swap, +1"],
    ["        cả hai đều hỏng:   trả về không thể", "        neither:   return impossible"],
    ["trả về min(đếm(cuối1, cuối2),   đếm(cuối2, cuối1) + 1),     hoặc −1", "return min(count(last1, last2),   count(last2, last1) + 1),     or −1"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 8 && [...A, ...B].every((v) => v < 10000), f = (a, b) => { let c = 0; const V = []; for (let i = 0; i < n - 1; i++) { const x = A[i], z = B[i]; if (x <= a && z <= b) V.push(0); else if (z <= a && x <= b) { V.push(1); c++; } else { V.push(2); return [-1, V]; } } return [c, V]; }, a = A[n - 1], b = B[n - 1], [c1, V1] = f(a, b), [c2, V2] = f(b, a), answer = c1 < 0 ? -1 : Math.min(c1, c2 + 1), sw = answer >= 0 && c2 + 1 < c1; const W1 = answer < 0 ? null : [...(sw ? V2 : V1), sw ? 1 : 0], R = W1 ? [A.map((v, i) => (W1[i] ? B[i] : v)), B.map((v, i) => (W1[i] ? A[i] : v))] : null;
    const o = (x) => (sm ? x : {});
    push(0, ["Số cuối phải là số lớn nhất", "The last must be the largest"], ["Mỗi thao tác <b>đổi chỗ hai số trong một cột</b>. Làm cho số cuối của mỗi dãy lớn nhất dãy đó.", "Each operation <b>swaps the two numbers of one column</b>. Make each array's last number its largest."], {});
    push(0, answer < 0 ? ["Không thể", "It is impossible"] : [`Ít nhất ${num(answer)} lần đổi`, `At least ${numE(answer)} swap${es(answer)}`], answer < 0 ? ["Đáp án là <b>−1</b>.", "The answer is <b>−1</b>."] : ["Hai hàng dưới là kết quả, cột đã đổi tô xanh lá.", "The lower rows show the result; swapped columns are green."], o({ R, W1 }));
    push(1, ["Thử đổi hay không ở mỗi cột?", "Swap or not in every column?"], [`Có <b>2 mũ ${num(n)}</b> cách.`, `There are <b>2 to the ${numE(n)}</b> ways.`], {});
    push(2, ["Cột cuối quyết định giới hạn", "The last column sets the limits"], ["Biết hai số cuối rồi thì mỗi cột khác <b>tự quyết</b>. Cột cuối chỉ có hai kiểu: giữ hoặc đổi.", "Once the last pair is known every other column <b>decides alone</b>. The last has two options: keep or swap."], o({ lc: true, lines: [0] }));
    [[a, b, V1, c1, 0], [b, a, V2, c2, 1]].forEach(([p, q, V, c, z]) => { const nm = [z ? "Đổi cột cuối" : "Giữ cột cuối", z ? "Swap the last" : "Keep the last"]; if (sm) for (let i = 0; i < V.length; i++) { if (z && i < V.length - 1) continue; const x = A[i], t = B[i], v = V[i]; push(2, z ? [`${nm[0]}: giới hạn ${p} và ${q}`, `${nm[1]}: limits ${p} and ${q}`] : [`${nm[0]}: cột ${i}`, `${nm[1]}: column ${i}`], z ? (c < 0 ? ["Có cột hỏng: cũng không được.", "Some column fails here too."] : [`Đổi ${c} cột nữa, cộng 1 cho cột cuối: <b>${c + 1}</b>.`, `${c} more swap${es(c)}, plus 1 for the last: <b>${c + 1}</b>.`]) : v === 0 ? [`${x} ≤ ${p} và ${t} ≤ ${q}: <b>để yên</b>.`, `${x} ≤ ${p} and ${t} ≤ ${q}: <b>leave it</b>.`] : v === 1 ? [`${x > p ? `${x} > ${p}` : `${t} > ${q}`}, nhưng đổi thì vừa: <b>+1</b>.`, `${x > p ? `${x} > ${p}` : `${t} > ${q}`}, but it fits after a swap: <b>+1</b>.`] : ["Để yên hay đổi đều <b>vượt giới hạn</b>: không thể.", "Kept or swapped it <b>breaks a limit</b>: impossible."], { lm: [p, q], V: V.slice(0, i + 1), i: z ? null : i, z, lines: z ? [1, 2, 3, 5] : v === 2 ? [1, 4] : [1, 2 + v] }); } else push(2, nm, c < 0 ? ["Có cột hỏng: không thể.", "Some column fails: impossible."] : [`Cần đổi <b>${num(c + z)}</b> cột.`, `That needs <b>${numE(c + z)}</b> swap${es(c + z)}.`], { lines: [1, 2, 3, 4] }); });
    end(answer < 0 ? ["Không cách nào được: <b>−1</b>.", "No way works: <b>−1</b>."] : [`Ít nhất <b>${num(answer)}</b> lần đổi.`, `At least <b>${numE(answer)}</b> swap${es(answer)}.`], ["Hai lượt đi qua dãy: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], ["<b>Liệt kê</b> phần quyết định, phần còn lại tự tham lam.", "<b>Enumerate</b> the deciding part, be greedy with the rest."], o({ R, W1, lines: [5] }));
    return { answer, steps, A, B, sm, n, out: num(answer), outE: numE(answer), one: answer === 1, bad: answer < 0 };
  },

  draw(st, g, { A, B, sm, n, out, outE, one, bad }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(arrays too long to draw)"]); else { const o = { max: 46, h: 32, size: 17, side: [["dãy 1", "first"], ["dãy 2", "second"]], sw: 50 }, V = st.V; table("t", [A, B], (_, i, j) => (st.lc && j === n - 1 ? "g1!" : st.lm ? (j === n - 1 ? "g1!" : V[j] == null ? "" : ["g2", "g3", "red"][V[j]] + (st.i === j ? "!" : "")) : ""), o); if (st.lm) { table("v", [Array.from({ length: n }, (_, j) => (j === n - 1 ? (st.z ? "+1" : "") : V[j] == null ? "" : ["✓", "+1", "✗"][V[j]]))], (v, _, j) => (v === "" ? "-" : v === "✓" ? "g2" : v === "+1" ? "g3!" : "red#"), { max: 46, h: 28, size: 14, side: [["đổi", "swap"]], sw: 50 }); chips("z", [[`dãy 1 ≤ ${st.lm[0]}`, `first ≤ ${st.lm[0]}`], [`dãy 2 ≤ ${st.lm[1]}`, `second ≤ ${st.lm[1]}`]], () => "g1", { size: 14 }); } if (st.R) { note("rn", ["sau khi đổi:", "after swapping:"], { size: 13 }); table("r", st.R, (_, i, j) => (st.W1[j] ? "g2!" : j === n - 1 ? "g1" : ""), o); } }
    if (st.done) ans(bad ? "−1" : [`${out} lần đổi`, `${outE} ${one ? "swap" : "swaps"}`]);
    g.text("floor", 0, y, "");
  },
};
