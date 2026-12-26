const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1636, Sort Array by Increasing Frequency. Sort by two keys at once: the count, rising, then the value, falling. Negating the value turns both into rising order. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 8 numbers from −3 to 5.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 1, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 2, 2, 3]] },
    ex1: { name: ["Mỗi số một lần", "Each number once"], input: [[-100, 100, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(-3, 5))];
  },
  code: [
    "freq = Counter(nums)",
    "return sorted(nums, key=lambda x: (freq[x], -x))",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, F = new Map(); A.forEach((x) => F.set(x, (F.get(x) || 0) + 1)); const O = A.map((_, i) => i).sort((a, b) => F.get(A[a]) - F.get(A[b]) || A[b] - A[a] || a - b), answer = O.map((i) => A[i]), G = [...F.keys()].sort((a, b) => F.get(a) - F.get(b) || b - a), toy = n <= 10, M = (v) => String(v).replace("-", "−");
    if (G.flatMap((v) => Array(F.get(v)).fill(v)).join() !== answer.join()) throw new Error("differs from listing the groups");
    const up = [...A].sort((a, b) => F.get(a) - F.get(b) || a - b), bad = up.join() !== answer.join(), J = (L) => L.slice(0, 9).map(M).join(", ") + (L.length > 9 ? ", …" : ""), FR = G.map((v) => [v, F.get(v)]), first = [...F.keys()].map((v) => [v, F.get(v)]);
    push(0, ["Số hiếm đứng trước", "Rarer numbers come first"], ["Số nào xuất hiện <b>ít lần hơn</b> thì đứng trước. Bằng số lần thì số <b>lớn hơn</b> đứng trước.", "A number that appears <b>less often</b> goes first. On a tie, the <b>larger</b> number goes first."], {});
    push(0, ["Kết quả", "The result"], [`${J(answer)}.`, `${J(answer)}.`], { sorted: n, F: FR });
    push(1, ["Chỉ sắp theo số lần?", "Sort by count only?"], bad ? [`Chưa đủ. Bằng số lần mà xếp số nhỏ trước thì ra <b>${J(up)}</b>, sai luật.`, `Not enough. Putting the smaller number first on a tie gives <b>${J(up)}</b>, which breaks the rule.`] : ["Ở đây không sao, nhưng khi hai số có cùng số lần thì phải xếp <b>số lớn trước</b>.", "It does no harm here, but when two numbers tie on count the <b>larger goes first</b>."], bad ? { up, red: true } : {});
    push(1, ["Hai khóa: số lần, rồi trừ giá trị", "Two keys: the count, then minus the value"], ["Khóa <b>(số lần, −giá trị)</b>, xếp tăng dần. Dấu trừ làm số lớn thành <b>nhỏ hơn</b>, nên nó đứng trước.", "Use the key <b>(count, −value)</b> in rising order. The minus makes a larger number <b>smaller</b>, so it goes first."]);
    if (toy) { push(2, ["Đếm số lần xuất hiện", "Count the appearances"], [`Có ${num(G.length)} giá trị khác nhau.`, `There are ${numE(G.length)} different value${es(G.length)}.`], { F: first, lines: [0] }); push(2, ["Xếp các giá trị theo khóa", "Order the values by key"], ["Ít lần trước, bằng nhau thì số lớn trước.", "Lower count first, larger value on a tie."], { F: FR, lines: [1] });
      let k = 0; G.forEach((v, i) => { const c = F.get(v), t = i && F.get(G[i - 1]) === c; k += c; push(2, [`Đặt ${M(v)} (${num(c)} lần)`, `Place ${M(v)} (${c === 1 ? "once" : numE(c) + " times"})`], t ? [`Cùng ${num(c)} lần với ${M(G[i - 1])}, nhưng nhỏ hơn nên đứng sau.`, `Same count as ${M(G[i - 1])} but smaller, so it comes after.`] : [i ? "Nhiều lần hơn các số trước." : "Khóa nhỏ nhất.", i ? "More frequent than those before." : "It has the smallest key."], { F: FR, sorted: k, v, lines: [1] }); }); }
    else push(2, ["Đếm rồi sắp xếp", "Count, then sort"], [`${num(n)} số.`, `${numE(n)} numbers.`], { lines: [0, 1] });
    end([`${J(answer)}.`, `${J(answer)}.`], ["Đếm O(n), sắp xếp <b>O(n log n)</b>.", "Counting is O(n), sorting <b>O(n log n)</b>."], ["Nhiều tiêu chí? Dùng <b>khóa ghép</b>, đổi dấu tiêu chí nào cần xếp giảm. Bài 451 và 347 cũng xếp theo số lần.", "Several criteria? Use a <b>compound key</b> and negate the one that must fall. Problems 451 and 347 also order by count."], { sorted: n, F: FR });
    return { answer, steps, A, O, G, n, toy };
  },

  draw(st, g, { A, O, G, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
      const col = ["g0", "g4", "g3", "g1", "g2"], K = (v) => col[G.indexOf(v) % 5], M = (v) => String(v).replace("-", "−"), c = Math.min(48, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, Y0 = y + 20, Y1 = y + 78, s = st.sorted || 0, sz = Math.min(18, c * .4);
      A.forEach((v, i) => { const k = O.indexOf(i), placed = k < s; if (placed) g.box("o" + i, X(i), Y0, c - 6, 36, { t: M(v), size: sz, bold: true, r: 6, layer: 0, ...look("line") }); g.box("m" + i, X(placed ? k : i), placed ? Y1 : Y0, c - 6, 36, { t: M(v), size: sz, bold: true, r: 6, ...look(placed ? K(v) + (st.v === v ? "#" : "") : K(v)) }); });
      if (st.up) st.up.forEach((v, i) => g.box("u" + i, X(i), Y1, c - 6, 36, { t: M(v), size: sz, bold: true, r: 6, ...look(v === answer[i] ? K(v) : "red#") }));
      y += 108;
      if (st.F) { note("h", ["số lần xuất hiện", "how often each appears"], { size: 13 }); const q = st.F.length, w = Math.min(54, (W - 10) / q); st.F.forEach(([v, k], i) => { const x = W / 2 + (i - (q - 1) / 2) * w; g.text("fv" + v, x, y + 9, M(v), { size: 14, bold: true, c: K(v) }); g.box("fk" + v, x, y + 35, w - 8, 30, { t: k, size: 15, bold: true, r: 6, ...look(K(v) + (st.v === v ? "#" : "")) }); }); y += 56; } else y += 76;
    }
    if (st.done) ans(answer.length <= 9 ? "[" + answer.map((v) => String(v).replace("-", "−")).join(", ") + "]" : answer.length + " …");
    g.text("floor", 0, y, "");
  },
};
