const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3976, Maximum Subarray Sum After Multiplier. The best sum passes through three phases, plain, changed, plain again, so keep one running best for each phase and run it once for multiplying and once for dividing. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, -4, 2, 5, -6, 1], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-5, -4, -3], 2] },
    ex1: { name: ["Nhân 1 thì không đổi gì", "Factor 1 changes nothing"], input: [[4, -2, 3], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(-9, 9)), r(1, 4)];
  },
  code: [
    ["làm hai lần, với f = nhân k, rồi f = chia k (cắt về 0):", "run twice, with f = times k, then f = divided by k (towards 0):"],
    ["    với mỗi số x:", "    for each number x:"],
    ["        xong  = max(xong, đang) + x", "        after  = max(after, inside) + x"],
    ["        đang  = max(đang, chưa, 0) + f(x)", "        inside = max(inside, before, 0) + f(x)"],
    ["        chưa  = max(chưa, 0) + x", "        before = max(before, 0) + x"],
    ["        tốt = max(tốt, đang, xong)", "        best = max(best, inside, after)"],
    ["return tốt", "return best"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, fx = [(x) => x * k, (x) => (x / k >= 0 ? Math.floor(x / k) : -Math.floor(-x / k)) + 0], I = -Infinity;
    const runs = fx.map((f) => { let b = I, q = I, z = I, best = I, at = 0; const F = A.map((x) => f(x) || 0), B = [], Q = [], Z = [], T = []; A.forEach((x, i) => { const nq = Math.max(q, b, 0) + F[i], nz = Math.max(z, q) + x; b = Math.max(b, 0) + x; q = nq; z = nz; if (Math.max(q, z) > best) { best = Math.max(q, z); at = i; } B.push(b); Q.push(q); Z.push(z); T.push(best); }); return { F, B, Q, Z, T, best, at }; });
    const answer = Math.max(runs[0].best, runs[1].best), w = runs[0].best >= runs[1].best ? 0 : 1, G = runs[w]; let seg = null; if (n < 13) for (let l = 0; l < n && !seg; l++) for (let e = l; e < n && !seg; e++) for (let a = l; a <= e && !seg; a++) for (let b = a; b <= e && !seg; b++) { let s = 0; for (let i = l; i <= e; i++) s += i >= a && i <= b ? G.F[i] : A[i]; if (s === answer) seg = { l, e, a, b }; }
    const op = [["nhân", "times"], ["chia", "divided by"]][w], K = (z) => (z === I ? "–" : z), plain = (() => { let c = I, b = I; for (const x of A) { c = Math.max(c, 0) + x; b = Math.max(b, c); } return b; })(), vis = (v) => num(v === -0 ? 0 : v), eng = (v) => numE(v === -0 ? 0 : v);
    push(0, ["Bắt buộc đổi một đoạn", "One stretch must be changed"], [`Chọn một đoạn, rồi <b>nhân</b> cả đoạn với ${k} hoặc <b>chia</b> cả đoạn cho ${k} (bỏ phần lẻ).`, `Pick one stretch and either <b>multiply</b> it all by ${k} or <b>divide</b> it all by ${k} (dropping the fraction).`], {});
    push(0, ["Sau đó tìm đoạn có tổng lớn nhất", "Then find the largest stretch sum"], [`Lớn nhất có thể là <b>${vis(answer)}</b>${seg ? `: ${op[0]} đoạn [${A.slice(seg.a, seg.b + 1).join(", ")}] ${w ? "cho" : "với"} ${k}` : ""}.`, `The largest possible is <b>${eng(answer)}</b>${seg ? `: [${A.slice(seg.a, seg.b + 1).join(", ")}] ${op[1]} ${k}` : ""}.`], { seg: true, r: w });
    push(1, ["Tìm đoạn lớn nhất rồi mới đổi?", "Find the best stretch, then change it?"], [`Đoạn lớn nhất ban đầu có tổng ${vis(plain)}. Nhưng số âm nhân lên thì <b>càng âm</b>, nên chỗ tốt nhất có thể khác đi.`, `The best stretch at first sums to ${eng(plain)}. But negatives <b>grow too</b> when multiplied, so the best place may move.`], {});
    push(1, ["Thử mọi đoạn để đổi?", "Try every stretch to change?"], ["Có 5 tỉ đoạn, mỗi đoạn lại phải tìm tổng lớn nhất trên 100.000 số. <b>Quá lâu</b>.", "There are 5 billion stretches, each needing a best-sum search over 100,000 numbers. <b>Far too slow</b>."], {});
    push(2, ["Ba pha: chưa, đang, xong", "Three phases: before, inside, after"], ["Đi từ trái sang, mỗi số thuộc một pha: <b>chưa đổi</b>, <b>đang đổi</b>, hoặc <b>đã đổi xong</b>. Mỗi pha nhớ tổng tốt nhất kết thúc ở đây.", "Going left to right, each number is in one phase: <b>before</b>, <b>inside</b> or <b>after</b> the change. Each phase keeps the best sum ending here."], { r: 0, c: -1, lines: [0, 1] });
    const R = runs[0]; A.slice(0, 8).forEach((x, i) => { const p = i ? { b: R.B[i - 1], q: R.Q[i - 1] } : { b: I, q: I }, m = Math.max(p.q, p.b, 0); push(2, [`Số ${vis(x)}: đang đổi ${vis(R.Q[i])}`, `Number ${eng(x)}: inside ${eng(R.Q[i])}`], [`Đang: max(${K(p.q)}, ${K(p.b)}, 0) + ${vis(R.F[i])} = <b>${vis(R.Q[i])}</b>. Tốt nhất tới giờ ${vis(R.T[i])}.`.replace(/-/g, "−"), `Inside: max(${K(p.q)}, ${K(p.b)}, 0) + ${eng(R.F[i])} = <b>${eng(R.Q[i])}</b>. Best so far ${eng(R.T[i])}.`.replace(/-/g, "−")], { r: 0, c: i, best: R.T[i], lines: [2, 3, 4, 5] }); });
    push(2, ["Làm lại với phép chia", "Again with division"], [`Cùng bảng đó với f = chia ${k}: tốt nhất <b>${vis(runs[1].best)}</b>. ${w ? "Chia làm số âm <b>bớt âm</b>, nên thắng." : "Không hơn phép nhân."}`, `The same table with f = divided by ${k}: best <b>${eng(runs[1].best)}</b>. ${w ? "Division makes negatives <b>smaller</b>, so it wins." : "No better than multiplying."}`], { r: 1, c: n - 1, all: true, best: runs[1].best, lines: [0] });
    end([`Tổng lớn nhất là <b>${vis(answer)}</b>.`, `The largest sum is <b>${eng(answer)}</b>.`], ["Hai lượt duyệt, mỗi lượt nhớ <b>ba con số</b>.", "Two passes, each remembering <b>three numbers</b>."], ["Khi lời giải đi qua vài giai đoạn, cho mỗi giai đoạn <b>một ô nhớ riêng</b>.", "When a solution passes through stages, give <b>each stage its own memory</b>."], { seg: true, r: w, lines: [6] });
    return { answer, steps, A, k, runs, seg, n };
  },

  draw(st, g, { A, k, runs, seg, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (v) => (v === -Infinity ? "–" : String(v || 0).replace("-", "−")), R = st.r !== undefined ? runs[st.r] : null, rows = [A.map(f)], side = [["số", "nums"]]; if (R) { rows.push(R.F.map(f)); side.push([st.r ? `chia ${k}` : `nhân ${k}`, st.r ? `÷ ${k}` : `× ${k}`]); }
    if (st.c !== undefined) { [R.B, R.Q, R.Z].forEach((L) => rows.push(L.map((v, i) => (i <= st.c ? f(v) : "")))); side.push(["chưa", "before"], ["đang", "inside"], ["xong", "after"]); }
    const s = st.seg && seg, c = ["g0", "g1", "g3"]; table("t", rows, (v, i, j) => { if (s) { const cur = j >= s.l && j <= s.e, ch = j >= s.a && j <= s.b; return !cur ? "-" : i === 0 ? (ch ? "-" : "g2!") : ch ? "g2!" : "-"; } if (i < 2) return j === st.c && !st.all ? (i ? "g1!" : "g0!") : ""; if (v === "") return "-"; const max = R.best, top = (i === 3 || i === 4) && (i === 3 ? R.Q : R.Z)[j] === (st.best ?? max) && j <= st.c; return top ? "g2!" : c[i - 2] + (j === st.c && !st.all ? "!" : ""); }, { side, sw: 52, max: 48, h: 36 });
    if (s) note("sn", ["viền đậm: các số được cộng", "thick edge: the numbers added up"], { size: 13 }); else if (R) note("rn", ["mỗi ô: tổng tốt nhất kết thúc ở đó", "each cell: best sum ending there"], { size: 13 });
    if (st.best !== undefined) chips("b", [[`tốt nhất ${f(st.best)}`, `best ${f(st.best)}`]], () => (st.best === answer ? "g2" : ""));
    if (st.done) ans([`đáp án ${f(answer)}`, `answer ${f(answer)}`]);
    g.text("floor", 0, y, "");
  },
};
