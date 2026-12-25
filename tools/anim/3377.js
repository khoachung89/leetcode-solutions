const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3377, Digit Operations to Make Two Integers Equal. Put the tens digit on rows and the units digit on columns: each move is one step on that board, primes are walls, and entering a square costs its number. Always settle the cheapest square first. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of two-digit numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [52, 54] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10, 12] },
    ex1: { name: ["Đích là số nguyên tố", "The target is prime"], input: [48, 47] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const ok = (v) => { for (let i = 2; i * i <= v; i++) if (v % i === 0) return true; return false; }; let a, b; do a = r(10, 89); while (!ok(a)); do b = Math.max(10, Math.min(99, a + 10 * r(-2, 2) + r(-3, 3))); while (!ok(b)); return [a, b];
  },
  code: [
    ["n hoặc m là số nguyên tố:   trả về −1", "n or m is prime:   return −1"],
    ["giá[n] = n,     mọi số khác: ∞", "cost[n] = n,     every other number: ∞"],
    ["lặp lại:   lấy số x có giá rẻ nhất chưa chốt", "repeat:   take the cheapest number x not settled yet"],
    ["    x = m:   trả về giá[x]", "    x = m:   return cost[x]"],
    ["    mỗi số y khác x đúng một chữ số, một đơn vị, không nguyên tố:", "    each y one unit away in one digit, and not prime:"],
    ["        giá[y] = min(giá[y],   giá[x] + y)", "        cost[y] = min(cost[y],   cost[x] + y)"],
    ["không còn số nào:   trả về −1", "nothing left:   return −1"],
  ],

  record([n, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const lim = 10 ** String(n).length, cp = new Uint8Array(lim); cp[0] = cp[1] = 1; for (let i = 2; i * i < lim; i++) if (!cp[i]) for (let j = i * i; j < lim; j += i) cp[j] = 1; const sm = lim <= 100, bad = !cp[n] || !cp[m], dist = new Map([[n, n]]), pv = new Map(), set = new Set(), O = [], FR = []; let answer = -1; const hp = [[n, n]], up = (e) => { hp.push(e); let i = hp.length - 1; while (i) { const p = (i - 1) >> 1; if (hp[p][0] <= hp[i][0]) break; [hp[p], hp[i]] = [hp[i], hp[p]]; i = p; } }, pop = () => { const t = hp[0], e = hp.pop(); if (hp.length) { hp[0] = e; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= hp.length) break; if (c + 1 < hp.length && hp[c + 1][0] < hp[c][0]) c++; if (hp[c][0] >= hp[i][0]) break; [hp[c], hp[i]] = [hp[i], hp[c]]; i = c; } } return t; };
    if (!bad) while (hp.length) { const [d, x] = pop(); if (set.has(x)) continue; set.add(x); if (x === m) answer = d; else for (let p = 1; p < lim; p *= 10) { const g = Math.floor(x / p) % 10; for (const y of [g < 9 ? x + p : -1, g > 0 ? x - p : -1]) if (y >= 0 && cp[y] && d + y < (dist.get(y) ?? Infinity)) { dist.set(y, d + y); pv.set(y, x); up([d + y, y]); } } if (sm) { O.push([x, d]); FR.push([...dist.keys()].filter((v) => !set.has(v))); } if (x === m) break; }
    let W1 = null; if (sm && answer >= 0) { W1 = [m]; while (pv.has(W1[0])) W1.unshift(pv.get(W1[0])); } const pr = sm ? Array.from({ length: lim }, (_, v) => !cp[v]) : [];
    push(0, [`Đổi ${num(n)} thành ${num(m)}`, `Turn ${numE(n)} into ${numE(m)}`], ["Mỗi bước tăng hoặc giảm <b>một chữ số đi 1</b>. Không được đi qua <b>số nguyên tố</b>.", "Each move raises or lowers <b>one digit by 1</b>. Never touch <b>a prime</b>."], {});
    push(0, answer < 0 ? ["Không tới được", "It cannot be reached"] : [`Rẻ nhất là ${num(answer)}`, `The cheapest is ${numE(answer)}`], answer < 0 ? ["Khi đó trả về −1.", "Then we return −1."] : W1 && W1.length <= 9 ? [W1.join(" + ") + `. Giá là <b>tổng mọi số đã đi qua</b>.`, W1.join(" + ") + `. The cost is <b>the sum of all numbers visited</b>.`] : ["Giá là <b>tổng mọi số đã đi qua</b>.", "The cost is <b>the sum of all numbers visited</b>."], { P: W1 });
    push(1, ["Tìm đường ít bước nhất?", "Look for the fewest moves?"], ["Ít bước chưa chắc rẻ: đi vòng qua <b>các số nhỏ</b> có thể tốn ít hơn.", "Fewest is not cheapest: a detour through <b>small numbers</b> may cost less."], {});
    push(2, ["Bàn cờ: hàng là chục, cột là đơn vị", "A board: rows are tens, columns units"], ["Mỗi bước là sang <b>ô kề cạnh</b>. Bước vào ô y tốn y. Số nguyên tố là <b>tường</b>.", "Each move goes to <b>a neighboring cell</b>. Entering y costs y. Primes are <b>walls</b>."], { lines: [0, 1] });
    if (bad) push(2, [`${num(cp[n] ? m : n)} là số nguyên tố`, `${numE(cp[n] ? m : n)} is a prime`], ["Vướng ngay từ đầu hoặc cuối, nên không thể.", "Stuck at one end already, so it is impossible."], { bad: cp[n] ? m : n, lines: [0] });
    const st1 = Math.ceil(O.length / 14); for (let i = 0; i < O.length; ) { const to = O.length - 1 - i < 2 ? i + 1 : Math.min(O.length - 1, i + st1), k = Math.max(to, i + 1), [x, d] = O[k - 1], c = k - i; push(2, c === 1 ? [`Chốt ${num(x)} với giá ${num(d)}`, `Settle ${numE(x)} at cost ${numE(d)}`] : [`Chốt thêm ${num(c)} số, tới ${num(x)}`, `Settle ${numE(c)} more, up to ${numE(x)}`], x === m ? ["Tới đích. Mọi số chưa chốt đều <b>đắt hơn hoặc bằng</b>, nên dừng.", "The target. Everything unsettled <b>costs at least as much</b>, so stop."] : [`Luôn lấy số <b>rẻ nhất</b> đang chờ. ${num(x)} có giá ${num(d)}; mở ra các ô kề.`, `Always take <b>the cheapest</b> one waiting. ${numE(x)} costs ${numE(d)}; open its neighbors.`], { k, x, d, fr: FR[k - 1], lines: x === m ? [2, 3] : [2, 4, 5] }); i = k; }
    if (sm && !bad && answer < 0) push(2, ["Không còn số nào để đi", "Nothing left to visit"], ["Các số nguyên tố đã vây kín.", "The primes wall everything off."], { k: O.length, fr: [], lines: [6] }); if (!sm && !bad) push(2, ["Chốt dần từ số rẻ nhất", "Settle from the cheapest"], ["Đây là thuật toán Dijkstra.", "This is Dijkstra's algorithm."], { lines: [2, 3, 4, 5] });
    end(answer < 0 ? ["Không có đường: <b>−1</b>.", "No route: <b>−1</b>."] : [`Giá nhỏ nhất: <b>${num(answer)}</b>.`, `The least cost: <b>${numE(answer)}</b>.`], ["Nhiều nhất 10⁴ số: <b>O(V log V)</b>.", "At most 10⁴ numbers: <b>O(V log V)</b>."], ["Giá nằm ở ô chứ không ở bước đi? <b>Tính giá khi bước vào ô</b>, rồi dùng Dijkstra.", "Costs sit on cells, not moves? <b>Charge on entering</b>, then run Dijkstra."], { P: W1, ...(bad ? { bad: cp[n] ? m : n } : {}), lines: [answer < 0 ? (bad ? 0 : 6) : 3] });
    return { answer, steps, n, m, lim, pr, O: O.map((o) => o[0]), sm };
  },

  draw(st, g, { n, m, lim, pr, O, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bàn 100 ô chỉ vẽ được số có tối đa 2 chữ số)", "(only numbers of up to 2 digits can be drawn)"]); else { const R = lim / 10, rows = Array.from({ length: R }, (_, i) => Array.from({ length: 10 }, (_, j) => i * 10 + j)), dn = new Set(O.slice(0, st.k || 0)), fr = new Set(st.fr || []), P = new Set(st.P || []); const T = table("t", rows, (v) => (v === st.bad ? "red#" : P.has(v) ? "g2!" : pr[v] ? "red-" : v === st.x ? "g1#" : v === n || v === m ? "g3!" : dn.has(v) ? "g0" : fr.has(v) ? "g1" : ""), { top: rows[0], side: R > 1 ? rows.map((_, i) => i) : [""], sw: 22, max: 36, h: 25, size: 13 });
    if (st.P) for (let i = 1; i < st.P.length; i++) { const a = st.P[i - 1], b = st.P[i]; g.line("e" + i, T.X(a % 10), T.Y(Math.floor(a / 10)), T.X(b % 10), T.Y(Math.floor(b / 10)), { c: "g2", w: 7 }); }
    note("n", ["đỏ mờ: nguyên tố; tím: xuất phát và đích", "faded red: primes; purple: start and target"], { size: 13 }); if (st.k != null) note("n2", ["xanh: đã chốt; cam: đang chờ", "blue: settled; orange: waiting"], { size: 13 }); if (st.d != null) chips("z", [[`giá của ${st.x}: ${st.d}`, `cost of ${st.x}: ${st.d}`]], () => "g1!"); }
    if (st.done) ans(answer < 0 ? "−1" : [`${answer}`, `${answer}`]);
    g.text("floor", 0, y, "");
  },
};
