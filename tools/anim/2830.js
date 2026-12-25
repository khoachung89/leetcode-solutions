const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2830, Maximize the Profit as the Salesman. Walk the street and ask about the last house only: leave it unsold, or accept an offer that ends exactly there and add the best result before its start. Offers are drawn as bars over the houses. Viewers play, pause, step or scrub, switch language, change speed and try random short streets with a few offers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [[0, 1, 5], [1, 3, 7], [2, 4, 5], [3, 3, 2], [5, 6, 3], [4, 6, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, [[0, 0, 1], [0, 2, 2], [1, 3, 2]]] },
    ex1: { name: ["Một lời đề nghị lớn thắng tất cả", "One big offer wins"], input: [5, [[0, 0, 1], [0, 2, 10], [1, 3, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 8); return [n, arr(r(2, 6), () => { const s = r(0, n - 1); return [s, Math.min(n - 1, s + r(0, 3)), r(1, 9)]; })];
  },
  code: [
    ["gom các đề nghị theo nhà cuối", "group the offers by last house"],
    ["tốt[trước nhà 0] = 0", "best[before house 0] = 0"],
    ["với mỗi nhà i từ 0:", "for each house i from 0:"],
    ["    tốt[i] = tốt[i − 1]          (không bán nhà i)", "    best[i] = best[i − 1]          (house i unsold)"],
    ["    với mỗi đề nghị (đầu, i, vàng):   tốt[i] = max(tốt[i],   tốt[đầu − 1] + vàng)", "    for each offer (start, i, gold):   best[i] = max(best[i],   best[start − 1] + gold)"],
    ["trả về tốt[nhà cuối]", "return best[last house]"],
  ],

  record([n, F]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = F.length, sm = n <= 9 && m <= 7, by = Array.from({ length: n }, () => []), D = [0], P = [], T = []; F.forEach((f, i) => by[f[1]].push(i)); for (let i = 0; i < n; i++) { let b = D[i], p = -1; const C = []; for (const q of by[i]) { const v = D[F[q][0]] + F[q][2]; C.push([q, v]); if (v > b) { b = v; p = q; } } D.push(b); P.push(p); if (sm) T.push({ i, C, p, b }); } const answer = D[n], pk = []; for (let i = n - 1; i >= 0;) { if (P[i] >= 0) { pk.unshift(P[i]); i = F[P[i]][0] - 1; } else i--; } const gd = [], O = F.map((_, i) => i).sort((a, b) => F[b][2] - F[a][2] || a - b); if (m <= 200) for (const q of O) if (gd.every((z) => F[z][1] < F[q][0] || F[z][0] > F[q][1])) gd.push(q); const gs = gd.reduce((a, q) => a + F[q][2], 0);
    push(0, ["Bán nhà, mỗi nhà một người mua", "Sell houses, one buyer each"], ["Mỗi thanh là một người mua trọn <b>một đoạn nhà</b> với số vàng ghi trên đó. Các đoạn được nhận <b>không chồng nhau</b>.", "Each bar is a buyer for <b>a stretch of houses</b> at the gold shown. Accepted bars <b>must not overlap</b>."], {});
    push(0, [`Nhiều nhất ${num(answer)} vàng`, `At most ${numE(answer)} gold`], sm ? [`${pk.map((q) => F[q][2]).join(" + ")} = <b>${answer}</b>.`, `${pk.map((q) => F[q][2]).join(" + ")} = <b>${answer}</b>.`] : ["Chọn các đoạn rời nhau có tổng lớn nhất.", "Pick disjoint stretches of largest total."], { S: pk });
    push(1, ["Nhận người trả cao nhất trước?", "Take the highest payer first?"], gs < answer && m <= 200 ? [`Chỉ được <b>${num(gs)}</b>, kém ${num(answer)}: một đoạn đắt có thể chặn hai đoạn vừa.`, `That gives only <b>${numE(gs)}</b>, less than ${numE(answer)}: one dear stretch can block two medium ones.`] : ["Ở đây thì ổn, nhưng một đoạn đắt có thể <b>chặn hai đoạn vừa</b>.", "Fine here, but one dear stretch may <b>block two medium ones</b>."], { S: gd, bad: gs < answer });
    push(2, ["Nhà cuối cùng: bán hay không?", "The last house: sold or not?"], ["Không bán thì như chưa có nhà đó. Bán thì nằm trong một đoạn <b>kết thúc đúng tại đó</b>.", "Unsold: as if it were not there. Sold: inside a stretch that <b>ends exactly there</b>."], { lines: [0, 1] });
    T.forEach((t) => push(2, [`Tới nhà ${t.i}: ${t.b} vàng`, `Up to house ${t.i}: ${t.b} gold`], t.C.length ? [`${t.C.map(([q, v]) => `Nhận ${F[q][2]}: ${D[F[q][0]]} + ${F[q][2]} = ${v}`).join("; ")}. Không bán: ${D[t.i]}. Lấy <b>${t.b}</b>.`, `${t.C.map(([q, v]) => `Accept ${F[q][2]}: ${D[F[q][0]]} + ${F[q][2]} = ${v}`).join("; ")}. Unsold: ${D[t.i]}. Keep <b>${t.b}</b>.`] : [`Không đoạn nào kết thúc ở đây: giữ <b>${t.b}</b>.`, `No stretch ends here: keep <b>${t.b}</b>.`], { i: t.i, E: t.C.map((c) => c[0]), p: t.p, D: D.slice(1, t.i + 2), lines: t.C.length ? [2, 3, 4] : [2, 3] })); if (!sm) push(2, ["Đi qua từng nhà", "Go house by house"], ["Mỗi đề nghị được xét đúng một lần.", "Each offer is looked at once."], { lines: [2, 3, 4] });
    end([`Nhiều nhất <b>${num(answer)}</b> vàng.`, `At most <b>${numE(answer)}</b> gold.`], ["n nhà và m đề nghị: <b>O(n + m)</b>.", "n houses and m offers: <b>O(n + m)</b>."], ["Chọn các đoạn rời nhau có giá trị? <b>Gom theo điểm cuối</b> rồi đi từ trái sang.", "Choosing disjoint valued intervals? <b>Group by end</b> and sweep from the left."], { S: pk, D: D.slice(1), lines: [5] });
    return { answer, steps, n, F, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, F, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(phố quá dài để vẽ)", "(street too long to draw)"]); else { const c = Math.min(42, (W - 20) / n), x0 = (W - n * c) / 2, X = (i) => x0 + (i + 0.5) * c, h = 23; const y0 = y; F.forEach((f, q) => { const S = st.S && st.S.includes(q), E = st.E && st.E.includes(q), a = X(f[0]) - c / 2 + 3, b = X(f[1]) + c / 2 - 3; g.box("f" + q, (a + b) / 2, y0 + q * h + 11, b - a, h - 4, { t: String(f[2]), size: 13, bold: true, r: 6, ...look(st.S ? (S ? (st.bad ? "red!" : "g2!") : "-") : E ? (q === st.p ? "g2!" : "g1!") : st.i != null ? (f[1] < st.i ? "" : "-") : "g0") }); }); y = y0 + F.length * h + 6; for (let i = 0; i < n; i++) g.box("h" + i, X(i), y + 13, c - 4, 26, { t: String(i), size: 13, ...look(st.i === i ? "g1!" : "soft") }); y += 32; if (st.D) { note("dn", ["nhiều vàng nhất tới mỗi nhà:", "most gold up to each house:"], { size: 13 }); for (let i = 0; i < n; i++) { const v = st.D[i]; g.box("d" + i, X(i), y + 14, c - 4, 28, { t: v == null ? "" : String(v), size: 14, ...look(v == null ? "~" : i === st.i ? "g2!" : st.i != null && st.E.some((q) => F[q][0] - 1 === i) ? "g0!" : "") }); } y += 34; } }
    if (st.done) ans([`${out} vàng`, `${outE} gold`]);
    g.text("floor", 0, y, "");
  },
};
