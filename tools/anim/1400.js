const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1400, Construct K Palindrome Strings. A palindrome is made of equal pairs plus at most one single letter in the middle. So count the letters that appear an odd number of times: each needs a palindrome of its own. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["mississippi", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["annabelle", 2] },
    ex1: { name: ["Quá nhiều chữ lẻ", "Too many odd letters"], input: ["leetcode", 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9); return [arr(n, () => "abcde"[r(0, 4)]).join(""), r(1, Math.min(6, n + 1))];
  },
  code: [
    ["nếu k > số chữ:     trả về sai          (mỗi chuỗi cần ít nhất một chữ)", "if k > number of letters:     return false          (each string needs a letter)"],
    ["đếm số lần xuất hiện của từng chữ", "count how often each letter occurs"],
    ["lẻ = số chữ cái xuất hiện một số lẻ lần", "odd = how many letters occur an odd number of times"],
    ["trả về lẻ ≤ k", "return odd ≤ k"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, M = {}; for (const c of s) M[c] = (M[c] || 0) + 1; const A = Object.entries(M).sort((x, y) => (y[1] % 2) - (x[1] % 2) || (x[0] < y[0] ? -1 : 1)), od = A.filter((x) => x[1] % 2).length, answer = k <= n && od <= k, sm = n <= 14 && A.length <= 9 && k <= 8, G = []; let G1 = [], G2 = [];
    if (sm && answer) { const pr = []; A.forEach(([c, q]) => { if (q % 2) G.push(c); for (let i = 0; i + 1 < q; i += 2) pr.push(c); }); G1 = [...G]; let need = k - od; if (need % 2) { const c = pr.shift(); G.push(c + c); need--; } while (need > 0) { const c = pr.shift(); G.push(c, c); need -= 2; } G2 = [...G]; pr.reverse().forEach((c, i) => { const j = i % k; G[j] = c + G[j] + c; }); const ck = G.join("").split("").sort().join("") === s.split("").sort().join("") && G.length === k && G.every((x) => x && x === [...x].reverse().join("")); if (!ck) throw new Error("plan"); }
    const L = A.filter((x) => x[1] % 2).map((x) => x[0]).join(", ");
    push(0, [`Chia hết chữ thành ${num(k)} chuỗi đối xứng`, `Use all letters in ${numE(k)} palindrome${es(k)}`], [`${sm ? `Các chữ của <b>${s}</b> được xếp lại tùy ý. ` : ""}Phải dùng <b>hết mọi chữ</b> và được đúng <b>${num(k)}</b> chuỗi đọc xuôi ngược như nhau, không chuỗi nào rỗng.`, `${sm ? `The letters of <b>${s}</b> may be rearranged freely. ` : ""}<b>Every letter</b> must be used, giving exactly <b>${numE(k)}</b> non-empty string${es(k)} that read${k === 1 ? "s" : ""} the same both ways.`], {});
    push(0, answer ? ["Được", "Possible"] : ["Không được", "Impossible"], answer ? [sm ? `Ví dụ: <b>${G.join(", ")}</b>.` : "Có cách chia.", sm ? `For example: <b>${G.join(", ")}</b>.` : "There is a way."] : ["Không có cách chia nào.", "There is no way to split them."], { G: sm && answer ? [...G] : null });
    push(1, ["Thử mọi cách chia chữ?", "Try every way to share the letters?"], [`Mỗi chữ có ${num(k)} chỗ để vào. Với 100.000 chữ thì số cách chia <b>nhiều không đếm xuể</b>.`, `Each letter has ${numE(k)} place${es(k)} to go. With 100,000 letters there are <b>far too many ways</b>.`], {});
    push(2, ["Chuỗi đối xứng = các cặp + tối đa một chữ ở giữa", "Palindrome = pairs + at most one middle letter"], ["Bên trái có chữ nào thì bên phải có chữ đó. Vậy mỗi chuỗi chứa <b>tối đa một chữ lẻ</b>.", "Each letter on the left is matched on the right. So a palindrome holds <b>at most one unpaired letter</b>."], { lines: [1] });
    push(2, [`Có ${num(od)} chữ bị lẻ`, `${numE(od)} unpaired letter${es(od)}`], od ? [`Ghép cặp xong, còn lẻ: <b>${L}</b>. Mỗi chữ lẻ cần <b>một chuỗi riêng</b> để đứng giữa.`, `After pairing, left alone: <b>${L}</b>. Each needs <b>its own palindrome</b> to stand in the middle.`] : ["Mọi chữ đều ghép cặp hết.", "Every letter is paired up."], { o: 1, lines: [1, 2] });
    push(2, answer ? ["Cả hai điều kiện đều đúng", "Both conditions hold"] : k > n ? ["Không đủ chữ", "Not enough letters"] : ["Không đủ chuỗi cho chữ lẻ", "Not enough strings for the unpaired letters"], answer ? [`${num(od)} chữ lẻ ≤ ${num(k)} chuỗi, và ${num(k)} chuỗi ≤ ${num(n)} chữ.`, `${numE(od)} unpaired ≤ ${numE(k)} string${es(k)}, and ${numE(k)} string${es(k)} ≤ ${numE(n)} letter${es(n)}.`] : k > n ? [`Cần ${num(k)} chuỗi không rỗng mà chỉ có ${num(n)} chữ.`, `${numE(k)} non-empty strings, but only ${numE(n)} letter${es(n)}.`] : [`${num(od)} chữ lẻ cần ít nhất ${num(od)} chuỗi, mà chỉ được ${num(k)}.`, `${numE(od)} unpaired letters need at least ${numE(od)} strings, but only ${numE(k)} ${k === 1 ? "is" : "are"} allowed.`], { o: 1, cd: 1, lines: [0, 3] });
    if (sm && answer) { if (od) push(2, ["Dựng thử: chữ lẻ đứng giữa", "Building it: unpaired letters in the middle"], ["Mỗi chữ lẻ mở một chuỗi.", "Each unpaired letter opens a string."], { o: 1, cd: 1, G: G1, lines: [3] }); if (k > od) push(2, ["Mở thêm chuỗi cho đủ", "Open more strings until there are enough"], ["Dùng một cặp làm một chuỗi, hoặc tách một cặp thành hai chuỗi một chữ.", "Use a pair as one string, or split a pair into two one-letter strings."], { o: 1, cd: 1, G: G2, lines: [3] }); if (G.join() !== G2.join()) push(2, ["Các cặp còn lại bọc ra ngoài", "Wrap the remaining pairs around"], ["Thêm một chữ vào mỗi đầu, chuỗi vẫn đối xứng.", "One letter on each end keeps the string a palindrome."], { o: 1, cd: 1, G: [...G], lines: [3] }); }
    end(answer ? [`<b>Được</b>${sm ? `: ${G.join(", ")}` : ""}.`, `<b>Yes</b>${sm ? `: ${G.join(", ")}` : ""}.`] : ["<b>Không được</b>.", "<b>No</b>."], ["Chỉ đếm chữ: <b>O(n)</b>, bộ nhớ 26 ô.", "Just counting letters: <b>O(n)</b>, 26 counters."], ["Được xếp lại tùy ý thì chỉ <b>số lượng</b> mỗi chữ là quan trọng.", "When letters may be rearranged, only the <b>counts</b> matter."], { o: 1, cd: 1, G: sm && answer ? [...G] : null, lines: [3] });
    return { answer, steps, A: sm ? A : [], n, k, od, sm, answer };
  },

  draw(st, g, { A, n, k, od, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều chữ để vẽ)", "(too many letters to draw)"]); else { const u = 27, gp = 9, ws = A.map((a) => a[1] * u + gp); let rows = [[]], w = 0; A.forEach((a, i) => { if (w + ws[i] > W - 12 && w) { rows.push([]); w = 0; } rows[rows.length - 1].push(i); w += ws[i]; }); rows.forEach((row) => { let x = W / 2 - (row.reduce((t, i) => t + ws[i], 0) - gp) / 2; const yy = y + 18; row.forEach((i) => { const [c, q] = A[i]; for (let j = 0; j < q; j++) { const lone = q % 2 && j === q - 1; g.box("a" + i + "_" + j, x + (j + 0.5) * u, yy, u - 4, 30, { t: c, size: 16, bold: true, r: 6, c: st.o && lone ? "g1" : "g0", fill: "tint", on: !!(st.o && lone) }); if (st.o && j % 2 && j < q) g.line("p" + i + "_" + j, x + (j - 0.5) * u, yy + 20, x + (j + 0.5) * u, yy + 20, { c: "g0", w: 2.5 }); } x += ws[i]; }); y += 44; }); if (st.cd) chips("c", [g.t(["chữ lẻ ", "unpaired "]) + od + (od <= k ? " ≤ " : " > ") + k, k + (k <= n ? " ≤ " : " > ") + n + g.t([" chữ", " letters"])], (v, i) => ((i ? k <= n : od <= k) ? "g2" : "red"), { size: 14, h: 27 }); if (st.G) { y += 4; const v = 24; let ro = [[]], ww = 0; st.G.forEach((t, i) => { const q = t.length * v + 12; if (ww + q > W - 12 && ww) { ro.push([]); ww = 0; } ro[ro.length - 1].push(i); ww += q; }); ro.forEach((row) => { let x = W / 2 - (row.reduce((t, i) => t + st.G[i].length * v + 12, 0) - 12) / 2; row.forEach((i) => { const t = st.G[i]; [...t].forEach((c, j) => { const md = t.length % 2 && j === (t.length - 1) / 2; g.box("g" + i + "_" + (j - (t.length - 1) / 2), x + (j + 0.5) * v, y + 15, v - 2, 29, { t: c, size: 15.5, bold: true, r: 4, c: md ? "g1" : "g2", fill: "tint" }); }); x += t.length * v + 12; }); y += 36; }); } }
    if (st.done) ans(answer ? ["được", "true"] : ["không được", "false"]);
    g.text("floor", 0, y, "");
  },
};
