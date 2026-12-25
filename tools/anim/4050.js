const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4050, Minimum Days to Score Exactly N Points. Playing k days in a row earns 1 + 2 + … + k points, and a day off resets the streak. Each streak is a coin worth a triangular number that costs k + 1 days, so this is the cheapest way to pay an exact amount. Viewers play, pause, step or scrub, switch language, change speed and try random totals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [9] },
    ex1: { name: ["Chỉ 2 điểm", "Only 2 points"], input: [2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 24)];
  },
  code: [
    ["rẻ[0] = −1            # chuỗi cuối không cần nghỉ sau nó", "cost[0] = −1            # the last streak needs no day off"],
    ["với mỗi độ dài chuỗi k, điểm t = k·(k+1)/2 ≤ n:", "for each streak length k, points t = k·(k+1)/2 ≤ n:"],
    ["    với p = t … n:", "for p = t … n:"],
    ["        rẻ[p] = min(rẻ[p], rẻ[p − t] + k + 1)", "        cost[p] = min(cost[p], cost[p − t] + k + 1)"],
    ["return rẻ[n]", "return cost[n]"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = new Array(n + 1).fill(Infinity), F = Array(n + 1).fill(0), snap = []; D[0] = -1; for (let k = 1; k * (k + 1) / 2 <= n; k++) { const t = k * (k + 1) / 2; for (let p = t; p <= n; p++) if (D[p - t] + k + 1 < D[p]) { D[p] = D[p - t] + k + 1; F[p] = k; } if (n <= 60) snap.push({ k, t, D: [...D] }); } const answer = D[n];
    const split = []; for (let p = n; p; p -= F[p] * (F[p] + 1) / 2) split.push(F[p]); const plan = (a) => a.flatMap((k, i) => [...(i ? [0] : []), ...Array.from({ length: k }, (_, j) => j + 1)]), P = plan(split), g = []; let left = n; while (left) { let k = 1; while ((k + 1) * (k + 2) / 2 <= left) k++; g.push(k); left -= k * (k + 1) / 2; } const G = plan(g), W1 = [`Ít nhất <b>${num(answer)}</b> ngày: chơi ${split.join(" ngày, nghỉ, chơi ")} ngày.`, `At least <b>${numE(answer)}</b> day${es(answer)}: play ${split.join(", rest, play ")}.`];
    push(0, ["Chơi liền càng lâu càng được nhiều", "Longer streaks pay more"], ["Ngày đầu của chuỗi được 1 điểm, ngày hai 2 điểm, ngày ba 3 điểm… Nghỉ một ngày thì chuỗi <b>về lại 1</b>.", "Day one of a streak gives 1 point, day two 2, day three 3… A day off <b>resets the streak to 1</b>."], { P });
    push(0, [`Được đúng ${num(n)} điểm, nhanh nhất?`, `Exactly ${numE(n)} points, how fast?`], W1, { P });
    push(1, ["Cứ chơi chuỗi dài nhất có thể?", "Always take the longest streak?"], G.length > answer ? [`Chuỗi ${g.join(", ")} ngày mất <b>${G.length}</b> ngày kể cả nghỉ, lâu hơn ${answer}.`, `Streaks of ${g.join(", ")} take <b>${G.length}</b> days with the days off, longer than ${answer}.`] : ["Ở đây tình cờ tốt nhất. Nhưng với 12 điểm thì 4 + 1 + 1 ngày thua 3 + 3 ngày.", "It happens to be best here. But for 12 points, 4 + 1 + 1 days loses to 3 + 3."], { P: G, bad: G.length > answer });
    push(2, ["Mỗi chuỗi là một đồng xu", "Each streak is a coin"], ["Chuỗi k ngày đáng giá <b>1 + 2 + … + k</b> điểm và tốn <b>k + 1</b> ngày (kể cả ngày nghỉ sau nó). Trả đúng n điểm với ít ngày nhất.", "A streak of k days is worth <b>1 + 2 + … + k</b> points and costs <b>k + 1</b> days (with the day off after it). Pay exactly n points in the fewest days."], { coins: true, lines: [1] });
    push(2, ["Chuỗi cuối không cần nghỉ", "The last streak needs no rest"], ["Nên bắt đầu từ rẻ[0] = <b>−1</b> để trừ bớt một ngày thừa.", "So start from cost[0] = <b>−1</b> to remove the extra day."], { coins: true, D: D.map((_, i) => (i ? Infinity : -1)), lines: [0] });
    snap.forEach((s) => { const p = s.D.findIndex((v, i) => i >= s.t && F[i] === s.k), q = split.includes(s.k) ? n : p; push(2, [`Thêm chuỗi ${s.k} ngày (${s.t} điểm)`, `Add the ${s.k}-day streak (${s.t} point${es(s.t)})`], [`Mọi ô p từ ${s.t}: so với rẻ[p − ${s.t}] + ${s.k + 1}. ${s.D[n] < Infinity ? `Hiện rẻ[${n}] = <b>${s.D[n]}</b>.` : ""}`, `Every p from ${s.t}: compare with cost[p − ${s.t}] + ${s.k + 1}. ${s.D[n] < Infinity ? `Now cost[${n}] = <b>${s.D[n]}</b>.` : ""}`], { coins: true, k: s.k, D: s.D, F, lines: [1, 2, 3] }); });
    end(W1, ["Khoảng 447 loại chuỗi × 100.000 ô: <b>45 triệu</b> phép so sánh.", "About 447 streak lengths × 100,000 cells: <b>45 million</b> comparisons."], ["Chia thời gian thành từng khối có <b>giá và giá trị</b>, bài lập lịch hóa ra bài đổi tiền.", "Cut time into blocks with a <b>price and a value</b>, and scheduling becomes coin change."], { P, lines: [4] });
    return { answer, steps, n };
  },

  draw(st, g, { n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.P) { const m = Math.min(W < 640 ? 10 : 18, st.P.length); note("pn", ["điểm mỗi ngày (·: nghỉ)", "points per day (·: day off)"]); for (let a = 0; a < st.P.length; a += m) cells("p" + a + "_", st.P.slice(a, a + m).map((v) => v || "·"), (v) => (v === "·" ? "-" : st.bad ? "red" : "g" + (v - 1) % 5), { idx: false, h: 34 }); const s = st.P.reduce((a, b) => a + b, 0); chips("t", [[`${st.P.length} ngày`, `${st.P.length} day${st.P.length === 1 ? "" : "s"}`], [`${s} điểm`, `${s} point${s === 1 ? "" : "s"}`]], (v, i) => (i ? "g2" : st.bad ? "red" : "g0")); }
    if (st.coins) { const ks = []; for (let k = 1; k * (k + 1) / 2 <= n; k++) ks.push(k); note("cn", ["các đồng xu: điểm (số ngày)", "the coins: points (days)"]); chips("c", ks.map((k) => [`${k * (k + 1) / 2} (${k + 1} ngày)`, `${k * (k + 1) / 2} (${k + 1} days)`]), (v, i) => (ks[i] === st.k ? "g1!" : ""), { size: 14 }); }
    if (st.D) { const m = W < 640 ? 9 : 13, rows = []; st.D.forEach((v, i) => { if (i % m === 0) rows.push([]); rows.at(-1).push(v === Infinity ? "" : String(v).replace("-", "−")); }); note("dn", ["số ngày ít nhất cho mỗi số điểm", "fewest days for each number of points"]); table("d", rows, (v, r, c) => { const p = r * m + c; return v === "" ? "-" : p === n ? "g2!" : st.F && st.F[p] === st.k ? "g1" : ""; }, { side: rows.map((_, r) => `${r * m}…`), sw: 30, h: 30, size: 15 }); }
    if (st.done) ans([`${answer} ngày`, `${answer} day${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
