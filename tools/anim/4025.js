const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4025, Minimize the Maximum Waiting Time at Synchronized Traffic Lights. Fold every arrival into one cycle: a car that misses the green waits the same time at every light, so only the longest green matters and no assignment is needed. Viewers play, pause, step or scrub, switch language, change speed and try random traffic.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, [2, 3], [2, 5, 8, 11]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10, [3, 6, 8], [4, 9, 15]] },
    ex1: { name: ["Không ai phải chờ", "Nobody waits"], input: [6, [1, 4], [6, 3, 14]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const p = r(3, 10); return [p, arr(r(1, 4), () => r(1, p - 1)), arr(r(1, 6), () => r(1, 30))];
  },
  code: [
    ["xanh = max(lights)", "green = max(lights)"],
    ["tệ = 0", "worst = 0"],
    ["với mỗi thời điểm đến t:", "for each arrival time t:"],
    ["    r = t mod period", "    r = t mod period"],
    ["    nếu r ≥ xanh:   tệ = max(tệ, period − r)", "    if r ≥ green:   worst = max(worst, period − r)"],
    ["return tệ", "return worst"],
  ],

  record([p, A, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const G = Math.max(...A), g = A.indexOf(G); let w = 0; const log = C.map((t, q) => { const u = t % p, wait = u >= G ? p - u : 0; w = Math.max(w, wait); return { q, t, u, wait, w }; }), answer = w, bad = log.find((l) => l.wait === answer), lo = Math.min(...A), hurt = log.filter((l) => l.u >= lo && l.u < G), wrong = Math.max(0, ...log.map((l) => (l.u >= lo ? p - l.u : 0)));
    push(0, ["Các đèn cùng nhịp, khác độ dài pha xanh", "Same rhythm, different green phases"], [`Chu kỳ <b>${num(p)}</b> giây. Đèn nào cũng xanh từ giây 0, rồi đỏ tới hết chu kỳ. Pha xanh dài ${A.slice(0, 8).map(num).join(", ")} giây.`, `The cycle is <b>${numE(p)}</b> seconds. Every light turns green at second 0, then red to the end. Green lasts ${A.slice(0, 8).map(numE).join(", ")} seconds.`], {});
    push(0, ["Xếp xe để người chờ lâu nhất chờ ít nhất", "Keep the longest wait short"], [answer ? `Dù xếp khéo mấy, xe đến lúc ${num(bad.t)} vẫn phải chờ <b>${num(answer)}</b> giây.` : "Xếp khéo thì <b>không xe nào</b> phải chờ.", answer ? `However cleverly we assign, the car arriving at ${numE(bad.t)} still waits <b>${numE(answer)}</b> second${es(answer)}.` : "With a good assignment <b>no car</b> has to wait."], { cars: true });
    push(1, ["Thử mọi cách xếp xe vào đèn?", "Try every assignment?"], [`${C.length} xe và ${A.length} đèn đã có ${A.length}^${C.length} cách. Với 100.000 xe thì <b>không đếm nổi</b>.`, `${C.length} car${es(C.length)} and ${A.length} light${es(A.length)} already give ${A.length}^${C.length} ways. With 100,000 cars it is <b>hopeless</b>.`], { cars: true });
    push(1, ["Phải chia đều xe cho các đèn?", "Spread the cars evenly?"], ["Đề không nói đèn bị quá tải: <b>bao nhiêu xe cùng một đèn cũng được</b>. Đừng tự thêm luật.", "Nothing says a light can be full: <b>any number of cars may share one</b>. Do not invent a rule."], { cars: true });
    push(2, ["Gấp thời gian vào một chu kỳ", "Fold time into one cycle"], [`Giây ${num(C[0])} giống hệt giây ${num(C[0])} mod ${num(p)} = <b>${num(C[0] % p)}</b>. Chỉ cần nhìn vị trí trong một chu kỳ.`, `Second ${numE(C[0])} looks just like second ${numE(C[0])} mod ${numE(p)} = <b>${numE(C[0] % p)}</b>. Only the place in the cycle matters.`], { cars: true, q: 0, lines: [2, 3] });
    push(2, ["Gặp đỏ thì đèn nào cũng chờ như nhau", "At red, every light costs the same"], ["Mọi đèn cùng xanh lại ở <b>đầu chu kỳ sau</b>. Đèn xanh dài hơn chỉ có lợi: có thể biến \"phải chờ\" thành \"không chờ\".", "All lights turn green again at <b>the start of the next cycle</b>. A longer green can only help: it may turn waiting into not waiting."], { best: false, cars: true });
    push(2, [`Mọi xe dùng đèn xanh ${num(G)} giây`, `Every car takes the ${numE(G)}-second green`], [`Đèn ${g + 1} có pha xanh dài nhất, <b>${num(G)}</b> giây. Bỏ qua các đèn còn lại.`, `Light ${g + 1} has the longest green, <b>${numE(G)}</b> second${es(G)}. Forget the others.`], { best: true, cars: true, lines: [0, 1] });
    log.slice(0, 8).forEach((l) => push(2, [`Xe đến lúc ${num(l.t)}: ${l.wait ? `chờ ${num(l.wait)}` : "không chờ"}`, `Car at ${numE(l.t)}: ${l.wait ? `waits ${numE(l.wait)}` : "no wait"}`], l.wait ? [`Ở giây <b>${num(l.u)}</b> của chu kỳ, đèn đỏ. Chờ ${num(p)} − ${num(l.u)} = <b>${num(l.wait)}</b>. Lâu nhất ${num(l.w)}.`, `Second <b>${numE(l.u)}</b> of the cycle is red. It waits ${numE(p)} − ${numE(l.u)} = <b>${numE(l.wait)}</b>. Longest ${numE(l.w)}.`] : [`Ở giây <b>${num(l.u)}</b> của chu kỳ, đèn xanh, đi luôn. Lâu nhất ${num(l.w)}.`, `Second <b>${numE(l.u)}</b> of the cycle is green, so it passes. Longest ${numE(l.w)}.`], { best: true, cars: true, q: l.q, w: l.w, wait: l.wait, lines: [2, 3, 4] }));
    end([`Chờ lâu nhất là <b>${num(answer)}</b> giây.`, `The longest wait is <b>${numE(answer)}</b> second${es(answer)}.`], ["Tìm pha xanh dài nhất, rồi xét mỗi xe <b>một lần</b>.", "Find the longest green, then look at each car <b>once</b>."], ["Nếu một lựa chọn <b>không bao giờ tệ hơn</b> các lựa chọn khác thì chọn luôn, khỏi thử.", "If one choice is <b>never worse</b> than the others, just take it."], { best: true, cars: true, q: answer ? bad.q : undefined, wait: answer, lines: [5] });
    return { answer, steps, p, A, C, G, g, log };
  },

  draw(st, g, { p, A, C, G, g: at, log, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const S = Array.from({ length: p }, (_, i) => i), side = A.map((v, i) => [`đèn ${i + 1}`, `light ${i + 1}`]);
    const t = table("l", A.map((v) => S.map((s) => (s < v ? "" : ""))), (v, i, j) => (j < A[i] ? "g2" : "red") + (st.best && i !== at ? "-" : ""), { top: S, side, sw: 50, max: 38, h: 30 });
    note("ln", ["xanh: đi, đỏ: chờ; số là giây trong chu kỳ", "green: go, red: wait; numbers are seconds"], { size: 13 });
    if (st.cars) { const l = log[st.q], u = l && l.u; const c = table("k", [S.map((s) => { const n = log.filter((q) => q.u === s).length; return n ? (n > 1 ? "🚗" + n : "🚗") : ""; })], (v, i, j) => (j === u ? (l.wait && st.best ? "red!" : st.best ? "g2!" : "g0!") : l && st.wait && j > u ? "red" : ""), { side: [["xe đến", "cars"]], sw: 50, max: 38, h: 34, size: 16 }); note("cn", ["mỗi xe ở giây t mod chu kỳ", "each car at second t mod cycle"], { size: 13 }); }
    chips("c", C.map((v) => v), (v, i) => (i === st.q ? "g0!" : "")); note("an", ["thời điểm các xe đến", "arrival times"], { size: 13 });
    if (st.w !== undefined) chips("w", [[`chờ ${st.wait}`, `wait ${st.wait}`], [`lâu nhất ${st.w}`, `longest ${st.w}`]], (v, i) => (i ? (st.w === answer ? "g1" : "") : st.wait ? "red" : "g2"));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
