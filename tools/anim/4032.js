const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4032, Longest Subarray With at Most K Distinct Prime Factors. A window slides over the array with one counter per prime: a new number adds its primes, and whenever there are more than k different primes the left side lets go. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 6, 10, 12, 11], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 10, 15], 2] },
    ex1: { name: ["Cả mảng đều được", "The whole array fits"], input: [[4, 6, 9, 18], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(2, 40)), r(1, 4)];
  },
  code: [
    ["sàng ước nguyên tố nhỏ nhất, phân tích mọi số", "sieve smallest prime factors, factor every number"],
    ["trái = 0;   đếm = {};   tốt = 0", "left = 0;   count = {};   best = 0"],
    ["với mỗi vị trí phải:", "for each position right:"],
    ["    đếm[p] += 1 với mỗi thừa số p của nums[phải]", "    count[p] += 1 for each prime p of nums[right]"],
    ["    khi đếm có hơn k số nguyên tố:", "    while count holds more than k primes:"],
    ["        bớt nums[trái] ra khỏi đếm;   trái += 1", "        take nums[left] out of count;   left += 1"],
    ["    tốt = max(tốt, phải − trái + 1)", "    best = max(best, right − left + 1)"],
    ["return tốt", "return best"],
  ],

  record([A, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const pf = (x) => { const o = []; for (let p = 2; x > 1; p++) if (x % p === 0) { o.push(p); while (x % p === 0) x /= p; } return o; }, F = A.map(pf), n = A.length, P = [...new Set(F.flat())].sort((a, b) => a - b);
    const cnt = {}, log = []; let l = 0, best = 0, W1 = [0, -1];
    F.forEach((f, i) => { f.forEach((p) => (cnt[p] = (cnt[p] || 0) + 1)); const mid = { ...cnt }, l0 = l, over = Object.keys(cnt).length; while (Object.keys(cnt).length > k) { F[l].forEach((p) => { if (!--cnt[p]) delete cnt[p]; }); l++; } if (i - l + 1 > best) { best = i - l + 1; W1 = [l, i]; } log.push({ i, l0, l, mid, after: { ...cnt }, over, size: Object.keys(cnt).length, best }); });
    const answer = best, U = [...new Set(F.slice(W1[0], W1[1] + 1).flat())].sort((a, b) => a - b), e1 = n > 1 ? 1 : 0;
    push(0, ["Mỗi số có vài thừa số nguyên tố", "Each number has a few prime factors"], [`Chẳng hạn ${A[e1]} chia hết cho các số nguyên tố <b>${F[e1].join(", ")}</b>. Một đoạn liền nhau gom hết thừa số của các số trong nó.`, `For example ${A[e1]} is divisible by the prime${es(F[e1].length)} <b>${F[e1].join(", ")}</b>. A block of neighbours collects the primes of all its numbers.`], { win: [e1, e1], f: true });
    push(0, [`Đoạn dài nhất với không quá ${k} số nguyên tố`, `Longest block with at most ${k} prime${es(k)}`], answer ? [`Dài nhất là <b>${answer}</b> số: ${A.slice(W1[0], W1[1] + 1).join(", ")}, chỉ dùng ${U.join(", ")}.`, `The longest has <b>${answer}</b> number${es(answer)}: ${A.slice(W1[0], W1[1] + 1).join(", ")}, using only ${U.join(", ")}.`] : [`Số nào cũng có hơn ${k} thừa số nguyên tố, nên đáp án là <b>0</b>.`, `Every number alone has more than ${k} prime${es(k)}, so the answer is <b>0</b>.`], { win: W1, f: true });
    push(1, ["Thử mọi đoạn?", "Try every block?"], ["100.000 số có khoảng <b>5 tỉ</b> đoạn, chưa kể phải gom thừa số cho từng đoạn.", "100,000 numbers make about <b>5 billion</b> blocks, before collecting any primes."], { f: true });
    push(1, ["Bớt một số thì xóa luôn thừa số?", "Drop a number, drop its primes?"], ["Không được: một số nguyên tố có thể còn nằm trong <b>số khác của đoạn</b>. Phải nhớ có bao nhiêu số đang dùng nó.", "Not so: a prime may still belong to <b>another number in the block</b>. We must remember how many numbers use it."], { f: true });
    push(2, ["Thêm số chỉ làm tập lớn lên", "Adding numbers only grows the set"], ["Đoạn đang quá nhiều thì kéo dài thêm <b>càng tệ hơn</b>. Chỉ có cách bớt bên trái, và hai đầu <b>không bao giờ lùi lại</b>.", "If a block has too many primes, extending it is <b>only worse</b>. The left side must let go, and neither end <b>ever moves back</b>."], { f: true, lines: [0, 1] });
    log.forEach((e) => { const x = A[e.i], shrink = e.l > e.l0; if (e.i > 9) return;
      push(2, [`Thêm ${x}: ${e.over} số nguyên tố`, `Add ${x}: ${e.over} prime${es(e.over)}`], shrink ? [`Có <b>${e.over}</b> số nguyên tố, quá ${k}. Phải bớt bên trái.`, `Now <b>${e.over}</b> primes, over ${k}. The left side must let go.`] : [`Vẫn không quá ${k}. Đoạn dài <b>${e.i - e.l + 1}</b>, tốt nhất ${e.best}.`, `Still within ${k}. The block has length <b>${e.i - e.l + 1}</b>, best ${e.best}.`], { win: [e.l0, e.i], cnt: e.mid, bad: shrink, f: true, best: shrink ? undefined : e.best, lines: shrink ? [2, 3, 4] : [2, 3, 6] });
      if (shrink) push(2, e.l > e.i ? ["Đoạn co về rỗng", "The block shrinks to nothing"] : [`Bớt ${A.slice(e.l0, e.l).join(", ")}`, `Drop ${A.slice(e.l0, e.l).join(", ")}`], e.l > e.i ? [`Riêng ${x} đã có hơn ${k} số nguyên tố, nên <b>không đoạn nào chứa được nó</b>. Tốt nhất ${e.best}.`, `${x} alone has more than ${k} prime${es(k)}, so <b>no block can hold it</b>. Best ${e.best}.`] : [`Còn <b>${e.size}</b> số nguyên tố, đoạn dài ${e.i - e.l + 1}. Tốt nhất ${e.best}.`, `<b>${e.size}</b> prime${es(e.size)} left, length ${e.i - e.l + 1}. Best ${e.best}.`], { win: [e.l, e.i], cnt: e.after, f: true, best: e.best, lines: [4, 5, 6] }); });
    end([`Đoạn dài nhất có <b>${answer}</b> số.`, `The longest block has <b>${answer}</b> number${es(answer)}.`], ["Mỗi số vào một lần, ra một lần, và có <b>nhiều nhất 6</b> thừa số nguyên tố.", "Each number enters once and leaves once, with <b>at most 6</b> primes."], ["Đoạn hợp lệ thì mọi đoạn con cũng hợp lệ: dùng <b>cửa sổ trượt</b> kèm bảng đếm.", "If a block is fine, so is every part of it: use a <b>sliding window</b> with counts."], { win: W1, f: true, lines: [7] });
    return { answer, steps, A, k, F, P };
  },

  draw(st, g, { A, k, F, P, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const inside = (i) => st.win && i >= st.win[0] && i <= st.win[1];
    const c = cells("a", A, (v, i) => (inside(i) ? (st.bad ? (i === st.win[1] ? "g1!" : "red") : st.done || !st.cnt ? "g2!" : i === st.win[1] ? "g0!" : "g0") : ""), { idx: false, max: 58 });
    const most = Math.max(...F.map((f) => f.length)), rows = Array.from({ length: most }, (_, i) => F.map((f) => f[i] ?? null));
    const y0 = y; F.forEach((f, i) => f.forEach((p, j) => g.text("f" + i + "_" + j, c.X(i), y0 + 8 + j * 17, p, { size: 14, bold: true, c: inside(i) ? "g0" : "soft" }))); y = y0 + most * 17 + 6; note("fn", ["thừa số nguyên tố của mỗi số", "the primes of each number"]);
    if (st.cnt) { const has = P.filter((p) => st.cnt[p]); chips("p", P.map((p) => `${p} × ${st.cnt[p] || 0}`), (v, i) => (st.cnt[P[i]] ? (st.bad ? "red" : "g1") : "-"), { size: 14 }); note("pn", ["số nguyên tố × bao nhiêu số đang dùng nó", "prime × how many numbers use it"], { size: 13 }); chips("s", [[`${has.length} số nguyên tố, tối đa ${k}`, `${has.length} prime${has.length === 1 ? "" : "s"}, at most ${k}`]], () => (st.bad ? "red!" : "g1")); if (st.best !== undefined) chips("b", [[`tốt nhất ${st.best}`, `best ${st.best}`]], () => (st.best === answer ? "g2" : "")); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
