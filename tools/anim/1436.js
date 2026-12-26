const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1436, Destination City. The destination is the only city with no road leaving it. Put every starting city in a set, then find the arrival that is not in it. Viewers play, pause, step or scrub, switch language, change speed and try random routes of 3 to 5 roads.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["Hue", "Da Nang"], ["Ha Noi", "Hue"], ["Sai Gon", "Can Tho"], ["Da Nang", "Sai Gon"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["London", "New York"], ["New York", "Lima"], ["Lima", "Sao Paulo"]]] },
    ex1: { name: ["Chỉ một đường", "A single road"], input: [[["A", "Z"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const C = ["Hue", "Lima", "Rome", "Oslo", "Paris", "Tokyo", "Cairo", "Seoul", "Dubai"]; for (let i = C.length - 1; i > 0; i--) { const j = r(0, i); [C[i], C[j]] = [C[j], C[i]]; } const n = r(3, 5), P = arr(n, (i) => [C[i], C[i + 1]]); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [P[i], P[j]] = [P[j], P[i]]; } return [P];
  },
  code: [
    "starts = {a for a, b in paths}",
    "for a, b in paths:",
    "    if b not in starts:",
    "        return b",
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, G = new Set(P.map((p) => p[0])), k = P.findIndex((p) => !G.has(p[1])), answer = P[k][1], toy = n <= 6;
    // Independent check: follow the roads from the first one.
    { let c = P[0][0]; for (let i = 0; i <= n; i++) { const e = P.find((p) => p[0] === c); if (!e) break; c = e[1]; } if (c !== answer) throw new Error("differs from following the roads"); }
    const last = P[n - 1][1], bad = last !== answer;
    push(0, ["Đi mãi thì dừng ở đâu?", "Where does the trip end?"], ["Các đường một chiều nối thành <b>một tuyến thẳng</b>, nhưng được cho <b>lộn xộn</b>. Tìm thành phố cuối.", "One-way roads form <b>a single line</b>, but they come in <b>no particular order</b>. Find the last city."], { S: [] });
    push(0, [`Điểm cuối: ${answer}`, `The end: ${answer}`], ["Không có đường nào <b>đi ra</b> từ đó.", "No road <b>leaves</b> it."], { S: [], hit: k });
    push(1, ["Lấy đích của đường cuối danh sách?", "Take the end of the last road listed?"], bad ? [`Ra <b>${last}</b>, sai: từ ${last} vẫn còn đường đi tiếp. Danh sách không theo thứ tự.`, `It gives <b>${last}</b>, wrong: a road still leaves ${last}. The list is not in order.`] : ["Ở đây tình cờ đúng, vì danh sách tình cờ theo thứ tự. Đảo các đường đi là <b>hỏng</b>.", "It happens to work here, because the list happens to be in order. Shuffle the roads and it <b>fails</b>."], bad ? { S: [], bad: n - 1 } : { S: [] });
    push(1, ["Điểm cuối không bao giờ là điểm đi", "The end is never a starting point"], ["Mọi thành phố khác đều có <b>một đường đi ra</b>. Gom hết điểm đi vào một tập, rồi tìm điểm đến <b>không có trong tập</b>.", "Every other city has <b>a road going out</b>. Put all starting points in a set, then find the arrival <b>not in the set</b>."], { S: [] });
    if (toy) { P.forEach((p, i) => push(2, [`Thêm ${p[0]} vào tập`, `Add ${p[0]} to the set`], [i + 1 < n ? "Đây là một điểm đi." : "Đã gom đủ mọi điểm đi.", i + 1 < n ? "It is a starting point." : "All starting points are in."], { S: P.slice(0, i + 1).map((q) => q[0]), a: i, lines: [0] }));
      for (let i = 0; i <= k; i++) push(2, i < k ? [`${P[i][1]} có trong tập`, `${P[i][1]} is in the set`] : [`${P[i][1]} không có trong tập`, `${P[i][1]} is not in the set`], i < k ? ["Còn đường đi tiếp nên chưa phải điểm cuối.", "A road leaves it, so it is not the end."] : ["Không đường nào đi ra: <b>đây là điểm cuối</b>.", "No road leaves it: <b>this is the end</b>."], { S: P.map((q) => q[0]), b: i, hit: i === k ? k : undefined, look: P[i][1], lines: i < k ? [1, 2] : [1, 2, 3] }); }
    else push(2, ["Gom điểm đi, rồi dò điểm đến", "Gather starts, then test arrivals"], [`${num(n)} đường.`, `${numE(n)} roads.`], { S: [], lines: [0, 1, 2, 3] });
    end([`<b>${answer}</b>.`, `<b>${answer}</b>.`], ["Hai lượt qua danh sách, tra tập mất O(1): <b>O(n)</b> thời gian và bộ nhớ.", "Two passes, with O(1) set lookups: <b>O(n)</b> time and memory."], ["Hỏi “cái này <b>đã từng xuất hiện</b> chưa?” nhiều lần? Dùng tập băm. Bài 997 cũng tìm người không có mũi tên đi ra.", "Asking “has this <b>appeared before</b>?” again and again? Use a hash set. Problem 997 also looks for someone with no arrow going out."], { S: P.map((q) => q[0]), hit: k });
    return { answer, steps, P, n, toy };
  },

  draw(st, g, { P, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(nhiều đường quá, không vẽ)", "(too many roads to draw)"]); else {
      const w = Math.min(120, (W - 60) / 2), xa = W / 2 - w / 2 - 22, xb = W / 2 + w / 2 + 22, h = 38;
      g.text("ha", xa, y + 9, ["điểm đi", "from"], { size: 13 }); g.text("hb", xb, y + 9, ["điểm đến", "to"], { size: 13 }); y += 20;
      P.forEach(([a, b], i) => { const Y = y + 18 + i * h, fit = (t) => Math.min(16, (w - 10) / t.length * 1.75); g.box("a" + i, xa, Y, w, h - 8, { t: a, size: fit(a), bold: true, r: 7, ...look(i === st.a ? "g1#" : "g0") }); g.box("b" + i, xb, Y, w, h - 8, { t: b, size: fit(b), bold: true, r: 7, ...look(i === st.hit ? "g2#" : i === st.bad ? "red#" : i === st.b ? "g1#" : "g0") }); g.line("e" + i, xa + w / 2 + 3, Y, xb - w / 2 - 3, Y, { c: "soft", w: 2, arrow: true }); });
      y += n * h + 6;
      if (st.S.length) { note("sl", ["tập các điểm đi", "set of starting points"], { size: 13 }); chips("s", st.S, (v, i) => (v === st.look || i === st.a ? "g1#" : "g3"), { size: 13.5, h: 28 }); } else y += 60;
    }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
