const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4008, Minimum Initial Strength to Defeat All Monsters. Walk backwards from the last monster and keep the least strength needed at each fight; bonuses come from one running sum, and a need of zero carries nothing back. Viewers play, pause, step or scrub, switch language, change speed and try random monsters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 3, 6], [[1, 3, 2], [2, 3, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 10, 15], [[1, 1, 10]]] },
    ex1: { name: ["Thưởng gánh hết", "Bonuses do it all"], input: [[4, 4, 4], [[0, 2, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6); return [arr(n, () => r(1, 12)), arr(r(0, 3), () => { const a = r(0, n - 1); return [a, r(a, n - 1), r(1, 9)]; })];
  },
  code: [
    ["thưởng[] = cộng dồn của mảng hiệu (l: +v, r + 1: −v)", "bonus[] = running sum of differences (l: +v, r + 1: −v)"],
    ["cần = 0", "need = 0"],
    ["với i = n − 1 … 0:", "for i = n − 1 … 0:"],
    ["    a = monsters[i] − thưởng[i]        (để thắng)", "    a = monsters[i] − bonus[i]        (to win)"],
    ["    b = cần > 0 ? cần + monsters[i] : 0   (để dành)", "    b = need > 0 ? need + monsters[i] : 0   (to save)"],
    ["    cần = max(0, a, b)", "    need = max(0, a, b)"],
    ["return cần", "return need"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, df = Array(n + 1).fill(0); B.forEach(([l, u, v]) => { df[l] += v; df[u + 1] -= v; }); const Z = []; let q = 0; for (let i = 0; i < n; i++) Z.push(q += df[i]);
    const N = Array(n + 1).fill(0), log = []; for (let i = n - 1; i >= 0; i--) { const a = A[i] - Z[i], nx = N[i + 1], b = nx > 0 ? nx + A[i] : 0; N[i] = Math.max(0, a, b); log.push({ i, a, b, nx, v: N[i] }); }
    const answer = N[0], all = A.reduce((s, v) => s + v, 0), run = []; let s = answer; A.forEach((v) => { run.push(s); s = Math.max(0, s - v); });
    push(0, ["Đánh quái từ trái sang phải", "Fight the monsters left to right"], ["Thắng khi <b>sức + thưởng ≥ quái</b>. Xong thì sức bị trừ đúng bằng quái, nhưng không xuống dưới 0.", "You win when <b>strength + bonus ≥ monster</b>. Then the strength drops by the monster, but never below 0."], { z: true });
    push(0, ["Ban đầu cần bao nhiêu sức?", "How much strength to start with?"], [`Ít nhất <b>${num(answer)}</b>. Hàng "sức" cho thấy sức còn lại trước mỗi trận.`, `At least <b>${numE(answer)}</b>. The "strength" row shows what is left before each fight.`], { z: true, run: true });
    push(1, ["Cộng hết quái lại?", "Add up all the monsters?"], all > answer ? [`Tổng là ${num(all)}, <b>nhiều hơn mức cần</b> (${num(answer)}). Phần thưởng giúp thắng cả khi sức đã cạn.`, `That gives ${numE(all)}, <b>more than needed</b> (${numE(answer)}). Bonuses win fights even when strength runs dry.`] : [`Ở đây đúng là ${num(all)}, nhưng khi có thưởng thì thường <b>cần ít hơn</b>.`, `Here it really is ${numE(all)}, but bonuses often <b>make it less</b>.`], { z: true });
    push(1, ["Cộng luôn thưởng vào sức?", "Add the bonus to the strength?"], ["Không. Thưởng chỉ dùng <b>để xét thắng</b> trong trận đó, không làm sức tăng thật.", "No. A bonus only <b>decides that one fight</b>; it never adds real strength."], { z: true, hz: true });
    push(2, ["Tính thưởng cho mỗi quái", "Find the bonus at each monster"], [B.length ? `Đoạn [l, r] cộng v: ghi +v ở l, −v ở r + 1 rồi <b>cộng dồn một lượt</b>. Được ${Z.slice(0, 9).map(num).join(", ")}.` : "Không có đoạn tăng lực nào, nên thưởng <b>toàn 0</b>.", B.length ? `A range [l, r] adding v: put +v at l and −v at r + 1, then <b>one running sum</b>. Result: ${Z.slice(0, 9).map(numE).join(", ")}.` : "There are no boosts, so every bonus is <b>0</b>."], { z: true, hz: true, lines: [0] });
    push(2, ["Đi ngược từ quái cuối", "Go backwards from the last monster"], ["Hỏi ở mỗi quái: <b>trước trận này cần ít nhất bao nhiêu sức</b> để thắng hết phần còn lại? Sau quái cuối thì cần 0.", "At each monster ask: <b>what is the least strength before this fight</b> to win all the rest? After the last one it is 0."], { z: true, from: n, lines: [1, 2] });
    log.slice(0, 8).forEach((l) => { const win = Math.max(0, l.a); push(2, [`Quái ${num(A[l.i])}: cần ${num(l.v)}`, `Monster ${numE(A[l.i])}: need ${numE(l.v)}`], l.nx > 0 ? [`Để thắng: ${num(A[l.i])} − ${num(Z[l.i])} = ${num(l.a)}. Để sau đó còn ${num(l.nx)}: ${num(l.nx)} + ${num(A[l.i])} = ${num(l.b)}. Lấy số lớn: <b>${num(l.v)}</b>.`, `To win: ${numE(A[l.i])} − ${numE(Z[l.i])} = ${numE(l.a)}. To keep ${numE(l.nx)} afterwards: ${numE(l.nx)} + ${numE(A[l.i])} = ${numE(l.b)}. Take the larger: <b>${numE(l.v)}</b>.`] : [`Để thắng: ${num(A[l.i])} − ${num(Z[l.i])} = ${num(l.a)}${l.a < 0 ? ", tức 0" : ""}. Sau đó không cần dành sức, nên chỉ cần <b>${num(win)}</b>.`, `To win: ${numE(A[l.i])} − ${numE(Z[l.i])} = ${numE(l.a)}${l.a < 0 ? ", that is 0" : ""}. Nothing must be saved afterwards, so <b>${numE(win)}</b> is enough.`], { z: true, from: l.i, i: l.i, ab: [Math.max(0, l.a), l.b], nx: l.nx, lines: l.nx > 0 ? [3, 4, 5] : [3, 5] }); });
    end([`Cần ít nhất <b>${num(answer)}</b> sức ban đầu.`, `The least starting strength is <b>${numE(answer)}</b>.`], ["Một lượt tính thưởng, một lượt đi ngược: <b>O(n)</b>.", "One pass for bonuses and one pass backwards: <b>O(n)</b>."], ["Hỏi \"ban đầu cần ít nhất bao nhiêu\" thì hãy <b>đi ngược từ cuối về</b>.", "When asked for the least you must start with, <b>work backwards from the end</b>."], { z: true, from: 0, run: true, lines: [6] });
    return { answer, steps, A, B, Z, N, run, n };
  },

  draw(st, g, { A, B, Z, N, run, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (B.length) { note("bn", ["các đoạn tăng lực", "boost ranges"], { size: 13 }); chips("b", B.map(([l, u, v]) => [`${l} đến ${u}: +${v}`, `${l} to ${u}: +${v}`]), () => (st.hz ? "g1!" : "g1"), { size: 14 }); }
    const rows = [A, Z], side = [["quái", "monster"], ["thưởng", "bonus"]], kind = ["a", "z"]; if (st.from !== undefined) { rows.push(A.map((_, i) => (i >= st.from ? N[i] : ""))); side.push(["cần", "need"]); kind.push("n"); } if (st.run) { rows.push(run); side.push(["sức", "strength"]); kind.push("s"); }
    table("t", rows, (v, i, j) => { const k = kind[i]; if (k === "a") return j === st.i ? "red!" : "red"; if (k === "z") return st.hz || j === st.i ? "g1!" : v ? "g1" : ""; if (k === "n") return v === "" ? "-" : j === st.i || (st.done && !j) ? "g2!" : st.i !== undefined && j === st.i + 1 && st.nx ? "g0!" : "g2"; return j ? "g0" : "g0!"; }, { top: A.map((_, i) => i), side, sw: 62, max: 56, h: 38 });
    if (st.ab) chips("c", [[`để thắng: ${st.ab[0]}`, `to win: ${st.ab[0]}`], [`để dành: ${st.ab[1]}`, `to save: ${st.ab[1]}`]], (v, i) => (st.ab[i] === Math.max(...st.ab) && st.ab[i] ? "g2!" : ""));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
