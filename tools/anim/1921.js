const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1921, Eliminate Maximum Number of Monsters. Distance and speed only matter through the arrival time. Shoot in order of arrival, and compare how many should have arrived by minute t with the t shots already fired. Viewers play, pause, step or scrub, switch language, change speed and try random monsters with distances and speeds.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 8, 6, 4, 9], [1, 4, 3, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 3], [1, 1, 1, 1]] },
    ex1: { name: ["Hạ được tất cả", "All of them fall"], input: [[1, 3, 4], [1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6); return [arr(n, () => r(1, 12)), arr(n, () => r(1, 4))];
  },
  code: [
    ["với mỗi quái vật:     t = ⌈khoảng cách / tốc độ⌉,     tới[t] + 1", "for each monster:     t = ⌈distance / speed⌉,     arrive[t] + 1"],
    ["đã tới = 0", "arrived = 0"],
    ["với phút t = 0, 1, …, n − 1:", "for minute t = 0, 1, …, n − 1:"],
    ["    đã tới + tới[t]", "    arrived + arrive[t]"],
    ["    đã tới > t:     trả về t          (mới bắn t phát, không kịp)", "    arrived > t:     return t          (only t shots so far, too late)"],
    ["trả về n", "return n"],
  ],

  record([D, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = D.length, A = D.map((d, i) => Math.ceil(d / V[i])), O = A.map((_, i) => i).sort((a, b) => A[a] - A[b]); let answer = n; for (let t = 0; t < n; t++) if (A[O[t]] <= t) { answer = t; break; } const sm = n <= 7 && Math.max(...D) <= 40, N = D.map((_, i) => i).sort((a, b) => D[a] - D[b]); let nk = n; for (let t = 0; t < n; t++) if (N.slice(t).some((i) => A[i] <= t)) { nk = t; break; } const L = N.slice(nk).filter((i) => A[i] <= nk);
    push(0, ["Mỗi phút bắn hạ một con", "One shot each minute"], ["Quái vật chạy về thành phố với tốc độ riêng. Phát đầu ở phút 0, mỗi phút một phát. Có con <b>chạm thành phố</b> là thua. Hạ được nhiều nhất mấy con?", "Monsters run at the city, each at its own speed. One shot a minute, the first at minute 0. If one <b>reaches the city</b>, we lose. How many can we take down?"], { t: 0, k: [] });
    push(0, [`Hạ được ${num(answer)} con`, `${numE(answer)} can be taken down`], answer === n ? ["Kịp hạ tất cả.", "All of them in time."] : [`Tới phút ${num(answer)} thì có con đã vào thành phố.`, `At minute ${numE(answer)} one has reached the city.`], { t: answer === n ? n - 1 : answer, k: sm ? O.slice(0, answer) : [], ar: true });
    push(1, ["Bắn con gần nhất trước?", "Shoot the nearest first?"], nk < answer ? [`Chỉ hạ được <b>${num(nk)}</b> con: con ở xa mà <b>chạy nhanh</b> đã tới trước.`, `Only <b>${numE(nk)}</b>: a far one that <b>runs fast</b> gets there first.`] : ["Ở đây vẫn đúng, nhưng con ở xa mà <b>chạy nhanh</b> có thể tới trước.", "It works here, but a far one that <b>runs fast</b> may arrive first."], { t: Math.min(nk, n - 1), k: sm ? N.slice(0, nk) : [], red: nk < answer ? L : [] });
    push(2, ["Gộp thành một số: giờ tới nơi", "One number instead: arrival time"], [`⌈khoảng cách / tốc độ⌉ phút. Nên bắn theo <b>thứ tự tới nơi</b>: đổi chỗ hai phát không bao giờ lợi hơn.`, "⌈distance / speed⌉ minutes. Shoot in <b>order of arrival</b>: swapping two shots never helps."], { t: 0, k: [], ar: true, lines: [0, 1] });
    if (sm) for (let t = 0; t <= Math.min(answer, n - 1); t++) { const c = A.filter((a) => a <= t).length, lose = c > t; push(2, lose ? [`Phút ${t}: không kịp`, `Minute ${t}: too late`] : [`Phút ${t}: bắn con ${O[t] + 1}`, `Minute ${t}: shoot number ${O[t] + 1}`], lose ? [`Có <b>${c}</b> con tới nơi trong ${t} phút, mà mới bắn ${t} phát.`, `<b>${c}</b> arrive within ${t} minute${es(t)}, but only ${t} shot${es(t)} ${t === 1 ? "has" : "have"} been fired.`] : [`Tới lúc này chỉ ${c} con phải bị hạ, đã hạ ${t}. Bắn con <b>tới sớm nhất</b> còn lại (phút ${A[O[t]]}).`, `By now ${c} must be down, and ${t} ${t === 1 ? "is" : "are"}. Shoot the <b>earliest</b> one left (minute ${A[O[t]]}).`], { t, k: O.slice(0, t), sh: lose ? null : O[t], red: lose ? O.slice(t).filter((i) => A[i] <= t) : [], ar: true, lines: lose ? [3, 4] : [2, 3] }); } else push(2, ["Đếm theo từng phút", "Count minute by minute"], ["Không cần sắp xếp.", "No sorting needed."], { lines: [2, 3, 4] });
    end([`Hạ được nhiều nhất <b>${num(answer)}</b> con.`, `At most <b>${numE(answer)}</b> can be taken down.`], ["Đếm số con tới ở mỗi phút, không cần sắp xếp: <b>O(n)</b>.", "Count arrivals per minute, no sorting: <b>O(n)</b>."], ["Nhiều việc, mỗi việc một hạn chót? Làm theo <b>hạn chót sớm nhất</b>.", "Many jobs with deadlines? Do <b>the earliest deadline</b> first."], { t: answer === n ? n - 1 : answer, k: sm ? O.slice(0, answer) : [], ar: true, lines: [answer === n ? 5 : 4] });
    return { answer, steps, D: sm ? D : [], V: sm ? V : [], A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { D, V, A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều quái vật để vẽ)", "(too many monsters to draw)"]); else { const mx = Math.max(...D), x0 = 34, x1 = W - 78, X = (d) => x0 + 24 + (d / mx) * (x1 - x0 - 24), rh = 36, y0 = y + 26; g.box("city", x0 - 14, y0 + (n * rh) / 2 - 6, 24, n * rh, { t: "", r: 4, c: "g3", fill: "tint" }); g.text("ct", 30, y0 - 18, ["thành phố", "city"], { size: 13, c: "g3" }); g.text("ah", W - 34, y0 - 18, st.ar ? ["tới phút", "arrives"] : ["tốc độ", "speed"], { size: 13, c: "soft" }); D.forEach((d, i) => { const yy = y0 + (i + 0.5) * rh - 6, dead = st.k.includes(i), p = Math.max(0, d - V[i] * st.t), x = dead ? X(Math.max(0, d - V[i] * st.k.indexOf(i))) : X(p), red = st.red && st.red.includes(i), sh = st.sh === i; g.line("t" + i, x0, yy, X(mx) + 10, yy, { c: "line", w: 1.4 }); if (!dead && p < d) g.line("r" + i, X(d), yy, x + 13, yy, { c: "soft", w: 2.4, dash: true }); g.box("m" + i, x, yy, 26, 26, { t: dead ? "✗" : String(i + 1), size: 15, bold: true, r: 13, c: dead ? "soft" : red ? "red" : sh ? "g1" : "g0", fill: dead ? "pane" : red || sh ? "solid" : "tint" }); g.text("a" + i, W - 34, yy, String(st.ar ? A[i] : V[i]), { size: 16, bold: true, c: dead ? "soft" : red ? "red" : "ink" }); }); y = y0 + n * rh + 2; if (!st.done) chips("c", [[`phút ${st.t}`, `minute ${st.t}`], [`đã hạ: ${st.k.length}`, `down: ${st.k.length}`]], (v, i) => (i ? "g2" : "g1"), { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
