const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1376, Time Needed to Inform All Employees. Branches spread the news side by side without slowing each other. An employee hears it after the sum of the times of all managers above, so the answer is the heaviest path from the head down. Viewers play, pause, step or scrub, switch language, change speed and try random small companies.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, 0, [-1, 0, 0, 1, 1, 2, 4, 4], [2, 3, 6, 0, 4, 0, 0, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [6, 2, [2, 2, -1, 2, 2, 2], [0, 0, 1, 0, 0, 0]] },
    ex1: { name: ["Một hàng dọc", "A single line"], input: [4, 0, [-1, 0, 1, 2], [1, 2, 3, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8), p = arr(n, () => 0).map((_, i) => (i ? r(Math.max(0, i - 3), i - 1) : -1)), t = arr(n, () => r(1, 9)); return [n, 0, p, t.map((v, i) => (p.includes(i) ? v : 0))];
  },
  code: [
    ["lập danh sách cấp dưới của từng người", "list the direct reports of everyone"],
    ["bắt đầu từ người đứng đầu,     nhận tin lúc 0", "start from the head,     who hears it at time 0"],
    ["lấy ra một người (nhận tin lúc t):     lớn nhất = max(lớn nhất, t)", "take someone (who heard it at t):     latest = max(latest, t)"],
    ["    mỗi cấp dưới nhận tin lúc t + phút báo tin của người này", "    each direct report hears it at t + this person's inform time"],
    ["trả về lớn nhất", "return latest"],
  ],

  record([n, h, P, F]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const K = Array.from({ length: n }, () => []); P.forEach((p, i) => { if (p >= 0) K[p].push(i); }); const at = Array(n).fill(0), od = [], q = [h]; while (q.length) { const u = q.shift(); od.push(u); for (const v of K[u]) { at[v] = at[u] + F[u]; q.push(v); } } const answer = Math.max(...at), la = at.indexOf(answer), path = []; for (let u = la; u >= 0; u = P[u]) path.unshift(u); const sum = F.reduce((a, b) => a + b, 0), ix = Array(n); od.forEach((u, i) => { ix[u] = i; }); const dp = Array(n).fill(0); od.forEach((u) => { if (P[u] >= 0) dp[u] = dp[P[u]] + 1; }); const lf = od.filter((u) => !K[u].length).length, sm = n <= 12 && lf <= 6 && Math.max(...dp) <= 5 && answer < 1000, bs = od.filter((u) => K[u].length);
    push(0, ["Bao lâu thì ai cũng biết tin?", "When has everyone heard the news?"], ["Mỗi quản lý mất một số phút để báo cho <b>mọi cấp dưới trực tiếp</b>. Rồi họ báo tiếp xuống dưới. Người cuối cùng nhận tin lúc nào?", "Each manager needs some minutes to tell <b>all direct reports</b>. They then pass it on. When does the last one hear it?"], { s: [h], tl: 1 });
    push(0, [`Sau ${num(answer)} phút`, `After ${numE(answer)} minute${es(answer)}`], sm && path.length > 1 ? [`Người nhận tin sau cùng: số ${la}.`, `The last to hear it is number ${la}.`] : ["Người đứng đầu biết ngay từ phút 0.", "The head knows it at minute 0."], { s: od, pa: path });
    push(1, ["Cộng hết thời gian báo tin?", "Add up all the times?"], sum !== answer ? [`Ra ${num(sum)}, quá nhiều. Các nhánh báo tin <b>cùng lúc</b>, nhánh này không phải đợi nhánh kia.`, `That gives ${numE(sum)}, too much. Branches spread the news <b>at the same time</b>; none waits for another.`] : ["Lần này đúng vì chỉ có một nhánh. Khi có nhiều nhánh, chúng báo tin <b>cùng lúc</b>.", "It works here with a single branch. With several, they spread the news <b>at the same time</b>."], { s: [h], tl: 1 });
    push(2, ["Mỗi người nhận tin lúc nào?", "When does each person hear it?"], ["Lúc cấp trên nhận tin, <b>cộng số phút</b> cấp trên cần để báo. Cứ mang giờ nhận tin đi xuống theo cây.", "When the manager heard it <b>plus the minutes</b> that manager needs. Carry the time down the tree."], { s: [h], tl: 1, lines: [0, 1] });
    if (sm) { const s = [h]; bs.forEach((u) => { s.push(...K[u]); push(2, [`Người ${u} báo xong lúc ${at[u]} + ${F[u]} = ${at[u] + F[u]}`, `Number ${u} is done at ${at[u]} + ${F[u]} = ${at[u] + F[u]}`], [K[u].length > 1 ? `Cả ${K[u].length} cấp dưới nhận tin <b>cùng lúc</b>.` : `Số ${K[u][0]} nhận tin lúc đó.`, K[u].length > 1 ? `All ${K[u].length} direct reports hear it <b>at once</b>.` : `Number ${K[u][0]} hears it then.`], { s: [...s], u, nw: K[u], tl: 1, lines: [2, 3] }); }); } else push(2, ["Đi từ trên xuống", "Go from the top down"], ["Mỗi người một lần.", "Each person once."], { s: [h], tl: 1, lines: [2, 3] });
    end([`<b>${num(answer)}</b> phút.`, `<b>${numE(answer)}</b> minute${es(answer)}.`], ["Mỗi người thăm một lần: <b>O(n)</b>.", "Each person visited once: <b>O(n)</b>."], ["Việc chạy song song thì lấy <b>đường dài nhất</b>, không cộng hết.", "For work done in parallel take the <b>longest path</b>, not the sum."], { s: od, pa: path, lines: [4] });
    return { answer, steps, PT: sm ? P : [], F: sm ? F : [], at: sm ? at : [], K: sm ? K.map((k) => k.length) : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { PT, F, at, K, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(công ty quá lớn để vẽ)", "(company too large to draw)"]); else { const has = new Set(st.s), pa = new Set(st.pa || []); tree("t", PT, (i) => (pa.has(i) ? "g2!" : st.u === i ? "g1!" : (st.nw || []).includes(i) ? "g3!" : has.has(i) ? "g0" : "line"), { dy: 62, t: (i) => String(i), sub: (i) => (has.has(i) ? g.t(["phút ", "min "]) + at[i] : ""), subc: (i) => (pa.has(i) ? "g2" : "soft"), e: (i) => (pa.has(i) && PT[i] >= 0 ? "g2" : null) }); y += 4; chips("f", F.map((f, i) => [i, f]).filter(([i]) => K[i]).map(([i, f]) => g.t([`${i} báo: ${f} phút`, `${i} tells: ${f} min`])), (v, j) => { const i = F.map((f, k) => k).filter((k) => K[k])[j]; return st.u === i ? "g1!" : pa.has(i) && K[i] && !(at[i] === Math.max(...at)) ? "g2" : ""; }, { size: 13.5, h: 26 }); }
    if (st.done) ans([`${out} phút`, `${outE} min`]);
    g.text("floor", 0, y, "");
  },
};
