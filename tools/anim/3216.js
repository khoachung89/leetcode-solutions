const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3216, Lexicographically Smallest String After a Swap. Swapping two neighbouring digits only helps when the larger one comes first, and the earliest such swap changes the most important place. Scan from the left, take the first pair of equal parity with the larger digit in front, swap it and stop. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 9 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["2547386"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["45320"] },
    ex1: { name: ["Không đổi được gì", "Nothing worth swapping"], input: ["12345"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(0, 9)).join("")];
  },
  code: [
    "chars = list(s)",
    "for i in range(len(chars) - 1):",
    "    a, b = chars[i], chars[i + 1]",
    "    if (ord(a) - ord(b)) % 2 == 0 and a > b:",
    "        chars[i], chars[i + 1] = b, a",
    "        break",
    "return \"\".join(chars)",
  ],

  record([s]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, D = [...s].map(Number), sw = (i) => s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2), L = [];
    let plain = s; for (let i = 0; i + 1 < n; i++) if (D[i] % 2 === D[i + 1] % 2) { if (sw(i) < plain) plain = sw(i); if (D[i] > D[i + 1]) L.push(i); }
    const at = L.length ? L[0] : -1, answer = at < 0 ? s : sw(at), id = [...s].map((_, i) => i), od = at < 0 ? id : id.map((i) => (i === at ? at + 1 : i === at + 1 ? at : i));
    if (answer !== plain) throw new Error("differs from trying every swap");
    push(0, ["Một lần đổi, chuỗi nhỏ nhất", "One swap, the smallest string"], ["Được đổi chỗ <b>tối đa một lần</b> hai chữ số <b>kề nhau</b> cùng chẵn hoặc cùng lẻ.", "Swap <b>at most once</b> two <b>neighbouring</b> digits that are both even or both odd."], { od: id, i: -1, mk: [] });
    push(0, at < 0 ? ["Không đổi là tốt nhất", "Leaving it alone is best"] : [`Đổi ${s[at]} với ${s[at + 1]}`, `Swap ${s[at]} and ${s[at + 1]}`], [at < 0 ? `Giữ nguyên <b>${s}</b>.` : `${s} thành <b>${answer}</b>.`, at < 0 ? `Keep <b>${s}</b>.` : `${s} becomes <b>${answer}</b>.`], { od, i: -1, mk: [], won: at });
    push(1, ["Thử hết mọi phép đổi?", "Try every swap?"], [`Có ${n - 1} cặp kề nhau, mỗi cặp lại dựng và so một chuỗi ${n} chữ số: <b>O(n²)</b>.`, `There are ${n - 1} neighbouring pairs, and each builds and compares a string of ${n} digits: <b>O(n²)</b>.`], { od: id, i: -1, mk: [] });
    if (L.length > 1) { const z = L.at(-1); push(1, ["Đổi sớm thắng đổi muộn", "An early swap beats a late one"], [`Hai chuỗi khác nhau <b>lần đầu ở vị trí ${at}</b>: ${s[at + 1]} nhỏ hơn ${s[at]}. Phần sau không còn quan trọng.`, `The two strings <b>first differ at place ${at}</b>: ${s[at + 1]} is smaller than ${s[at]}. What follows no longer matters.`], { od: id, i: -1, mk: [], cmp: [[at, sw(at)], [z, sw(z)]] }); }
    else push(1, ["Chỉ đổi khi số lớn đứng trước", "Swap only when the larger comes first"], ["Đưa số nhỏ lên trước thì chuỗi nhỏ đi. Càng gần đầu càng lợi, nên chỉ cần <b>cặp đầu tiên</b> đổi được.", "Moving the smaller digit forward makes the string smaller. Nearer the front is better, so only the <b>first</b> usable pair matters."], { od: id, i: -1, mk: [] });
    const mk = [];
    for (let i = 0; i + 1 < n; i++) { const a = D[i], b = D[i + 1], same = a % 2 === b % 2, ok = same && a > b; mk.push(ok ? 1 : 0);
      push(2, ok ? [`${a} > ${b}, cùng loại: đổi được`, `${a} > ${b}, same kind: swap them`] : !same ? [`${a} và ${b} khác loại: bỏ qua`, `${a} and ${b} differ in kind: skip`] : [`${a} ${a === b ? "=" : "<"} ${b}: đổi không có lợi`, `${a} ${a === b ? "=" : "<"} ${b}: no gain`], ok ? ["Đây là cặp <b>đầu tiên</b> vừa hợp lệ vừa có lợi.", "This is the <b>first</b> pair that is both allowed and useful."] : !same ? [a > b ? `Dù ${a} > ${b}, một số chẵn một số lẻ nên <b>không được đổi</b>.` : "Một số chẵn, một số lẻ: <b>không được đổi</b>.", a > b ? `Even though ${a} > ${b}, one is even and one is odd, so it is <b>not allowed</b>.` : "One is even and one is odd: <b>not allowed</b>."] : [a === b ? "Hai số bằng nhau, đổi cũng như không." : "Số nhỏ đã đứng trước. Đổi sẽ làm chuỗi <b>lớn lên</b>.", a === b ? "Equal digits, so a swap changes nothing." : "The smaller digit is already in front. A swap would make the string <b>larger</b>."], { od: id, i, mk: [...mk], lines: [1, 2, 3] });
      if (ok) { push(2, [`Đổi chỗ rồi dừng`, `Swap, then stop`], ["Chỉ được đổi một lần, và các cặp phía sau <b>không thể lợi hơn</b>.", "Only one swap is allowed, and later pairs <b>cannot do better</b>."], { od, i: -1, won: i, mk: [...mk], lines: [4, 5] }); break; } }
    end([`Chuỗi nhỏ nhất: <b>${answer}</b>.`, `The smallest string: <b>${answer}</b>.`], ["Đi một lượt từ trái sang: <b>O(n)</b>.", "One pass from the left: <b>O(n)</b>."], ["So sánh từ điển do <b>chỗ khác nhau đầu tiên</b> quyết định, nên tham lam từ trái sang.", "Dictionary order is decided by the <b>first difference</b>, so be greedy from the left."], { od, i: -1, mk: [], won: at, lines: [6] });
    return { answer, steps, s };
  },

  draw(st, g, { s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = s.length, p = Math.min(54, (W - 12) / n), sq = p - 5, X = (i) => W / 2 + (i - (n - 1) / 2) * p, cy = 12 + sq / 2;
    st.od.forEach((e, i) => { const odd = +s[e] % 2, won = st.won >= 0 && (i === st.won || i === st.won + 1), now = st.i >= 0 && (i === st.i || i === st.i + 1); g.box("a" + e, X(i), cy, sq, sq, { t: s[e], size: Math.min(24, sq * .5), bold: true, r: 7, on: now, ...(won ? { c: "g2", fill: "solid" } : { c: odd ? "g3" : "g0", fill: "tint", ink: "ink" }) }); g.text("k" + e, X(i), cy + sq / 2 + 12, odd ? ["lẻ", "odd"] : ["chẵn", "even"], { size: 12, c: odd ? "g3" : "g0" }); });
    const by = cy + sq / 2 + 28;
    if (st.i >= 0) { g.line("b", X(st.i), by, X(st.i + 1), by, { c: "g1", w: 4 }); }
    st.mk.forEach((m, i) => g.text("m" + i, X(i) + p / 2, by + 16, m ? "✓" : "✗", { size: 17, bold: true, c: m ? "g2" : "red" }));
    y = by + 34;
    if (st.cmp) st.cmp.forEach(([i, t], q) => { const w = Math.min(28, (W - 120) / n), x0 = 104; g.text("cl" + q, 4, y + 15, [`đổi ${s[i]} và ${s[i + 1]}`, `swap ${s[i]}, ${s[i + 1]}`], { size: 14, a: "start", bold: true }); [...t].forEach((d, j) => g.box("c" + q + "_" + j, x0 + (j + .5) * w, y + 15, w - 2, 28, { t: d, size: 15, bold: true, r: 4, ...look(j === st.cmp[0][0] ? (q ? "red#" : "g2#") : "line") })); y += 36; });
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
