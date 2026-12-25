const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3800, Minimum Cost to Make Two Binary Strings Equal. Only two kinds of mismatch exist. One swap repairs two of opposite kinds; two of the same kind need a cross first; two flips are always the fallback, and a leftover is flipped. Viewers play, pause, step or scrub, switch language, change speed and try random bits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["01010010", "10101110", 6, 4, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["01000", "10111", 10, 2, 2] },
    ex1: { name: ["Lật rẻ nhất", "Flipping is cheapest"], input: ["001", "110", 2, 100, 100] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8), f = () => arr(n, () => "01"[r(0, 1)]).join(""); return [f(), f(), r(1, 9), r(1, 9), r(1, 9)];
  },
  code: [
    ["A = số vị trí s là 0, t là 1;     B = số vị trí s là 1, t là 0", "A = places with s = 0, t = 1;     B = places with s = 1, t = 0"],
    ["khác loại = min(A, B),   còn lại = |A − B|", "mixed = min(A, B),   rest = |A − B|"],
    ["tốn  = khác loại × min(2 · lật, đổi chỗ)", "cost  = mixed × min(2 · flip, swap)"],
    ["tốn += (còn lại / 2) × min(2 · lật, tráo + đổi chỗ)", "cost += (rest / 2) × min(2 · flip, cross + swap)"],
    ["tốn += (còn lại mod 2) × lật", "cost += (rest mod 2) × flip"],
    ["return tốn", "return cost"],
  ],

  record([S, T, fl, sw, cr]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, a = [], b = []; for (let i = 0; i < n; i++) if (S[i] !== T[i]) (S[i] === "0" ? a : b).push(i); const mx = Math.min(a.length, b.length), rs = Math.abs(a.length - b.length), h = rs >> 1, o = rs % 2, c1 = Math.min(2 * fl, sw), c2 = Math.min(2 * fl, sw + cr), answer = mx * c1 + h * c2 + o * fl, kd = [...S].slice(0, 20).map((c, i) => (c === T[i] ? "" : c === "0" ? "A" : "B")), log = [];
    if (n < 13) { let s = [...S], t = [...T], cost = 0; for (let k = 0; k < mx; k++) { const i = a[k], j = b[k], was = [s.join(""), t.join("")], f = 2 * fl < sw; if (f) { s[i] = t[i]; s[j] = t[j]; } else [s[i], s[j]] = [s[j], s[i]]; cost += c1; log.push({ i, j, kind: "mix", f, was, s: s.join(""), t: t.join(""), cost, c: c1 }); } const L = (a.length > b.length ? a : b).slice(mx); for (let k = 0; k + 1 < L.length; k += 2) { const i = L[k], j = L[k + 1], was = [s.join(""), t.join("")], f = 2 * fl < sw + cr; if (f) { s[i] = t[i]; s[j] = t[j]; } else { [s[i], t[i]] = [t[i], s[i]]; [s[i], s[j]] = [s[j], s[i]]; } cost += c2; log.push({ i, j, kind: "same", f, was, s: s.join(""), t: t.join(""), cost, c: c2 }); } if (o) { const i = L.at(-1), was = [s.join(""), t.join("")]; s[i] = t[i]; cost += fl; log.push({ i, j: i, kind: "one", f: true, was, s: s.join(""), t: t.join(""), cost, c: fl }); } }
    push(0, ["Ba thao tác, ba giá", "Three operations, three prices"], [`<b>Lật</b> một bit: ${num(fl)}. <b>Đổi chỗ</b> hai vị trí trong một chuỗi: ${num(sw)}. <b>Tráo</b> s và t tại một vị trí: ${num(cr)}.`, `<b>Flip</b> a bit: ${numE(fl)}. <b>Swap</b> two places in one string: ${numE(sw)}. <b>Cross</b> s and t at one place: ${numE(cr)}.`], { s: S, t: T });
    push(0, ["Làm hai chuỗi giống nhau, rẻ nhất", "Make the strings equal, cheaply"], [`Ở đây tốn ít nhất <b>${num(answer)}</b>.`, `Here it costs at least <b>${numE(answer)}</b>.`], { s: S, t: T, kd: true });
    push(1, ["Thử mọi dãy thao tác?", "Search all sequences?"], ["Có tới 4ⁿ cặp chuỗi. <b>Không thể</b> với n = 100.000.", "There are 4ⁿ pairs of strings. <b>Impossible</b> for n = 100,000."], { s: S, t: T });
    push(1, ["Lật từng vị trí sai?", "Flip each wrong place?"], ["Đúng nhưng có thể đắt. Một lần đổi chỗ đôi khi <b>sửa được hai vị trí</b> cùng lúc.", "Correct but maybe costly. One swap can <b>repair two places</b> at once."], { s: S, t: T });
    push(2, ["Chỉ có hai loại sai", "Only two kinds of mismatch"], [`Loại A: s là 0, t là 1, có <b>${a.length}</b>. Loại B: ngược lại, có <b>${b.length}</b>.`, `Kind A: s has 0, t has 1: <b>${a.length}</b>. Kind B is the reverse: <b>${b.length}</b>.`], { s: S, t: T, kd: true, lines: [0, 1] });
    push(2, ["Hai vị trí khác loại", "Two places of different kinds"], [`Đổi chỗ chúng trong s là <b>cả hai cùng đúng</b>: ${num(sw)}. So với lật hai lần: ${num(2 * fl)}. Chọn <b>${num(c1)}</b>.`, `Swapping them in s makes <b>both right</b>: ${numE(sw)}. Two flips: ${numE(2 * fl)}. Choose <b>${numE(c1)}</b>.`], { s: S, t: T, kd: true, lines: [2] });
    push(2, ["Hai vị trí cùng loại", "Two places of the same kind"], [`Tráo một vị trí để <b>đổi loại</b>, rồi đổi chỗ: ${num(cr)} + ${num(sw)}. So với hai lần lật: ${num(2 * fl)}. Chọn <b>${num(c2)}</b>.`, `Cross one place to <b>change its kind</b>, then swap: ${numE(cr)} + ${numE(sw)}. Two flips: ${numE(2 * fl)}. Choose <b>${numE(c2)}</b>.`], { s: S, t: T, kd: true, lines: [3] });
    log.slice(0, 6).forEach((l) => push(2, l.kind === "one" ? [`Vị trí ${l.i} lẻ ra: lật`, `Place ${l.i} is left over: flip`] : [`Sửa vị trí ${l.i} và ${l.j}`, `Repair places ${l.i} and ${l.j}`], [`${l.kind === "one" ? "Không còn ai để ghép" : l.f ? "Lật cả hai" : l.kind === "mix" ? "Khác loại: đổi chỗ trong s" : `Cùng loại: tráo tại ${l.i}, rồi đổi chỗ trong s`}, tốn ${num(l.c)}. Tổng <b>${num(l.cost)}</b>.`, `${l.kind === "one" ? "Nobody left to pair with" : l.f ? "Flip both" : l.kind === "mix" ? "Different kinds: swap in s" : `Same kind: cross at ${l.i}, then swap in s`}, cost ${numE(l.c)}. Total <b>${numE(l.cost)}</b>.`], { s: l.was[0], t: l.was[1], hot: [l.i, l.j], s2: l.s, t2: l.t, cost: l.cost, lines: [l.kind === "one" ? 4 : l.kind === "mix" ? 2 : 3] }));
    const z = log.at(-1);
    end([`Tốn ít nhất <b>${num(answer)}</b>.`, `The least cost is <b>${numE(answer)}</b>.`], ["Đếm hai loại trong <b>một lượt</b>.", "Count the two kinds in <b>one pass</b>."], ["Phân loại các chỗ sai, rồi hỏi mỗi thao tác <b>sửa được mấy chỗ</b>.", "Classify what is wrong, then ask how many each operation <b>can repair</b>."], { s: z ? z.s : S, t: z ? z.t : T, cost: answer, lines: [5] });
    return { answer, steps, kd, fl, sw, cr };
  },

  draw(st, g, { kd, fl, sw, cr, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("p", [[`lật ${fl}`, `flip ${fl}`], [`đổi chỗ ${sw}`, `swap ${sw}`], [`tráo ${cr}`, `cross ${cr}`]], () => "g3", { size: 13.5 }); const L = [[...st.s], [...st.t]], n = L[0].length, hot = (i) => st.hot && st.hot.includes(i);
    const f = (q) => (v, i, j) => (i === 2 ? (v === "A" ? "g0" : v === "B" ? "g1" : "-") : hot(j) ? (q ? "g2!" : "red!") : L[0][j] === L[1][j] ? "g2" : st.kd ? (kd[j] === "A" ? "g0" : "g1") : ""), o = { sw: 26, max: 42, h: 32 };
    table("a", st.kd ? [...L, kd.slice(0, n).map((v) => v || "·")] : L, f(0), { ...o, side: st.kd ? ["s", "t", ["loại", "kind"]] : ["s", "t"], top: L[0].map((_, i) => i) });
    if (st.s2) { note("bn", ["sau khi sửa", "after the repair"], { size: 13 }); L[0] = [...st.s2]; L[1] = [...st.t2]; table("b", L, f(1), { ...o, side: ["s", "t"] }); }
    if (st.cost != null) chips("c", [[`tốn = ${st.cost}`, `cost = ${st.cost}`]], () => "red"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
