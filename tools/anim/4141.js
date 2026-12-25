const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4141, Longest Subsequence With Prime Differences II. The longest subsequence whose neighbours differ by a prime: each number looks back at the earlier numbers it can follow, and one sieve answers every prime question at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 10, 6, 9, 11, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 6, 10]] },
    ex1: { name: ["Không nối được", "Nothing connects"], input: [[1, 1, 5, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 20))];
  },
  code: [
    ["sàng số nguyên tố tới max − min", "sieve primes up to max − min"],
    ["với mỗi vị trí j:", "for each position j:"],
    ["    dài[j] = 1", "    len[j] = 1"],
    ["    với mỗi i < j có |nums[j] − nums[i]| nguyên tố:", "    for each i < j with |nums[j] − nums[i]| prime:"],
    ["        dài[j] = max(dài[j], dài[i] + 1)", "        len[j] = max(len[j], len[i] + 1)"],
    ["return max(dài)", "return max(len)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = (d) => { if (d < 2) return false; for (let k = 2; k * k <= d; k++) if (d % k === 0) return false; return true; }, L = [], B = [];
    A.forEach((x, j) => { L[j] = 1; B[j] = -1; for (let i = 0; i < j; i++) if (P(Math.abs(x - A[i])) && L[i] >= L[j]) { L[j] = L[i] + 1; B[j] = i; } });
    const answer = Math.max(...L), way = []; for (let j = L.indexOf(answer); j >= 0; j = B[j]) way.unshift(j);
    const g1 = [0]; A.forEach((x, j) => { if (j && P(Math.abs(x - A[g1.at(-1)]))) g1.push(j); });
    const diffs = (w) => w.slice(1).map((j, k) => Math.abs(A[j] - A[w[k]])), words = (w) => w.map((j) => A[j]).join(", ");
    push(0, ["Hiệu hai số liền nhau là số nguyên tố", "Neighbours differ by a prime"], ["Bỏ bớt vài số, giữ nguyên thứ tự, sao cho hai số liền nhau còn lại <b>chênh một số nguyên tố</b> (2, 3, 5, 7, 11…).", "Remove some numbers, keep the order, so that any two neighbours left <b>differ by a prime</b> (2, 3, 5, 7, 11…)."]);
    push(0, ["Giữ được nhiều nhất bao nhiêu số?", "How many can we keep?"], answer > 1 ? [`Giữ được <b>${answer}</b> số: ${words(way)}. Các hiệu là ${diffs(way).join(", ")}.`, `We can keep <b>${answer}</b>: ${words(way)}. The differences are ${diffs(way).join(", ")}.`] : ["Không cặp nào chênh số nguyên tố, nên chỉ giữ được <b>1</b> số.", "No pair differs by a prime, so only <b>1</b> number stays."], { way });
    push(1, ["Gặp số nào nối được thì lấy?", "Take every number that fits?"], g1.length < answer ? [`Bắt đầu từ ${A[0]} và cứ nối được là lấy: ${words(g1)}, chỉ được <b>${g1.length}</b> số. Lấy sớm có thể chặn mất đường dài hơn.`, `Starting at ${A[0]} and taking whatever fits: ${words(g1)}, only <b>${g1.length}</b>. An early pick can block a longer chain.`] : ["Ở đây tình cờ được, nhưng một số lấy sớm có thể <b>chặn mất đường dài hơn</b>.", "It works here by luck, but an early pick can <b>block a longer chain</b>."], { way: g1, bad: g1.length < answer });
    push(1, ["Thử chia từng hiệu?", "Trial division for each pair?"], ["1.000 số có nửa triệu cặp, mỗi hiệu tới 10 triệu cần khoảng 3.000 phép chia: <b>hơn một tỉ</b> phép.", "1,000 numbers make half a million pairs, and a difference up to 10 million takes about 3,000 divisions: <b>over a billion</b>."]);
    push(2, ["Hỏi: dãy kết thúc ở đây dài mấy?", "Ask: how long a chain ends here?"], ["Luật chỉ nối hai số liền nhau. Nên với mỗi số, chỉ cần biết <b>dãy dài nhất kết thúc ở nó</b>.", "The rule only links neighbours. So for each number we only need <b>the longest chain ending at it</b>."], { j: -1 });
    push(2, ["Sàng một lần, tra mãi mãi", "Sieve once, look up forever"], [`Hiệu lớn nhất là ${num(Math.max(...A) - Math.min(...A))}. Đánh dấu sẵn mọi số nguyên tố tới đó, sau này mỗi câu hỏi chỉ là <b>một lần tra bảng</b>.`, `The largest difference is ${numE(Math.max(...A) - Math.min(...A))}. Mark every prime up to it once, and each question becomes <b>one table look-up</b>.`], { j: -1, lines: [0] });
    A.forEach((x, j) => { const ok = []; for (let i = 0; i < j; i++) if (P(Math.abs(x - A[i]))) ok.push(i); push(2, [`Số ${num(x)}: dài ${L[j]}`, `${numE(x)}: length ${L[j]}`], ok.length ? [`Nối được sau ${[...new Set(ok.map((i) => A[i]))].join(", ")}. Dài nhất trong đó là ${L[B[j]]} (số ${A[B[j]]}), thêm 1 thành <b>${L[j]}</b>.`, `It can follow ${[...new Set(ok.map((i) => A[i]))].join(", ")}. The longest of those is ${L[B[j]]} (at ${A[B[j]]}), plus 1 is <b>${L[j]}</b>.`] : ["Không nối được sau số nào, nên dãy chỉ gồm <b>chính nó</b>.", "It cannot follow any earlier number, so its chain is <b>just itself</b>."], { j, ok, b: B[j], lines: ok.length ? [1, 2, 3, 4] : [1, 2, 3] }); });
    end([`Độ dài lớn nhất là <b>${answer}</b>${answer > 1 ? `: ${words(way)}` : ""}.`, `The largest length is <b>${answer}</b>${answer > 1 ? `: ${words(way)}` : ""}.`], ["Nửa triệu cặp, mỗi cặp tra bảng một lần, cộng một lần sàng tới 10 triệu.", "Half a million pairs with one look-up each, plus a single sieve up to 10 million."], ["Khi phải hỏi <b>cùng một loại câu hỏi</b> rất nhiều lần, hãy tính sẵn mọi câu trả lời một lần.", "When <b>the same kind of question</b> is asked many times, prepare all the answers once."], { way, j: n, lines: [5] });
    return { answer, steps, A, L, n };
  },

  draw(st, g, { A, L, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const room = 58; y = room; const on = (i) => st.way && st.way.includes(i);
    const c = cells("a", A, (v, i) => (on(i) ? (st.bad ? "red!" : "g2!") : st.j === i ? "g0!" : st.ok && st.ok.includes(i) ? (i === st.b ? "g2!" : "g1") : st.j < n && st.j >= 0 && i > st.j ? "-" : ""), { idx: false });
    const arc = (a, b, col, w, t) => { const h = Math.min(46, 12 + (b - a) * 7); g.line("r" + a + "_" + b, c.X(a), room, c.X(b), room, { bend: h, c: col, w }); g.text("d" + a + "_" + b, (c.X(a) + c.X(b)) / 2, room - h - 8, t, { size: 13, bold: true, c: col }); };
    if (st.way) st.way.slice(1).forEach((b, k) => arc(st.way[k], b, st.bad ? "red" : "g2", 2.5, Math.abs(A[b] - A[st.way[k]])));
    else if (st.b >= 0) arc(st.b, st.j, "g2", 3, Math.abs(A[st.j] - A[st.b]));
    if (st.j !== undefined) { note("ln", ["dãy dài nhất kết thúc ở mỗi số", "longest chain ending at each number"]); cells("l", A.map((_, i) => (i <= st.j ? L[i] : "")), (v, i) => (v === "" ? "-" : st.done && v === answer ? "g2" : i === st.j ? "g0!" : i === st.b ? "g2!" : ""), { idx: false, h: 34 }); }
    if (st.ok && st.ok.length) note("lg", ["cam và xanh lá: hiệu là số nguyên tố", "orange and green: the difference is prime"]);
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
