const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 299, Bulls and Cows. A digit in the wrong place waits until its twin shows up in the other string. One signed counter per digit tells which side is waiting, so nothing is ever paired twice. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of digit strings of length 2 to 7.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["31172", "13117"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1807", "7810"] },
    ex1: { name: ["Chữ số lặp lại", "Repeated digits"], input: ["1123", "0111"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 7), f = () => arr(n, () => r(0, 5)).join(""); return [f(), f()];
  },
  code: [
    ["chờ[d] = 0 với mọi chữ số d     (dương: bí mật chờ,     âm: đoán chờ)", "wait[d] = 0 for each digit d     (plus: secret waits,     minus: guess waits)"],
    ["với mỗi vị trí,     a = chữ số bí mật,     b = chữ số đoán:", "at each position,     a = secret digit,     b = guessed digit:"],
    ["    a = b:     đúng chỗ += 1", "    a = b:     bulls += 1"],
    ["    chờ[a] < 0:     sai chỗ += 1          (đoán đã có a)", "    wait[a] < 0:     cows += 1          (the guess offered a)"],
    ["    chờ[b] > 0:     sai chỗ += 1          (bí mật đã có b)", "    wait[b] > 0:     cows += 1          (the secret offered b)"],
    ["    chờ[a] += 1,     chờ[b] −= 1", "    wait[a] += 1,     wait[b] −= 1"],
    ["trả về  “(đúng chỗ)A(sai chỗ)B”", "return  “(bulls)A(cows)B”"],
  ],

  record([s, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, B = new Array(10).fill(0), WS = Array.from({ length: 10 }, () => []), WT = Array.from({ length: 10 }, () => []), PR = [], S = []; let bl = 0, cw = 0; for (let i = 0; i < n; i++) { const a = +s[i], b = +t[i], nw = []; if (a === b) { bl++; PR.push([i, i, 1]); S.push({ i, a, b, bull: 1, np: PR.length, B: [...B], bl, cw, ws: WS.flat(), wt: WT.flat(), nw }); continue; } if (B[a] < 0) { cw++; const j = WT[a].shift(); PR.push([i, j, 0]); nw.push([a, 0]); } else WS[a].push(i); if (B[b] > 0) { cw++; const j = WS[b].shift(); PR.push([j, i, 0]); nw.push([b, 1]); } else WT[b].push(i); B[a]++; B[b]--; S.push({ i, a, b, np: PR.length, B: [...B], bl, cw, ws: WS.flat(), wt: WT.flat(), nw }); } const answer = `${bl}A${cw}B`, D = [...new Set([...s, ...t])].map(Number).sort((x, z) => x - z), sm = n <= 9, nv = [...t].filter((c, i) => s[i] !== c && s.includes(c)).length, PE = PR.length; if (PE !== bl + cw) throw new Error("pairs");
    push(0, ["Chấm điểm một lần đoán số", "Score a guess at a secret number"], ["<b>A</b>: số chữ số đúng cả chỗ. <b>B</b>: số chữ số có trong bí mật nhưng <b>sai chỗ</b>. Mỗi chữ số chỉ được ghép <b>một lần</b>.", "<b>A</b> counts digits in the right place. <b>B</b> counts digits that are in the secret but <b>in the wrong place</b>. Each digit pairs up only <b>once</b>."], { p: 0 });
    push(0, [`Kết quả: ${answer}`, `The hint: ${answer}`], [`${num(bl)} đúng chỗ, ${num(cw)} sai chỗ.`, `${numE(bl)} in place, ${numE(cw)} out of place.`], { p: PE });
    push(1, ["Chữ số đoán có trong bí mật thì tính B?", "Count B whenever the digit is in the secret?"], nv !== cw ? [`Sẽ ra <b>${num(nv)}</b>B thay vì ${num(cw)}B: một chữ số của bí mật bị <b>ghép nhiều lần</b>.`, `That gives <b>${numE(nv)}</b>B instead of ${numE(cw)}B: a digit of the secret gets <b>paired more than once</b>.`] : ["Ở đây tình cờ đúng, nhưng khi có chữ số lặp thì một chữ số của bí mật bị <b>ghép nhiều lần</b>.", "It happens to work here, but with repeated digits one digit of the secret gets <b>paired more than once</b>."], { p: 0, bad: nv !== cw });
    push(2, ["Chữ số sai chỗ thì đứng chờ", "A misplaced digit waits"], ["Đi một lượt từ trái sang phải. Chữ số chưa có đôi thì <b>chờ</b>; khi bên kia đưa ra đúng chữ số ấy thì ghép và <b>hết chờ</b>. Số dương: bên bí mật chờ, số âm: bên đoán chờ.", "Go once from left to right. A digit without a partner <b>waits</b>; when the other side offers the same digit they pair up and <b>stop waiting</b>. Plus: the secret waits, minus: the guess waits."], { p: 0, B: new Array(10).fill(0), lines: [0] });
    if (sm) S.forEach((q) => push(2, q.bull ? [`Vị trí ${q.i}: ${q.a} đúng chỗ`, `Position ${q.i}: ${q.a} is in place`] : [`Vị trí ${q.i}: bí mật ${q.a}, đoán ${q.b}`, `Position ${q.i}: secret ${q.a}, guess ${q.b}`], q.bull ? [`Hai bên giống nhau: A = <b>${q.bl}</b>, không ai phải chờ.`, `Both sides agree: A = <b>${q.bl}</b>, nobody waits.`] : q.nw.length ? [`${q.nw.map(([d, z]) => (z ? `Số ${d} của bí mật đang chờ, ghép với số ${d} vừa đoán.` : `Số ${d} của bên đoán đang chờ, ghép với số ${d} của bí mật.`)).join(" ")} B = <b>${q.cw}</b>.`, `${q.nw.map(([d, z]) => (z ? `A ${d} of the secret was waiting; it pairs with the guessed ${d}.` : `A guessed ${d} was waiting; it pairs with this ${d} of the secret.`)).join(" ")} B = <b>${q.cw}</b>.`] : ["Chưa có đôi, cả hai chữ số đứng chờ.", "No partners yet; both digits wait."], { p: q.np, i: q.i, B: q.B, ws: q.ws, wt: q.wt, lines: q.bull ? [1, 2] : [1, ...(q.nw.some((x) => !x[1]) ? [3] : []), ...(q.nw.some((x) => x[1]) ? [4] : []), 5] })); else push(2, ["Đi hết chuỗi", "Go through the strings"], [`${num(n)} vị trí.`, `${numE(n)} positions.`], { p: 0, lines: [1, 2, 3, 4, 5] });
    end([`Gợi ý: <b>${answer}</b>.`, `The hint: <b>${answer}</b>.`], ["Một lượt, mười bộ đếm: <b>O(n)</b>.", "One pass with ten counters: <b>O(n)</b>."], ["Ghép đôi hai bên mà không đếm trùng: dùng <b>một bộ đếm có dấu</b>.", "To pair two sides without double counting, use <b>one signed counter</b>."], { p: PE, i: -1, B: n ? S.at(-1).B : B, ws: S.at(-1).ws, wt: S.at(-1).wt, lines: [6] });
    return { answer, steps, s: sm ? s : "", t: sm ? t : "", PR: sm ? PR : [], D, n, sm, answer };
  },

  draw(st, g, { s, t, PR, D, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const sw = 58, cw = Math.min(46, (W - sw - 6) / n), x0 = (W - sw - n * cw) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, y1 = y + 20, y2 = y1 + 96, P = PR.slice(0, st.p), a = {}, b = {}; P.forEach(([i, j, u]) => { a[i] = b[j] = u ? "g2" : "g1"; }); const ws = new Set(st.ws || []), wt = new Set(st.wt || []); g.text("ls", x0 - 8, y1, g.t(["bí mật", "secret"]), { size: 13, c: "soft", a: "end" }); g.text("lt", x0 - 8, y2, g.t(["đoán", "guess"]), { size: 13, c: "soft", a: "end" }); P.forEach(([i, j, u], q) => { const d = Math.sign(j - i); g.line("p" + q, X(i) + d * 5, y1 + 19, X(j) - d * 5, y2 - 19, { c: u ? "g2" : "g1", w: 2.8 }); }); [[s, y1, a, ws, "s"], [t, y2, b, wt, "t"]].forEach(([S, yy, m, w, k]) => [...S].forEach((c, i) => { const cur = st.i === i, wa = w.has(i); g.box(k + i, X(i), yy, cw - 6, 36, { t: c, size: 18, bold: true, r: 6, c: m[i] || (wa ? (k === "s" ? "g0" : "g3") : st.bad && k === "t" && s[i] !== c && s.includes(c) ? "red" : "soft"), fill: cur ? "solid" : "tint", dash: wa && !cur }); })); y = y2 + 28; const mi = (v) => (v > 0 ? "+" + v : String(v).replace("-", "−")); if (st.B) { note("wl", ["đang chờ (+ bí mật, − đoán)", "waiting (+ secret, − guess)"], { size: 12.5 }); chips("w", D.map((d) => d + ": " + mi(st.B[d])), (v, i) => (st.B[D[i]] > 0 ? "g0" : st.B[D[i]] < 0 ? "g3" : "line"), { size: 13, h: 26 }); } else y += 50; }
    if (st.done) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
