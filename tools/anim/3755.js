const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3755, Find Maximum Balanced XOR Subarray Length. Track two things along the way, the running XOR and evens minus odds. A stretch is balanced exactly when this pair is the same at both ends, so remember where each pair first appeared. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 3, 1, 3, 2, 0, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 3, 2, 0]] },
    ex1: { name: ["Không có đoạn nào", "No such stretch"], input: [[2, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(0, 5))];
  },
  code: [
    ["xor = 0,   lệch = 0", "xor = 0,   bal = 0"],
    ["đầu tiên[(0, 0)] = 0,   tốt nhất = 0", "first[(0, 0)] = 0,   best = 0"],
    ["với j = 1 → n:", "for j = 1 → n:"],
    ["    xor ^= nums[j − 1],   lệch + 1 nếu số chẵn, − 1 nếu số lẻ", "    xor ^= nums[j − 1],   bal + 1 if even, − 1 if odd"],
    ["    nếu (xor, lệch) đã gặp:   tốt nhất = max(tốt nhất, j − đầu tiên[(xor, lệch)])", "    if (xor, bal) was seen:   best = max(best, j − first[(xor, bal)])"],
    ["    nếu chưa:   đầu tiên[(xor, lệch)] = j", "    otherwise:   first[(xor, bal)] = j"],
    ["return tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, X = [0], B = [0], F = new Map([["0,0", 0]]), L = []; let best = 0, bp = null; for (let j = 1; j <= n; j++) { X.push(X[j - 1] ^ A[j - 1]); B.push(B[j - 1] + (A[j - 1] % 2 ? -1 : 1)); const k = X[j] + "," + B[j], h = F.has(k) ? F.get(k) : -1; let up = false; if (h >= 0) { if (j - h > best) { best = j - h; bp = [h, j]; up = true; } } else F.set(k, j); L.push({ j, h, up, best }); } const answer = best, m = (v) => String(v).replace("-", "−"); let xo = null; if (n <= 60) for (let a = 0; a <= n; a++) for (let b = a + 1; b <= n; b++) if (X[a] === X[b] && B[a] !== B[b] && (!xo || b - a > xo[1] - xo[0])) xo = [a, b];
    const odd = (a, b) => A.slice(a, b).filter((v) => v % 2).length;
    push(0, ["Hai điều kiện cùng lúc", "Two conditions at once"], ["Cần đoạn dài nhất có <b>XOR bằng 0</b> và <b>số chẵn nhiều bằng số lẻ</b>.", "Find the longest stretch with <b>XOR zero</b> and <b>as many evens as odds</b>."], {});
    push(0, [`Dài nhất: ${answer}`, `The longest: ${answer}`], bp ? [`Đoạn <b>${A.slice(...bp).slice(0, 9).join(", ")}${best > 9 ? ", …" : ""}</b>.`, `The stretch <b>${A.slice(...bp).slice(0, 9).join(", ")}${best > 9 ? ", …" : ""}</b>.`] : ["Không có đoạn nào, trả về <b>0</b>.", "There is none: return <b>0</b>."], { sg: bp });
    push(1, ["Chỉ theo dõi XOR?", "Track the XOR alone?"], xo && xo[1] - xo[0] > answer ? [`Đoạn dài ${xo[1] - xo[0]} này có XOR bằng 0, nhưng ${xo[1] - xo[0] - odd(...xo)} chẵn, ${odd(...xo)} lẻ: <b>không cân bằng</b>.`, `This stretch of ${xo[1] - xo[0]} has XOR 0, but ${xo[1] - xo[0] - odd(...xo)} even and ${odd(...xo)} odd: <b>not balanced</b>.`] : ["Không đủ. Phải theo dõi thêm <b>số chẵn trừ số lẻ</b>.", "Not enough. <b>Evens minus odds</b> must be tracked as well."], { sg: xo && xo[1] - xo[0] > answer ? xo : null, wr: true });
    push(1, ["Thử mọi đoạn?", "Try every stretch?"], ["100.000 phần tử có <b>5 tỉ</b> đoạn.", "100,000 elements have <b>5 billion</b> stretches."], {});
    push(2, ["Ghi trạng thái ở mỗi ranh giới", "Write a state at every border"], ["Gồm <b>XOR</b> và <b>lệch</b> = số chẵn − số lẻ, tính từ đầu mảng. Lúc đầu là (0, 0).", "It holds the <b>XOR</b> and <b>bal</b> = evens − odds from the start. It begins as (0, 0)."], { t: 0, lines: [0, 1] });
    push(2, ["Hai ranh giới giống nhau thì đoạn giữa đạt", "Equal borders mean a good stretch"], ["Đoạn giữa không làm đổi gì: <b>XOR là 0</b> và <b>chẵn bằng lẻ</b>.", "The part between changed nothing: <b>XOR 0</b> and <b>evens = odds</b>."], { t: 0, lines: [1] });
    L.slice(0, 12).forEach((q) => push(2, [`Qua số ${A[q.j - 1]}: (${X[q.j]}, ${m(B[q.j])})`, `Past ${A[q.j - 1]}: (${X[q.j]}, ${m(B[q.j])})`], q.h >= 0 ? [`Đã gặp ở ranh giới ${q.h}: dài ${q.j} − ${q.h} = <b>${q.j - q.h}</b>${q.up ? ", tốt nhất tới giờ" : ""}.`, `Seen at border ${q.h}: length ${q.j} − ${q.h} = <b>${q.j - q.h}</b>${q.up ? ", the best so far" : ""}.`] : [`Số ${A[q.j - 1] % 2 ? "lẻ, lệch − 1" : "chẵn, lệch + 1"}. Trạng thái mới, <b>nhớ ranh giới ${q.j}</b>.`, `${A[q.j - 1] % 2 ? "Odd: bal − 1" : "Even: bal + 1"}. A new state: <b>remember border ${q.j}</b>.`], { t: q.j, at: q.j, sg: q.h >= 0 ? [q.h, q.j] : null, b: q.best, lines: q.h >= 0 ? [2, 3, 4] : [2, 3, 5] }));
    end([`Dài nhất: <b>${answer}</b>.`, `The longest: <b>${answer}</b>.`], ["Một lượt duyệt với <b>bảng băm</b>.", "One pass with a <b>hash map</b>."], ["Nhiều điều kiện dạng hiệu tiền tố? <b>Gộp thành một khóa</b>.", "Several prefix-difference conditions? <b>Combine them into one key</b>."], { t: n, sg: bp, lines: [6] });
    return { answer, steps, A, X, B, n };
  },

  draw(st, g, { A, X, B, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), sw = 40, c = Math.min(50, (W - sw - 6) / (n + 1)), x0 = (W - sw - c * (n + 1)) / 2 + sw, P = (i) => x0 + (i + 0.5) * c, sg = st.sg, y0 = y + 20;
    A.forEach((v, i) => { const inn = sg && i >= sg[0] && i < sg[1]; g.box("a" + i, (P(i) + P(i + 1)) / 2, y0, c - 5, 34, { t: v, size: 17, bold: true, r: 6, ...look(inn ? (st.wr ? "red!" : "g2!") : i === st.at - 1 ? "g1!" : st.t != null && i >= st.t ? "-" : v % 2 ? "g3" : "g0") }); }); y = y0 + 24;
    note("n", sg ? (st.wr ? ["đỏ: XOR bằng 0 nhưng lệch chẵn lẻ", "red: XOR 0, evens and odds differ"] : ["xanh lá: đoạn đạt cả hai điều kiện", "green: a stretch meeting both conditions"]) : ["xanh: số chẵn; tím: số lẻ", "blue: even; purple: odd"], { size: 13 });
    if (st.t != null) { [X, B].forEach((R, r) => { const yy = y + 16 + r * 33; g.text("rl" + r, x0 - 20, yy, r ? ["lệch", "bal"] : "XOR", { size: 13 }); R.forEach((v, i) => g.box(`s${r}_${i}`, P(i), yy, c - 5, 28, { t: i <= st.t ? M(v) : "", size: 15, bold: true, r: 5, ...look(i > st.t ? "~" : sg && sg.includes(i) ? "g2!" : i === st.at ? "g1!" : "g4") })); }); y += 66; for (let i = 0; i <= n; i++) g.text("bi" + i, P(i), y + 7, i, { size: 12.5 }); y += 22; }
    if (st.b != null) chips("b", [[`tốt nhất = ${st.b}`, `best = ${st.b}`]], () => "g2"); if (st.done) ans([`độ dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
