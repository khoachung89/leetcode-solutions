const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3376, Minimum Time to Break Locks I. The sword's speed depends only on how many locks are broken, so the set of broken locks is all you need to remember. Climb from the empty set to the full one, keeping the least time for each set. Viewers play, pause, step or scrub, switch language, change speed and try random lock strengths.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 3, 5], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 4, 1], 1] },
    ex1: { name: ["Bốn ổ giống nhau", "Four equal locks"], input: [[5, 5, 5, 5], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 4), () => r(1, 12)), r(1, 3)];
  },
  code: [
    ["giờ[∅] = 0,     mọi tập khác: ∞", "time[∅] = 0,     every other set: ∞"],
    ["với mỗi tập đã phá,   từ ít ổ tới nhiều ổ:", "for each broken set,   from few locks to many:"],
    ["    X = 1 + k × số ổ trong tập", "    X = 1 + k × locks in the set"],
    ["    với mỗi ổ i chưa phá:", "    for each lock i not broken:"],
    ["        phút = làm tròn lên (độ bền i ÷ X)", "        minutes = round up (strength i ÷ X)"],
    ["        giờ[tập + i] = min(giờ[tập + i],   giờ[tập] + phút)", "        time[set + i] = min(time[set + i],   time[set] + minutes)"],
    ["trả về giờ[tất cả]", "return time[all]"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, F = 1 << n, dp = Array(F).fill(Infinity), pv = Array(F).fill(-1), sm = n <= 4 && A.every((v) => v < 100), pc = (v) => { let c = 0; while (v) { v &= v - 1; c++; } return c; }, L = "ABCDEFGH", nm = (s) => s ? [...L].filter((_, i) => s >> i & 1).join("") : "∅", O = Array.from({ length: F }, (_, s) => s).sort((a, b) => pc(a) - pc(b) || (nm(a) < nm(b) ? -1 : 1)), T = []; dp[0] = 0;
    for (const s of O) { const X = 1 + k * pc(s), E = []; for (let i = 0; i < n; i++) if (!(s >> i & 1)) { const t = Math.ceil(A[i] / X), z = s | 1 << i, w = dp[s] + t < dp[z]; if (w) { dp[z] = dp[s] + t; pv[z] = s; } E.push([i, z, t, w]); } if (sm) T.push({ s, X, E, dp: dp.map((v) => (v === Infinity ? "∞" : v)) }); } const answer = dp[F - 1], W1 = [F - 1]; while (W1[0]) W1.unshift(pv[W1[0]]); const od = W1.slice(1).map((s, q) => Math.log2(s ^ W1[q])), et = sm ? od.map((i, q) => Math.ceil(A[i] / (1 + k * q))) : [];
    push(0, [`Phá ${num(n)} ổ khóa nhanh nhất`, `Break ${numE(n)} locks as fast as possible`], [`Mỗi phút kiếm tăng X năng lượng, đầu tiên X = 1. Phá một ổ xong, năng lượng <b>về 0</b> và X tăng <b>${num(k)}</b>.`, `The sword gains X energy a minute, starting at X = 1. Breaking a lock <b>resets it to 0</b> and raises X by <b>${numE(k)}</b>.`], {});
    push(0, [`Ít nhất ${num(answer)} phút`, `At least ${numE(answer)} minute${es(answer)}`], [`Phá theo thứ tự <b>${od.map((i) => L[i]).join(" → ")}</b>.`, `Break them in the order <b>${od.map((i) => L[i]).join(" → ")}</b>.`], { od, et });
    push(1, ["Thử mọi thứ tự phá?", "Try every order?"], ["n! thứ tự. Nhiều thứ tự phá <b>cùng những ổ đó</b> rồi tính lại phần sau y hệt.", "n! orders. Many break <b>the same locks first</b> and then redo identical work."], {});
    push(1, ["Cứ phá ổ yếu nhất trước?", "Always the weakest first?"], ["Không phải lúc nào cũng đúng vì thời gian bị <b>làm tròn lên</b>.", "Not always right, because times are <b>rounded up</b>."], {});
    push(2, ["Chỉ cần nhớ đã phá những ổ nào", "Remember only which locks are broken"], ["X phụ thuộc vào <b>số ổ đã phá</b>, không phụ thuộc thứ tự. Mỗi tập giữ thời gian ít nhất.", "X depends on <b>how many</b> are broken, not on the order. Each set keeps its least time."], { dp: Array.from({ length: F }, (_, s) => (s ? "∞" : 0)), lines: [0] });
    T.forEach((t) => { if (t.s === F - 1) return; const D = t.dp[t.s]; push(2, t.s ? [`Đã phá ${nm(t.s)}, hết ${num(D)} phút`, `${nm(t.s)} broken after ${numE(D)} minute${es(D)}`] : ["Chưa phá ổ nào, X = 1", "Nothing broken yet, X = 1"], [`X = ${num(t.X)}. Phá tiếp: ${t.E.map(([i, , m]) => `${L[i]} mất <b>${num(m)}</b>`).join(", ")}.`, `X = ${numE(t.X)}. Next: ${t.E.map(([i, , m]) => `${L[i]} takes <b>${numE(m)}</b>`).join(", ")}.`], { ...t, lines: [1, 2, 3, 4, 5] }); }); if (!sm) push(2, ["Đi qua mọi tập", "Go through every set"], ["Từ tập rỗng tới tập đầy đủ.", "From the empty set to the full one."], { lines: [1, 2, 3, 4, 5] });
    end([`Ít nhất <b>${num(answer)}</b> phút.`, `At least <b>${numE(answer)}</b> minute${es(answer)}.`], ["2ⁿ tập, mỗi tập n ổ: <b>O(2ⁿ × n)</b>, với n ≤ 8.", "2ⁿ sets, n locks each: <b>O(2ⁿ × n)</b>, with n ≤ 8."], ["Tương lai chỉ phụ thuộc <b>đã làm những gì</b>, không phụ thuộc thứ tự? Quy hoạch động theo tập.", "The future depends on <b>what is done</b>, not the order? Use DP over sets."], { P: W1, dp: sm ? T.at(-1).dp : null, lines: [6] });
    return { answer, steps, A, k, n, nms: sm ? O.map((s) => [s, nm(s), pc(s)]) : [], sm };
  },

  draw(st, g, { A, k, n, nms, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều ổ khóa để vẽ)", "(too many locks to draw)"]); else { const L = "ABCD"; const X0 = cells("a", A, (_, i) => (st.s != null && !(st.s >> i & 1) ? "g1!" : st.s != null ? "-" : st.od ? "g2!" : ""), { idx: false, max: 46, h: 34 }); A.forEach((_, i) => g.text("L" + i, X0.X(i), y + 5, L[i], { size: 14, bold: true })); y += 18;
    if (st.od) { note("on", ["thứ tự phá và số phút:", "order and minutes:"], { size: 13 }); chips("z", st.od.map((i, q) => [`${L[i]}: ${st.et[q]}`, `${L[i]}: ${st.et[q]}`]), () => "g2", { size: 15 }); }
    if (st.dp) { note("n", ["mỗi ô: tập đã phá và số phút ít nhất", "each box: a broken set and its least minutes"], { size: 13 }); const top = y + 22, dy = 72, pos = {}, ct = []; nms.forEach(([, , c]) => ct[c] = (ct[c] || 0) + 1); const seen = []; nms.forEach(([s, , c]) => { const q = seen[c] = (seen[c] ?? -1) + 1, d = Math.min(84, (W - 66) / ct[c]); pos[s] = [W / 2 + 24 + (q - (ct[c] - 1) / 2) * d, top + c * dy]; }); for (let c = 0; c <= n; c++) if (c < n) g.text("x" + c, 26, top + c * dy, "X = " + (1 + k * c), { size: 12.5, bold: st.X === 1 + k * c }); const bw = Math.min(62, (W - 66) / Math.max(...ct) - 4), P = st.P || [];
    nms.forEach(([s]) => { for (let i = 0; i < n; i++) if (!(s >> i & 1)) { const z = s | 1 << i, cur = st.s === s, gd = P.includes(s) && P.includes(z); g.line("e" + s + "_" + i, pos[s][0], pos[s][1] + 18, pos[z][0], pos[z][1] - 18, { c: gd ? "g2" : cur ? "g1" : "line", w: gd || cur ? 3.5 : 1.2 }); } }); (st.E || []).forEach(([i, z, t]) => { const [a, b] = pos[st.s], [c, d] = pos[z], x = "+" + t; g.box("m" + i, a + (c - a) * 0.6, b + 18 + (d - b - 36) * 0.62, x.length * 7 + 4, 15, { t: x, size: 12.5, bold: true, r: 4, layer: 2, edge: 0, ink: "g1" }); });
    const cc = nms.find((e) => e[0] === st.s)?.[2] ?? -1; nms.forEach(([s, t]) => { const e = (st.E || []).find((o) => o[1] === s); g.box("b" + s, pos[s][0], pos[s][1], bw, 36, { t: "", r: 6, ...look(P.includes(s) ? "g2!" : s === st.s ? "g1!" : e ? (e[3] ? "g0!" : "g0") : st.dp[s] === "∞" ? "-" : "g0") }); g.text("s" + s, pos[s][0], pos[s][1] - 8, t, { size: 12.5 }); g.text("v" + s, pos[s][0], pos[s][1] + 8, st.dp[s], { size: 15, bold: true }); }); y = top + n * dy + 28; } }
    if (st.done) ans([`${answer} phút`, `${answer} minute${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
