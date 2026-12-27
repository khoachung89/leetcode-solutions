const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2068, Check Whether Two Strings are Almost Equivalent. Only how often each letter occurs matters, so one row of differences goes up for the first word and down for the second, and every difference must stay within three. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of words of 5 to 8 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcdeef", "abaaacc"] },
    ex1: { name: ["Lệch 4 là hỏng", "Off by four fails"], input: ["zzzzab", "abcabc"] },
    ex2: { name: ["Lệch đúng 3", "Off by exactly three"], input: ["aaa", "bbb"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 8), p = r(0, 1) ? "aab" : "abc"; return [arr(n, () => p[r(0, 2)]).join(""), arr(n, () => "bcde"[r(0, 3)]).join("")];
  },
  code: [
    "diff = [0] * 26",
    "for ch in word1:",
    "    diff[ord(ch) - 97] += 1",
    "for ch in word2:",
    "    diff[ord(ch) - 97] -= 1",
    "return all(abs(d) <= 3 for d in diff)",
  ],

  record([P, Q]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = [...new Set(P + Q)].sort(), cnt = (w, c) => w.split(c).length - 1, one = L.map((c) => cnt(P, c)), two = L.map((c) => cnt(Q, c)), up = L.map(() => 0);
    for (const ch of P) up[L.indexOf(ch)]++;
    const D = [...up]; for (const ch of Q) D[L.indexOf(ch)]--;
    const answer = D.every((d) => Math.abs(d) <= 3), bad = D.findIndex((d) => Math.abs(d) > 3);
    if (answer !== L.every((c, i) => one[i] - two[i] <= 3 && two[i] - one[i] <= 3)) throw new Error("recorded run differs from two count tables");
    const n = P.length, off = [...P].filter((c, i) => c !== Q[i]).length, sum = D.reduce((a, d) => a + Math.abs(d), 0), s = (d) => (d < 0 ? "−" : d > 0 ? "+" : "") + Math.abs(d);
    push(0, ["Hai từ có “gần tương đương” không?", "Are the two words almost equivalent?"], ["Với <b>mỗi chữ cái</b>, số lần xuất hiện trong hai từ được chênh nhau <b>nhiều nhất 3</b>.", "For <b>each letter</b>, its counts in the two words may differ by <b>at most 3</b>."], {});
    push(0, answer ? ["Chữ nào cũng chênh không quá 3: true", "No letter is off by more than 3: true"] : [`Chữ ${L[bad]} chênh ${Math.abs(D[bad])}: false`, `The letter ${L[bad]} is off by ${Math.abs(D[bad])}: false`], answer ? ["Hai từ gần tương đương.", "The words are almost equivalent."] : [`Từ 1 có ${one[bad]}, từ 2 có ${two[bad]}.`, `Word 1 has ${one[bad]}, word 2 has ${two[bad]}.`], { mark: answer ? null : L[bad] });
    push(1, ["So từng vị trí?", "Compare position by position?"], [`${off === n ? `Cả ${n} vị trí đều khác` : `Có ${off} trên ${n} vị trí khác`} nhau, nhưng đề <b>không hỏi vị trí</b>. Cộng mọi độ lệch lại (${sum}) rồi so với 3 cũng sai: giới hạn là <b>cho từng chữ</b>.`, `${off === n ? `All ${n} positions differ` : `${off} of the ${n} positions differ${off === 1 ? "s" : ""}`}, but <b>positions do not matter</b>. Adding up all differences (${sum}) and comparing with 3 is wrong too: the limit is <b>per letter</b>.`], { diff: true });
    push(1, ["Một dãy chênh lệch là đủ", "One row of differences is enough"], ["Gặp chữ ở từ 1 thì <b>cộng 1</b>, ở từ 2 thì <b>trừ 1</b>. Cuối cùng mỗi ô chính là độ lệch của chữ đó.", "A letter in word 1 <b>adds 1</b>, in word 2 it <b>takes 1 away</b>. In the end each entry is that letter’s difference."], {});
    push(2, ["Mọi chênh lệch bằng 0", "Every difference is 0"], ["Hai vạch cam là giới hạn <b>+3</b> và <b>−3</b>. Chỉ vẽ các chữ có mặt.", "The two orange lines are the limits <b>+3</b> and <b>−3</b>. Only the letters that occur are drawn."], { d: L.map(() => 0), lines: [0] });
    push(2, ["Từ 1: mỗi chữ cộng 1", "Word 1: each letter adds 1"], [`${n} chữ, các cột đi lên.`, `${n} letter${es(n)}, and the bars go up.`], { d: up, w: 1, lines: [1, 2] });
    push(2, ["Từ 2: mỗi chữ trừ 1", "Word 2: each letter takes 1 away"], ["Chữ có ở cả hai từ thì <b>bù trừ</b> nhau.", "Letters found in both words <b>cancel out</b>."], { d: D, w: 2, lines: [3, 4] });
    for (let i = 0; i < L.length; i++) { const d = D[i], ok = Math.abs(d) <= 3; push(2, [`${L[i]}: ${one[i]} − ${two[i]} = ${s(d)}${ok ? "" : ", quá giới hạn"}`, `${L[i]}: ${one[i]} − ${two[i]} = ${s(d)}${ok ? "" : ", over the limit"}`], ok ? [Math.abs(d) === 3 ? "Vừa <b>chạm</b> giới hạn 3, vẫn được." : "Nằm trong giới hạn.", Math.abs(d) === 3 ? "Just <b>on</b> the limit of 3, which is allowed." : "Within the limit."] : ["Một chữ vượt là đủ để trả về <b>false</b>.", "One letter over the limit is enough to return <b>false</b>."], { d: D, i, lines: [5] }); if (!ok) break; }
    end(answer ? ["Mọi độ lệch đều không quá 3: <b>true</b>.", "Every difference is at most 3: <b>true</b>."] : [`Chữ ${L[bad]} lệch ${Math.abs(D[bad])}: <b>false</b>.`, `The letter ${L[bad]} is off by ${Math.abs(D[bad])}: <b>false</b>.`], ["Đọc mỗi từ một lần: <b>O(n)</b>. Dãy 26 ô: bộ nhớ O(1).", "Each word is read once: <b>O(n)</b>. A row of 26 entries: O(1) memory."], ["Thứ tự không quan trọng thì <b>đếm</b>. So hai bảng đếm chỉ cần <b>một dãy cộng rồi trừ</b>, như bài 242.", "When order does not matter, <b>count</b>. Comparing two counts needs only <b>one row, up then down</b>, as in problem 242."], { d: D, i: L.length, lines: [5] });
    return { answer, steps, P, Q, L, hi: Math.max(3, ...up), lo: Math.max(3, ...D.map((d) => -d)) };
  },

  draw(st, g, { P, Q, L, hi, lo, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const o = { idx: false, max: 40, h: 34, size: 18 }, f = (side, W2) => (v, i) => (st.i < L.length && v === L[st.i] ? "g1#" : st.mark === v ? "red#" : st.diff ? (v !== W2[i] ? "red" : "g2") : st.w === side ? "g1" : side === 1 ? "g0" : "g3");
    note("l1", ["từ 1", "word 1"], { size: 13 });
    cells("p", [...P], f(1, Q), o);
    note("l2", ["từ 2", "word 2"], { size: 13 });
    cells("q", [...Q], f(2, P), o);
    if (st.d) {
      const n = L.length, x0 = 30, c = Math.min(46, (W - x0 - 8) / n), left = (W - x0 - n * c) / 2 + x0, X = (i) => left + (i + .5) * c, u = 20, zero = y + 24 + hi * u, sgn = (d) => (d < 0 ? "−" : d > 0 ? "+" : "") + Math.abs(d);
      for (const [k, v, col] of [["hi", 3, "g1"], ["ze", 0, "soft"], ["lo", -3, "g1"]]) { g.line(k, left, zero - v * u, left + n * c, zero - v * u, { c: col, w: v ? 2.6 : 2, dash: !!v, layer: 0 }); g.text(k + "t", left - 5, zero - v * u, sgn(v), { size: 13.5, bold: true, a: "end", c: v ? "g1" : "ink" }); }
      st.d.forEach((d, i) => {
        const over = Math.abs(d) > 3, seen = i <= st.i, k = seen ? (over ? "red" : "g2") : "g0";
        if (d) g.box("b" + i, X(i), zero - d * u / 2, c - 12, Math.abs(d) * u, { t: "", r: 3, c: k, fill: i === st.i || over && seen ? "solid" : "tint" });
        g.text("v" + i, X(i), zero - d * u + (d < 0 ? 11 : -10), sgn(d), { size: 14, bold: true, c: seen ? k : "ink" });
        g.box("c" + i, X(i), zero + lo * u + 36, c - 8, 26, { t: L[i], size: 16, bold: true, r: 5, c: i === st.i ? "g1" : "line", fill: i === st.i ? "solid" : "pane", ink: i === st.i ? undefined : "ink" });
      });
      y = zero + lo * u + 56;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
