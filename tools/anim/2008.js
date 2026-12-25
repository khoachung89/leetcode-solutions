const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2008, Maximum Earnings From Taxi. Let best[p] be the most money once the taxi has reached point p. Either nobody gets off at p, or one passenger does, who was picked up at the start of that ride with the best money for that point. Viewers play, pause, step or scrub, switch language, change speed and try random short roads and rides.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [9, [[1, 4, 2], [3, 6, 4], [2, 8, 3], [4, 6, 1], [6, 9, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, [[2, 5, 4], [1, 5, 1]]] },
    ex1: { name: ["Nối ngay tại điểm trả", "Chaining at a drop-off"], input: [10, [[1, 10, 1], [1, 5, 3], [5, 10, 3]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 11); return [n, arr(r(1, 6), () => { const a = r(1, n - 1); return [a, r(a + 1, n), r(1, 5)]; })];
  },
  code: [
    ["gom các chuyến theo điểm trả,     tốt[0] = tốt[1] = 0", "group the rides by drop-off,     best[0] = best[1] = 0"],
    ["với p = 1 … n:", "for p = 1 … n:"],
    ["    tốt[p] = tốt[p − 1]          (không ai xuống ở đây)", "    best[p] = best[p − 1]          (nobody gets off here)"],
    ["    với mỗi chuyến (s, p, boa):     tốt[p] = max(tốt[p],   tốt[s] + p − s + boa)", "    for each ride (s, p, tip):     best[p] = max(best[p],   best[s] + p − s + tip)"],
    ["trả về tốt[n]", "return best[n]"],
  ],

  record([n, R]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const E = Array.from({ length: n + 1 }, () => []); R.forEach(([a, b, t], i) => E[b].push([a, b - a + t, i])); const D = Array(n + 1).fill(0), F = Array(n + 1).fill(-1); for (let p = 1; p <= n; p++) { D[p] = D[p - 1]; for (const [a, v, i] of E[p]) if (D[a] + v > D[p]) { D[p] = D[a] + v; F[p] = i; } } const answer = D[n], pick = []; for (let p = n; p > 0;) { if (F[p] >= 0) { pick.push(F[p]); p = R[F[p]][0]; } else p--; } pick.reverse(); const W0 = R.map(([a, b, t]) => b - a + t), sm = n <= 12 && R.length <= 7 && answer <= 9999; const od = R.map((_, i) => i).sort((a, b) => W0[b] - W0[a]), gr = []; for (const i of od.slice(0, 2000)) if (gr.every((j) => R[i][0] >= R[j][1] || R[i][1] <= R[j][0])) gr.push(i); const gv = gr.reduce((a, i) => a + W0[i], 0), gb = R.length <= 2000 && gv < answer;
    push(0, ["Taxi chọn khách", "The taxi picks its passengers"], [`Xe chạy một chiều từ điểm 1 tới ${num(n)}, mỗi lúc một khách. Mỗi chuyến trả <b>quãng đường + tiền boa</b> (số trên thanh). Kiếm nhiều nhất bao nhiêu?`, `It drives one way from point 1 to ${numE(n)} with one passenger at a time. A ride pays <b>distance + tip</b> (the number on its bar). How much can it earn?`], {});
    push(0, [`Nhiều nhất ${num(answer)}`, `At most ${numE(answer)}`], [pick.length <= 6 ? `${pick.map((i) => num(W0[i])).join(" + ")} = ${num(answer)}. Trả khách xong đón được khách khác ngay tại đó.` : `Chọn ${num(pick.length)} chuyến.`, pick.length <= 6 ? `${pick.map((i) => numE(W0[i])).join(" + ")} = ${numE(answer)}. A new ride may start right where one ends.` : `With ${numE(pick.length)} rides.`], { pick });
    push(1, ["Lấy chuyến nhiều tiền nhất trước?", "Take the best-paid ride first?"], gb ? [`Được <b>${num(gv)}</b> thôi. Một chuyến dài chiếm chỗ của nhiều chuyến ngắn cộng lại nhiều tiền hơn.`, `That earns only <b>${numE(gv)}</b>. One long ride blocks several short ones worth more together.`] : ["Lần này đúng, nhưng một chuyến dài có thể <b>chiếm chỗ</b> của nhiều chuyến ngắn đáng tiền hơn.", "Right this time, but one long ride may <b>block</b> several short ones worth more."], { pick: gb ? gr : [], bad: true });
    push(2, ["Tiền nhiều nhất khi tới mỗi điểm", "The most money at every point"], ["tốt[p] chỉ phụ thuộc vào <b>những điểm trước p</b>. Tính lần lượt từ trái sang.", "best[p] depends only on <b>points before p</b>. Go from left to right."], { k: 1, lines: [0] });
    if (sm) for (let p = 2; p <= n; p++) { const c = E[p]; push(2, [`Điểm ${p}: tốt[${p}] = ${D[p]}`, `Point ${p}: best[${p}] = ${D[p]}`], !c.length ? ["Không ai xuống ở đây: giữ nguyên.", "Nobody gets off here: keep the value."] : [`Không ai xuống: ${D[p - 1]}. ${c.map(([a, v]) => `Đón từ ${a}: ${D[a]} + ${v} = ${D[a] + v}`).join(". ")}.`, `Nobody off: ${D[p - 1]}. ${c.map(([a, v]) => `From ${a}: ${D[a]} + ${v} = ${D[a] + v}`).join(". ")}.`], { k: p, p, c: c.map((q) => q[2]), w: F[p], lines: c.length ? [1, 2, 3] : [1, 2] }); } else push(2, ["Mỗi chuyến xét đúng một lần", "Each ride is looked at once"], ["Tại điểm trả của nó.", "At its drop-off point."], { lines: [1, 2, 3] });
    end([`Kiếm được nhiều nhất <b>${num(answer)}</b>.`, `It earns at most <b>${numE(answer)}</b>.`], ["n điểm và m chuyến: <b>O(n + m)</b>.", "n points and m rides: <b>O(n + m)</b>."], ["Chọn các đoạn không chồng nhau có giá trị? <b>Quy hoạch động theo điểm cuối</b>.", "Choosing valued non-overlapping intervals? <b>Dynamic programming by end point</b>."], { k: n, pick, lines: [4] });
    return { answer, steps, n, R: sm ? R : [], W0, D, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, R, W0, D, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đường quá dài để vẽ)", "(road too long to draw)"]); else { const s = Math.min(50, (W - 26) / n), X = (p) => W / 2 + (p - (n + 1) / 2) * s, rh = 29, y0 = y + 4; const ord = R.map((_, i) => i).sort((a, b) => R[a][0] - R[b][0] || R[a][1] - R[b][1]), rows = [], rw = Array(R.length); ord.forEach((i) => { let q = rows.findIndex((e) => e <= R[i][0]); if (q < 0) { q = rows.length; rows.push(0); } rows[q] = R[i][1]; rw[i] = q; }); R.forEach(([a, b], i) => { const p = st.pick && st.pick.includes(i), c = st.c && st.c.includes(i), w = st.w === i; g.box("r" + i, (X(a) + X(b)) / 2, y0 + 14 + rw[i] * rh, (b - a) * s - 4, 24, { t: String(W0[i]), size: 14, bold: true, r: 5, c: p ? (st.bad ? "red" : "g2") : w ? "g2" : c ? "g1" : "g0", fill: p || w ? "solid" : c ? "tint" : "pane", on: !!c && !w }); }); const ya = y0 + rows.length * rh + 18; g.line("ax", X(1), ya, X(n), ya, { c: "soft", w: 3 }); for (let p = 1; p <= n; p++) { const cur = st.p === p; g.box("p" + p, X(p), ya, Math.min(24, s - 3), Math.min(24, s - 3), { t: String(p), size: Math.min(13, s - 13 > 10 ? 13 : 11), bold: true, r: 12, c: cur ? "g3" : "line", fill: cur ? "solid" : "pane" }); } y = ya + 20; if (st.k) { note("dn", ["tốt[p]: tiền nhiều nhất khi tới p", "best[p]: the most money at p"], { size: 12.5 }); for (let p = 1; p <= n; p++) { const on = p <= st.k, src = st.c && st.c.some((i) => R[i][0] === p) || (st.p && p === st.p - 1); g.box("d" + p, X(p), y + 15, s - 3, 28, { t: on ? String(D[p]) : "", size: s < 30 ? 12 : 15, bold: true, r: 5, c: st.p === p ? "g2" : on ? (src ? "g1" : "g2") : "line", fill: st.p === p ? "solid" : on ? "tint" : "none", dash: !on, on: !!src && on }); } y += 36; } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
