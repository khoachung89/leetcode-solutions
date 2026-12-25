const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 811, Subdomain Visit Count. One visit counts for the domain and for every domain above it, which are exactly the endings after each dot. Add the visits to each ending in a hash table. Viewers play, pause, step or scrub, switch language, change speed and try random up to five invented domains.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["50 map.city.net", "20 art.city.net", "5 art.net", "8 city.org"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["9001 discuss.leetcode.com"]] },
    ex1: { name: ["Cùng một tên miền hai lần", "The same domain twice"], input: [["3 x.y", "4 x.y"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const T = ["net", "org"], M = ["ab", "cd", "ef"], n = r(1, 5); return [arr(n, () => `${r(1, 90)} ${r(0, 2) ? "pqr"[r(0, 2)] + "." : ""}${M[r(0, 2)]}.${T[r(0, 1)]}`)];
  },
  code: [
    ["đếm = bảng băm rỗng", "count = empty hash table"],
    ["với mỗi dòng \"số  tên miền\":", "for each entry \"number  domain\":"],
    ["    tách tên miền theo dấu chấm", "    split the domain at the dots"],
    ["    với mỗi chỗ bắt đầu i:     khóa = các phần từ i tới hết,     đếm[khóa] += số", "for each starting part i:     key = parts from i to the end,     count[key] += number"],
    ["trả về \"số  tên miền\" của mọi khóa", "return \"number  domain\" for every key"],
  ],

  record([E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = new Map(), S = [], P = E.map((e) => { const [a, d] = e.split(" "); return [+a, d.split(".")]; }); P.forEach(([v, q], k) => { const ks = q.map((_, i) => q.slice(i).join(".")); ks.forEach((x) => M.set(x, (M.get(x) || 0) + v)); if (E.length <= 8) S.push({ k, v, ks, c: [...M] }); }); const answer = [...M].map(([d, c]) => `${c} ${d}`), ND = [...M.keys()], par = ND.map((d) => (d.includes(".") ? ND.indexOf(d.slice(d.indexOf(".") + 1)) : -1)), kd = ND.map((_, i) => par.map((p, j) => (p === i ? j : -1)).filter((j) => j >= 0)), X = [], Dp = []; let lf = 0; const go = (i, d) => { Dp[i] = d; if (!kd[i].length) { X[i] = lf++; return; } kd[i].forEach((j) => go(j, d + 1)); X[i] = (X[kd[i][0]] + X[kd[i].at(-1)]) / 2; }; ND.forEach((_, i) => { if (par[i] < 0) go(i, 0); }); const lb = ND.map((d) => d.split(".")[0]), sm = E.length <= 6 && lf <= 6 && lb.every((x) => x.length <= 8) && Math.max(...M.values()) < 100000, tot = P.reduce((a, p) => a + p[0], 0), top = ND.filter((_, i) => par[i] < 0);
    push(0, ["Đếm lượt truy cập của mọi tên miền", "Count visits for every domain"], ["Mỗi dòng: số lượt và một tên miền. Một lượt vào a.b.c cũng tính cho tên miền cha <b>b.c</b> và <b>c</b>. Mỗi tên miền có tất cả bao nhiêu lượt?", "Each entry: a number of visits and a domain. A visit to a.b.c also counts for its parents <b>b.c</b> and <b>c</b>. How many visits does each domain have in all?"], { k: 0 });
    push(0, [`Có ${num(M.size)} tên miền trong kết quả`, `${numE(M.size)} domain${es(M.size)} in the result`], [`Chẳng hạn <b>${top[0]}</b> có ${num(M.get(top[0]))} lượt.`, `For example <b>${top[0]}</b> has ${numE(M.get(top[0]))} visit${es(M.get(top[0]))}.`], { k: E.length, c: [...M] });
    push(1, ["Chỉ đếm tên miền đầy đủ?", "Count only the full domains?"], [`Thì mất hết các tên miền cha. Còn tìm chuỗi "có chứa" thì dễ nhầm: <b>art.net</b> và <b>art.city.net</b> cùng có chữ art nhưng là <b>hai nơi khác nhau</b>.`, `Then all the parents are missing. And searching for names that "contain" a word goes wrong: <b>art.net</b> and <b>art.city.net</b> both say art but are <b>different places</b>.`], { k: 0 });
    push(2, ["Tên miền cha là phần đuôi", "A parent is an ending"], ["Bỏ dần từng phần ở đầu: a.b.c → b.c → c. Mỗi phần đuôi là <b>một khóa</b> trong bảng băm. Mỗi dòng chỉ sinh ra tối đa 3 khóa.", "Drop the parts in front one by one: a.b.c → b.c → c. Each ending is <b>one key</b> of the hash table. An entry makes at most 3 keys."], { k: 0, lines: [0] });
    if (sm) S.forEach((t) => push(2, [`${E[t.k]}`, `${E[t.k]}`], [`Cộng ${num(t.v)} vào ${t.ks.map((x) => `<b>${x}</b>`).join(", ")}.`, `Add ${numE(t.v)} to ${t.ks.map((x) => `<b>${x}</b>`).join(", ")}.`], { k: t.k + 1, cur: t.k, c: t.c, h: t.ks, lines: [1, 2, 3] })); else push(2, ["Làm lần lượt từng dòng", "Go through the entries"], [`${num(E.length)} dòng, ${num(tot)} lượt.`, `${numE(E.length)} entries, ${numE(tot)} visits.`], { k: 0, lines: [1, 2, 3] });
    end([sm ? `${answer.map((x) => `<b>${x}</b>`).join(", ")}.` : `<b>${num(M.size)}</b> tên miền.`, sm ? `${answer.map((x) => `<b>${x}</b>`).join(", ")}.` : `<b>${numE(M.size)}</b> domains.`], ["Đọc mỗi tên miền một số lần cố định: <b>O(tổng độ dài)</b>.", "Each domain is read a fixed number of times: <b>O(total length)</b>."], ["Gom nhóm và cộng dồn: hỏi <b>mỗi dòng đóng góp vào những khóa nào</b>, phần còn lại để bảng băm lo.", "Grouping and summing: ask <b>which keys each entry adds to</b>, the hash table does the rest."], { k: E.length, c: [...M] });
    return { answer, steps, E: sm ? E : [], ND, par, X, Dp, lb, lf, sm, sz: M.size, answer };
  },

  draw(st, g, { E, ND, par, X, Dp, lb, lf, sm, sz }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều tên miền để vẽ)", "(too many domains to draw)"]); else { chips("e", E, (v, i) => (st.cur === i ? "g1!" : i < st.k ? "g2" : ""), { size: 12.5, h: 25 }); y += 10; const cw = Math.min(92, (W - 14) / lf), px = (i) => W / 2 + (X[i] - (lf - 1) / 2) * cw, y0 = y + 18, Y = (d) => y0 + d * 74, C = new Map(st.c || []), bw = Math.min(72, cw - 6), D = Math.max(...Dp) + 1; ND.forEach((d, i) => { if (par[i] >= 0) { const h = (st.h || []).includes(d); g.line("l" + i, px(i), Y(Dp[i]) - 14, px(par[i]), Y(Dp[par[i]]) + 14, { c: h ? "g1" : "soft", w: h ? 4 : 1.8 }); } }); ND.forEach((d, i) => { const h = (st.h || []).includes(d), on = C.has(d); g.box("n" + i, px(i), Y(Dp[i]), bw, 28, { t: (Dp[i] ? "" : ".") + lb[i], size: Math.max(11, Math.min(14, ((bw - 6) / (lb[i].length + 1)) * 1.75)), bold: true, r: 8, c: h ? "g1" : on ? "g2" : "soft", fill: on ? "tint" : "pane", on: h }); g.box("c" + i, px(i), Y(Dp[i]) + 24, Math.min(bw, 50), 18, { t: on ? String(C.get(d)) : "", size: 12.5, bold: true, r: 5, c: h ? "g1" : on ? "g2" : "line", fill: "pane" }); }); y = Y(D - 1) + 46; note("lg", ["ở dưới là con, tên đầy đủ đọc từ dưới lên", "children are below; read a full name upwards"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${sz} tên miền`, `${sz} domain${sz === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
