const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1437, Check If All 1's Are at Least Length K Places Away. If every neighbouring pair of ones is far enough apart, all pairs are. So remember only the last one seen and count the zeros since then. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 10 zeros and ones.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 0, 0, 1, 0, 0, 1, 0, 1], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 0, 0, 1, 0, 0, 1], 2] },
    ex1: { name: ["Không cần cách nhau", "No gap needed"], input: [[1, 1, 0, 1], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 10), () => (r(0, 2) ? 0 : 1)), r(0, 3)];
  },
  code: [
    "last = None    # place of the previous 1",
    "for i, x in enumerate(nums):",
    "    if x == 1:",
    "        if last is not None and i - last - 1 < k: return False",
    "        last = i",
    "return True",
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, one = A.map((x, i) => (x ? i : -1)).filter((i) => i >= 0), toy = n <= 14; let bad = -1; for (let j = 1; j < one.length && bad < 0; j++) if (one[j] - one[j - 1] - 1 < K) bad = j;
    const answer = bad < 0; { let ok = true; for (let a = 0; a < one.length && a < 200; a++) for (let b = a + 1; b < one.length && b < 200; b++) if (one[b] - one[a] - 1 < K) ok = false; if (one.length < 200 && ok !== answer) throw new Error("differs from every pair"); }
    const off = one.findIndex((p, j) => j && p - one[j - 1] === K && K > 0), wrong = !answer && !one.some((p, j) => j && p - one[j - 1] < K);
    push(0, [`Các số 1 có cách nhau ít nhất ${num(K)} số 0?`, `Are the ones at least ${numE(K)} zero${es(K)} apart?`], [`Giữa <b>mọi</b> cặp số 1 phải có từ ${num(K)} số 0 trở lên.`, `Between <b>every</b> pair of ones there must be ${numE(K)} or more zeros.`]);
    push(0, answer ? ["Đúng: mọi cặp đều đủ xa", "Yes: every pair is far enough"] : ["Không: có cặp quá gần", "No: one pair is too close"], answer ? ["Không cặp nào vi phạm.", "No pair breaks the rule."] : [`Vị trí ${num(one[bad - 1])} và ${num(one[bad])} chỉ cách nhau <b>${num(one[bad] - one[bad - 1] - 1)}</b> số 0.`, `Positions ${numE(one[bad - 1])} and ${numE(one[bad])} have only <b>${numE(one[bad] - one[bad - 1] - 1)}</b> zero${es(one[bad] - one[bad - 1] - 1)} between them.`], answer ? {} : { a: one[bad - 1], b: one[bad] });
    push(1, ["Lấy hiệu hai vị trí?", "Subtract the two positions?"], off > 0 ? [`${num(one[off])} − ${num(one[off - 1])} = ${num(K)}, tưởng là đủ. Nhưng ở giữa chỉ có <b>${num(K - 1)}</b> số 0. Phải <b>trừ thêm 1</b>.${wrong ? " Làm vậy ra kết quả sai." : ""}`, `${numE(one[off])} − ${numE(one[off - 1])} = ${numE(K)}, which looks enough. But only <b>${numE(K - 1)}</b> zero${es(K - 1)} lie${K === 2 ? "s" : ""} between. <b>Subtract 1 more</b>.${wrong ? " That slip gives the wrong answer." : ""}`] : ["Vị trí 3 và 5 có hiệu là 2, nhưng ở giữa chỉ có <b>một</b> số 0. Phải <b>trừ thêm 1</b>.", "Positions 3 and 5 differ by 2, but only <b>one</b> zero lies between. <b>Subtract 1 more</b>."], off > 0 ? { a: one[off - 1], b: one[off] } : {});
    push(1, ["Chỉ cần xét hai số 1 liền nhau", "Only neighbouring ones matter"], ["Cặp liền nhau đã đủ xa thì cặp cách quãng <b>còn xa hơn</b>. Vậy chỉ nhớ số 1 <b>gần nhất</b> vừa gặp.", "If neighbours are far enough, other pairs are <b>even further</b>. So remember only the <b>latest</b> 1."]);
    if (toy) { if (!one.length) push(2, ["Không có số 1 nào", "There are no ones"], ["Không có cặp nào để xét.", "There is no pair to check."], { lines: [0, 1, 2] });
      one.slice(0, bad < 0 ? undefined : bad + 1).forEach((p, j) => { const z = j ? p - one[j - 1] - 1 : 0; push(2, !j ? [`Số 1 đầu tiên ở vị trí ${num(p)}`, `The first 1 is at ${numE(p)}`] : [`Ở giữa có ${num(z)} số 0: ${z >= K ? "đủ" : "thiếu"}`, `${numE(z)} zero${es(z)} between: ${z >= K ? "enough" : "too few"}`], !j ? ["Chưa có số 1 nào trước nó, chỉ cần nhớ lại.", "No 1 came before it, so just remember it."] : z >= K ? [`${num(p)} − ${num(one[j - 1])} − 1 = ${num(z)} ≥ ${num(K)}. Giờ nhớ vị trí <b>${num(p)}</b>.`, `${numE(p)} − ${numE(one[j - 1])} − 1 = ${numE(z)} ≥ ${numE(K)}. Now remember <b>${numE(p)}</b>.`] : [`Cần ${num(K)}. <b>Dừng ngay</b>, trả về sai.`, `${numE(K)} needed. <b>Stop at once</b> and return false.`], { a: j ? one[j - 1] : undefined, b: p, lines: !j ? [0, 1, 2, 4] : z >= K ? [1, 2, 3, 4] : [1, 2, 3] }); });
      if (answer && one.length) push(2, ["Hết mảng, không cặp nào phạm luật", "The array ends, no pair broke the rule"], ["Trả về đúng.", "Return true."], { lines: [5] }); }
    else push(2, ["Đi qua từng số 1", "Go from one 1 to the next"], [`${num(one.length)} số 1.`, `${numE(one.length)} one${es(one.length)}.`], { lines: [1, 2, 3, 4] });
    end(answer ? ["<b>Đúng</b>.", "<b>True</b>."] : ["<b>Sai</b>.", "<b>False</b>."], ["Đi một lượt, nhớ một vị trí: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass, one position to remember: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Điều kiện cho <b>mọi cặp</b> thường rút về <b>cặp kề nhau</b>. Bài 219 cũng chỉ nhớ lần gặp gần nhất.", "A rule for <b>every pair</b> often comes down to <b>neighbours</b>. Problem 219 also remembers only the latest place."], answer ? {} : { a: one[bad - 1], b: one[bad] });
    return { answer, steps, A, K, n, toy };
  },

  draw(st, g, { A, K, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
      y += 40;
      const has = st.a !== undefined && st.b !== undefined, z = has ? st.b - st.a - 1 : 0, ok = z >= K, R = cells("a", A, (v, i) => (i === st.a || i === st.b ? "g1#" : has && i > st.a && i < st.b ? (ok ? "g2" : "red") : v ? "g0" : "line"), { h: 38, max: 48 });
      if (has) { g.line("arc", R.X(st.a), R.y - 24, R.X(st.b), R.y - 24, { c: ok ? "g2" : "red", w: 2.4, bend: 14 }); }
      y += 6;
      note("k", has ? [`ở giữa: ${z} số 0    cần: ${K}`, `between: ${z}    needed: ${K}`] : [`cần cách nhau: ${K} số 0`, `needed: ${K} between ones`], { size: 14.5, bold: true, c: has ? (ok ? "g2" : "red") : undefined });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
