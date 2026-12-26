const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 475, Heaters. Every house only cares about its nearest heater, and the house worst off decides the radius. Walk both sorted rows together and the heater finger never has to move back. Viewers play, pause, step or scrub, switch language, change speed and try random up to seven houses and three heaters on a line.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[13, 2, 9, 5, 14, 4], [11, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4], [1, 4]] },
    ex1: { name: ["Nhà ở xa lò duy nhất", "Far from the only heater"], input: [[1, 5], [2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [Array.from(new Set(arr(r(2, 7), () => r(1, 15)))), Array.from(new Set(arr(r(1, 3), () => r(1, 15))))];
  },
  code: [
    ["sắp xếp nhà và lò;     bán kính = 0, h = 0", "sort houses and heaters;     radius = 0, h = 0"],
    ["với mỗi nhà x, từ trái sang:", "for each house x, from the left:"],
    ["    khi lò h + 1 gần x không kém lò h:     h += 1", "    while heater h + 1 is no farther from x than heater h:     h += 1"],
    ["    bán kính = max(bán kính, |lò[h] − x|)", "    radius = max(radius, |heater[h] − x|)"],
    ["trả về bán kính", "return radius"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const X = [...A].sort((a, b) => a - b), H = [...B].sort((a, b) => a - b), n = X.length, m = H.length; let h = 0, answer = 0; const S = [], sm = n <= 8 && m <= 5 && Math.max(...X, ...H) <= 16 && new Set(X).size === n && new Set(H).size === m; X.forEach((x, i) => { const f = h; while (h + 1 < m && Math.abs(H[h + 1] - x) <= Math.abs(H[h] - x)) h++; const d = Math.abs(H[h] - x), w = d > answer; answer = Math.max(answer, d); if (sm) S.push({ i, h, mv: h - f, d, w, best: answer }); });
    push(0, ["Bán kính sưởi nhỏ nhất để nhà nào cũng ấm", "The smallest radius that warms every house"], ["Nhà và lò sưởi nằm trên một đường thẳng. Mọi lò dùng <b>chung một bán kính</b>.", "Houses and heaters stand on one line. All heaters share <b>the same radius</b>."], { k: 0 });
    push(0, [`Bán kính ${num(answer)}`, `Radius ${numE(answer)}`], ["Nhỏ hơn thì có nhà bị lạnh.", "Any smaller and some house stays cold."], { k: 0, cov: 1 });
    push(1, ["Thử bán kính 0, 1, 2, …?", "Try radius 0, 1, 2, …?"], [`Vị trí có thể tới <b>1 tỉ</b>, nên có khi phải thử cả tỉ lần. Còn so mỗi nhà với mọi lò thì là <b>900 triệu</b> phép so sánh.`, `Positions go up to <b>1 billion</b>, so that may take a billion tries. Comparing each house with every heater means <b>900 million</b> comparisons.`], { k: 0 });
    push(2, ["Mỗi nhà chỉ cần lò gần nhất", "Each house needs just its nearest heater"], ["Bán kính phải đủ cho <b>nhà thiệt thòi nhất</b>: đó là khoảng cách tới lò gần nhất, lớn nhất trong mọi nhà. <b>Sắp xếp</b> cả hai rồi đi từ trái sang.", "The radius must suit <b>the house worst off</b>: the largest of all distances to the nearest heater. <b>Sort</b> both and walk from the left."], { k: 0, h: 0, lines: [0] });
    if (sm) S.forEach((t) => push(2, [`Nhà ${X[t.i]}: lò gần nhất ở ${H[t.h]}, cách ${t.d}`, `House ${X[t.i]}: nearest heater at ${H[t.h]}, ${t.d} away`], [`${t.mv ? `Lò ${H[t.h]} gần hơn lò trước nên <b>tiến sang</b>, và không bao giờ phải lùi lại.` : t.h + 1 < m ? `Lò kế tiếp ở ${H[t.h + 1]} xa hơn, đứng yên.` : "Đây đã là lò cuối."} ${t.w ? `Bán kính lên <b>${t.best}</b>.` : `Bán kính vẫn ${t.best}.`}`, `${t.mv ? `The heater at ${H[t.h]} is nearer than the last one, so <b>move on</b>, never to come back.` : t.h + 1 < m ? `The next one at ${H[t.h + 1]} is farther, so stay.` : "This is the last heater."} ${t.w ? `The radius grows to <b>${t.best}</b>.` : `The radius stays ${t.best}.`}`], { k: t.i + 1, cur: t.i, h: t.h, best: t.best, w: t.w, lines: t.mv ? [1, 2, 3] : [1, 3] })); else push(2, ["Đi hết các nhà", "Walk past all the houses"], [`Bán kính lớn nhất cần là ${num(answer)}.`, `The largest distance needed is ${numE(answer)}.`], { k: 0, lines: [1, 2, 3] });
    end([`Bán kính nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest radius: <b>${numE(answer)}</b>.`], ["Sắp xếp <b>O(n log n + m log m)</b>, rồi đi một lượt O(n + m).", "Sorting <b>O(n log n + m log m)</b>, then one walk of O(n + m)."], ["“Nhỏ nhất mà đủ cho tất cả” thường là <b>số lớn nhất trong các nhu cầu riêng</b>.", "“Smallest that suits all” is often <b>the largest of the individual needs</b>."], { k: n, cov: 1 });
    return { answer, steps, X: sm ? X : [], H: sm ? H : [], S, n, sm, as: num(answer), answer };
  },

  draw(st, g, { X, H, S, n, sm, as, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(khoảng quá rộng để vẽ)", "(range too wide to draw)"]); else { const lo = Math.min(...X, ...H, 1), hi = Math.max(...X, ...H), u = Math.min(40, (W - 30) / Math.max(1, hi - lo)), x0 = (W - (hi - lo) * u) / 2, P = (v) => x0 + (v - lo) * u, y1 = y + 34, y2 = y1 + 62, ya = y2 + 30; if (st.cov) H.forEach((h, i) => { const a = Math.max(-0.45, 0), l = Math.max(4, P(h) - (answer + 0.4) * u), r = Math.min(W - 4, P(h) + (answer + 0.4) * u); g.box("cv" + i, (l + r) / 2, y1 + 26 + (H.length > 1 ? (i % 2) * 6 - 3 : 0), r - l, 104, { t: "", r: 12, c: "g1", fill: i % 2 ? "none" : "tint", layer: 0, dash: i % 2 === 1 }); }); g.line("ax", P(lo) - 8, ya - 10, P(hi) + 8, ya - 10, { c: "line", w: 1.5, layer: 0 }); for (let v = lo; v <= hi; v++) g.text("tk" + v, P(v), ya + 4, String(v), { size: 11.5, c: "soft" }); S.slice(0, st.cov ? 0 : st.k).forEach((t) => { const c = t.i === st.cur; g.line("l" + t.i, P(X[t.i]), y1 + 12, P(H[t.h]), y2 - 12, { c: c ? (st.w ? "red" : "g2") : "line", w: c ? 3 : 1.6 }); }); X.forEach((v, i) => { const c = i === st.cur; g.box("h" + i, P(v), y1, Math.min(20, u - 1), Math.min(20, u - 1), { t: "", r: 3, c: c ? "g2" : "g0", fill: c ? "solid" : "tint", on: c }); if (i < st.k && !st.cov) g.text("d" + i, P(v), y1 - 20, String(S[i].d), { size: 13, bold: c, c: c && st.w ? "red" : "ink" }); }); H.forEach((v, i) => g.box("s" + i, P(v), y2, 22, 22, { t: "", r: 11, c: "g1", fill: st.h === i ? "solid" : "tint", on: st.h === i })); y = ya + 26; note("lg", ["ô vuông: nhà, hình tròn: lò sưởi", "squares: houses, circles: heaters"], { size: 13, c: "soft" }); note("bs", st.best != null ? [`bán kính: ${st.best}`, `radius: ${st.best}`] : [" ", " "], { size: 15, bold: true }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
