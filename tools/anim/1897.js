const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1897, Redistribute Characters to Make All Strings Equal. Moving letters never changes how many of each letter there are, so all words can be made equal exactly when every letter's count divides evenly by the number of words. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 2 to 4 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["aab", "abc", "bbc"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["abc", "aabc", "bc"]] },
    ex1: { name: ["Chỉ có một từ", "Only one word"], input: [["xyz"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 4), abc = "abcd".slice(0, r(2, 4)); if (r(0, 1)) return [arr(n, () => arr(r(1, 4), () => abc[r(0, abc.length - 1)]).join(""))]; const all = [...abc].flatMap((c) => arr(n, () => c)), W0 = arr(n, () => ""); all.forEach((c, i) => { W0[i < n ? i : r(0, n - 1)] += c; }); return [W0];
  },
  code: [
    "counts = Counter()",
    "for w in words:",
    "    for ch in w:",
    "        counts[ch] += 1",
    "n = len(words)",
    "for c in counts.values():",
    "    if c % n != 0: return False",
    "return True",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, all = A.join(""), T = all.length, L = [...new Set(all)].sort(), k = L.length, cnt = Array(k).fill(0), zero = Array(k).fill(0), S = [];
    A.forEach((w, i) => { [...w].forEach((c) => cnt[L.indexOf(c)]++); S.push([...cnt]); });
    const bad = cnt.findIndex((c) => c % n), answer = bad < 0; { const o = {}; for (const w of A) for (const c of w) o[c] = (o[c] || 0) + 1; if (Object.values(o).every((v) => v % n === 0) !== answer) throw new Error("recorded run differs"); }
    const each = answer ? L.map((c, j) => c.repeat(cnt[j] / n)).join("") : "", o = { w: -1, l: -1 };
    push(0, ["Chuyển chữ để mọi từ giống nhau", "Move letters until all words match"], ["Mỗi lần được lấy <b>một chữ</b> của từ này, chèn vào <b>bất kỳ chỗ nào</b> của từ khác.", "Each move takes <b>one letter</b> from a word and inserts it <b>anywhere</b> in another."], o);
    push(0, answer ? ["Làm được", "It can be done"] : ["Không làm được", "It cannot be done"], answer ? [n === 1 ? "Chỉ có một từ thì đã giống nhau sẵn." : `Cả ${num(n)} từ đều có thể thành <b>${each}</b>.`, n === 1 ? "A single word already matches itself." : `All ${numE(n)} words can become <b>${each}</b>.`] : [`Có ${num(cnt[bad])} chữ <b>${L[bad]}</b> mà phải chia đều cho ${num(n)} từ.`, `There ${cnt[bad] === 1 ? "is" : "are"} ${numE(cnt[bad])} <b>${L[bad]}</b>, to be shared equally among ${numE(n)} words.`], { ...o, out: answer ? 1 : 0 });
    push(1, ["Chỉ cần tổng số chữ chia đều?", "Is the total number of letters enough?"], T % n ? [`Tổng cộng ${num(T)} chữ, chia ${num(n)} từ không hết, nên chắc chắn hỏng. Nhưng chia hết thì <b>vẫn chưa đủ</b>.`, `${numE(T)} letters do not split evenly among ${numE(n)} words, so it surely fails. But even an exact split <b>is not enough</b>.`] : answer ? [`${num(T)} chữ chia ${num(n)} từ, mỗi từ ${num(T / n)} chữ. Ở đây ổn, nhưng độ dài bằng nhau <b>chưa chắc</b> chữ giống nhau.`, `${numE(T)} letters over ${numE(n)} word${es(n)} is ${numE(T / n)} each. Fine here, but equal lengths <b>do not ensure</b> equal letters.`] : [`${num(T)} chữ chia ${num(n)} từ, mỗi từ đúng ${num(T / n)} chữ, tưởng là được. Nhưng đáp án là <b>không</b>.`, `${numE(T)} letters over ${numE(n)} words is exactly ${numE(T / n)} each, which looks fine. Yet the answer is <b>no</b>.`], o);
    push(1, ["Điều không bao giờ đổi", "What never changes"], ["Chuyển chữ không thêm, không bớt chữ nào. Vậy <b>từng chữ cái</b> phải chia đều được cho số từ. Thứ tự thì tùy ý.", "Moving neither adds nor removes letters. So <b>each letter</b> must split evenly among the words. Their order is free."], o);
    push(2, ["Đếm từng chữ cái", "Count each letter"], ["Gộp chung mọi từ lại mà đếm. Ban đầu mọi số đếm là 0.", "Count over all the words together. Every count starts at 0."], { ...o, c: zero, lines: [0] });
    if (n <= 12) A.forEach((w, i) => push(2, [`Đếm thêm từ ${w}`, `Add the word ${w}`], [i === n - 1 ? "Hết từ, số đếm đã đủ." : "Cộng từng chữ của từ này vào số đếm chung.", i === n - 1 ? "That was the last word, so the counts are final." : "Add each of its letters to the shared counts."], { ...o, w: i, c: S[i], lines: [1, 2, 3] })); else push(2, ["Đếm hết mọi từ", "Count all the words"], [`${num(n)} từ.`, `${numE(n)} words.`], { ...o, c: cnt, lines: [1, 2, 3] });
    for (let j = 0; j <= (answer ? k - 1 : bad); j++) push(2, cnt[j] % n ? [`Chữ ${L[j]}: ${num(cnt[j])} không chia hết cho ${num(n)}`, `Letter ${L[j]}: ${numE(cnt[j])} does not divide by ${numE(n)}`] : [`Chữ ${L[j]}: ${num(cnt[j])} ÷ ${num(n)} = ${num(cnt[j] / n)}`, `Letter ${L[j]}: ${numE(cnt[j])} ÷ ${numE(n)} = ${numE(cnt[j] / n)}`], cnt[j] % n ? [`Chia xong còn dư ${num(cnt[j] % n)}, nên sẽ có từ khác từ còn lại. Dừng: <b>không được</b>.`, `${numE(cnt[j] % n)} would be left over, so some words must differ. Stop: <b>impossible</b>.`] : [`Mỗi từ nhận đúng ${num(cnt[j] / n)} chữ ${L[j]}.`, `Each word gets exactly ${numE(cnt[j] / n)} ${L[j]}.`], { ...o, l: j, c: cnt, lines: cnt[j] % n ? [4, 5, 6] : [4, 5] });
    end(answer ? [n === 1 ? "<b>true</b>: một từ thì luôn được." : `<b>true</b>: mỗi từ thành <b>${each}</b>.`, n === 1 ? "<b>true</b>: a single word always works." : `<b>true</b>: every word becomes <b>${each}</b>.`] : [`<b>false</b>: ${num(cnt[bad])} chữ ${L[bad]} không chia đều cho ${num(n)} từ.`, `<b>false</b>: the count of ${L[bad]}, ${numE(cnt[bad])}, does not split evenly among ${numE(n)} words.`], ["Mỗi chữ đếm một lần: <b>O(tổng số chữ)</b>. Bảng đếm nhiều nhất 26 ô.", "Each letter is counted once: <b>O(total letters)</b>. The table has at most 26 entries."], ["Được dời thoải mái thì đừng mô phỏng: tìm <b>điều không đổi</b>. Ở đây là số lần xuất hiện của từng chữ.", "When things move freely, do not simulate: look for <b>what never changes</b>. Here it is the count of each letter."], { ...o, l: k, bad, c: cnt, out: answer ? 1 : 0, lines: answer ? [7] : [6] });
    return { answer, steps, A, L, n, each };
  },

  draw(st, g, { A, L, n, each, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 2;
    chips("w", A, (v, i) => (i === st.w ? "g1#" : "g0"), { h: 34, size: 18, min: 56 });
    if (st.c) { y += 6; const stop = answer ? L.length : L.findIndex((_, j) => st.c[j] % n), seen = (j) => st.l >= 0 && j <= st.l && (answer || j <= stop);
      table("c", [st.c.map(String), st.c.map((v, j) => (seen(j) ? (v % n ? "✗" : String(v / n)) : ""))].slice(0, st.l >= 0 ? 2 : 1), (v, i, j) => (i ? (!seen(j) ? "line~" : st.c[j] % n ? "red#" : "g2") : st.w >= 0 && A[st.w].includes(L[j]) ? "g1" : j === st.l ? "g1#" : "g0"), { top: L, side: [["tổng", "total"], ["mỗi từ", "each"]], sw: 60, h: 40, max: 52 }); }
    if (st.out) { y += 6; g.text("ot", W / 2, y + 8, ["có thể thành", "can become"], { size: 13.5 }); y += 18; chips("o", A.map(() => each), () => "g2#", { h: 34, size: 18, min: 56 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
