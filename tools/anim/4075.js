const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4075, Longest Resilient Subarray I. Drop any one number and the rest must still divide by k. All numbers must then share one remainder, so the array splits into runs, and each run gives its best length at once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 15, 3, 9, 4, 6, 12], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 4, 6, 3], 2] },
    ex1: { name: ["Bỏ bớt một", "One has to go"], input: [[1, 1, 1, 1, 1, 1], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(2, 6), q = r(0, k - 1); return [arr(r(5, 9), () => (r(0, 9) < 8 ? q + k * r(q ? 0 : 1, 3) : r(1, 15))), k];
  },
  code: [
    ["với mỗi khúc liền nhau dài nhất có cùng số dư r (chia k):", "for each longest run with the same remainder r (mod k):"],
    ["    m = độ dài khúc", "    m = length of the run"],
    ["    bước = k / gcd(r, k)", "    step = k / gcd(r, k)"],
    ["    dài = 1 + ⌊(m − 1) / bước⌋ · bước", "    length = 1 + ⌊(m − 1) / step⌋ · step"],
    ["return dài lớn nhất", "return the largest length"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, gcd = (a, b) => (b ? gcd(b, a % b) : a), runs = []; A.forEach((x, i) => { const r = x % k, q = runs.at(-1); if (q && q.r === r) q.m++; else runs.push({ l: i, m: 1, r }); }); let answer = 0, win; runs.forEach((q) => { q.step = k / gcd(k, q.r); q.len = 1 + Math.floor((q.m - 1) / q.step) * q.step; if (q.len > answer) { answer = q.len; win = q; } q.best = answer; });
    const w = A.slice(win.l, win.l + answer), S = w.reduce((a, b) => a + b, 0); for (const x of w) if ((S - x) % k) throw new Error("not resilient"); const long = runs.reduce((a, b) => (b.m > a.m ? b : a)), f = w.length < 10 ? w.map((x) => S - x).join(", ") : "…";
    push(0, ["Bỏ số nào cũng được", "Drop any one"], [`Tìm đoạn mà <b>bỏ đi bất kỳ một số nào</b>, tổng phần còn lại vẫn chia hết cho <b>${num(k)}</b>.`, `Find a subarray in which <b>dropping any single number</b> leaves a sum divisible by <b>${numE(k)}</b>.`], {});
    push(0, ["Dài nhất là bao nhiêu?", "How long can it be?"], [`Dài nhất <b>${num(answer)}</b>. Tổng là ${num(S)}, bỏ từng số còn: ${f}. Đều chia hết cho ${num(k)}.`, `At most <b>${numE(answer)}</b>. The sum is ${numE(S)}; dropping each leaves ${f}. All divisible by ${numE(k)}.`], { win: [win.l, answer] });
    push(1, ["Chỉ cần tổng chia hết cho k?", "Is a divisible sum enough?"], [`Không. Tổng ${num(S)} ở trên ${S % k ? "còn <b>không chia hết</b>" : "chia hết"} cho ${num(k)}. Điều kiện nói về phần <b>còn lại sau khi bỏ một số</b>.`, `No. The sum ${numE(S)} above ${S % k ? "is <b>not even divisible</b>" : "is divisible"} by ${numE(k)}. The condition is about what <b>remains after dropping one</b>.`], { win: [win.l, answer] });
    push(1, ["Thử mọi đoạn?", "Try every subarray?"], ["2.500 số có hơn <b>3 triệu</b> đoạn. Với mỗi đoạn lại bỏ thử từng số thì lên tới hàng tỉ bước.", "2,500 numbers have over <b>3 million</b> subarrays. Testing every drop in each takes billions of steps."], {});
    push(2, ["Mọi số phải có cùng số dư", "All must leave the same remainder"], ["Tổng S, bỏ x còn S − x chia hết cho k: vậy <b>x và S có cùng số dư</b>. Đúng với mọi x, nên cả đoạn cùng một số dư.", "With sum S, S − x is divisible by k, so <b>x and S leave the same remainder</b>. That holds for every x, so all remainders are equal."], { rem: true, lines: [0] });
    push(2, ["Độ dài cũng bị ràng buộc", "The length is restricted too"], ["L số cùng dư r: bỏ một số còn (L − 1) số, tổng dư (L − 1)·r. Muốn chia hết cho k thì L − 1 phải là <b>bội của k / gcd(r, k)</b>.", "With L numbers of remainder r, dropping one leaves (L − 1)·r. For divisibility by k, L − 1 must be <b>a multiple of k / gcd(r, k)</b>."], { rem: true, lines: [2, 3] });
    runs.slice(0, 14).forEach((q) => push(2, [`Khúc dư ${q.r}, dài ${q.m}: dùng được ${q.len}`, `Run with remainder ${q.r}, length ${q.m}: use ${q.len}`], [`Bước = ${k} / gcd(${q.r}, ${k}) = ${q.step}. Độ dài dạng 1 + bội của ${q.step}, không quá ${q.m}: <b>${q.len}</b>. Dài nhất tới giờ ${q.best}.`, `Step = ${k} / gcd(${q.r}, ${k}) = ${q.step}. Lengths 1 + a multiple of ${q.step}, up to ${q.m}: <b>${q.len}</b>. Longest so far ${q.best}.`], { rem: true, run: q, win: [q.l, q.len], best: q.best, lines: [0, 1, 2, 3] }));
    end([`Đoạn dài nhất có <b>${num(answer)}</b> số.`, `The longest has <b>${numE(answer)}</b> number${es(answer)}.`], ["Mỗi số thuộc một khúc, mỗi khúc tính một lần gcd: gần như <b>O(n)</b>.", "Each number is in one run and each run needs one gcd: practically <b>O(n)</b>."], ["Hãy <b>viết điều kiện ra bằng số dư</b>. Một câu nghe rắc rối tách thành hai điều đơn giản.", "<b>Rewrite the condition with remainders</b>. A tangled sentence splits into two simple facts."], { rem: true, win: [win.l, answer], lines: [4] });
    return { answer, steps, A, k };
  },

  draw(st, g, { A, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const hit = (i) => st.win && i >= st.win[0] && i < st.win[0] + st.win[1], q = st.run, inn = (i) => q && i >= q.l && i < q.l + q.m, hue = (i) => "g" + A[i] % k % 5;
    note("cap", [`k = ${k}`, `k = ${k}`]); cells("a", A, (v, i) => (hit(i) ? "g2!" : inn(i) ? "g2~" : q ? "-" : ""), { idx: !st.rem });
    if (st.rem) { note("rn", [`số dư khi chia cho ${k}`, `remainder modulo ${k}`]); cells("r", A.map((v) => v % k), (v, i) => hue(i) + (q && !inn(i) ? "-" : ""), { h: 30, size: 16 }); }
    if (st.win) { const w = A.slice(st.win[0], st.win[0] + st.win[1]), S = w.reduce((a, b) => a + b, 0); note("sn", [`tổng ${S}, bỏ từng số còn lại:`, `sum ${S}, after dropping each:`]); chips("s", w.map((x) => S - x), (v) => (v % k ? "red" : "g2"), { size: 14 }); if (st.best && !st.done) chips("b", [[`dài nhất tới giờ ${st.best}`, `longest so far ${st.best}`]], () => ""); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
