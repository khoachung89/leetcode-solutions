const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3545, Minimum Deletions for At Most K Distinct Characters. Deleting some copies of a letter does not remove it from the string, so each letter is kept whole or deleted whole. Delete the rarest letters until k are left. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 6 to 11 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cabbacbd", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["yyyzz", 1] },
    ex1: { name: ["Đã đủ ít chữ", "Already few enough"], input: ["aabb", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(3, 5); return [arr(r(6, 11), () => "abcde"[r(0, m - 1)]).join(""), r(1, 3)];
  },
  code: [
    "freq = sorted(Counter(s).values())",
    "extra = len(freq) - k",
    "if extra <= 0:",
    "    return 0",
    "return sum(freq[:extra])",
  ],

  record([S, K]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, ab = [...new Set(S)].sort(), cnt = Object.fromEntries(ab.map((c) => [c, S.split(c).length - 1])), ord = [...ab].sort((a, b) => cnt[a] - cnt[b] || (a < b ? -1 : 1)), D = ab.length, ex = Math.max(0, D - K);
    let answer = ord.slice(0, ex).reduce((a, c) => a + cnt[c], 0);
    if (D <= 12) { let b = n; for (let m = 0; m < 1 << D; m++) { let q = 0, keep = 0; ab.forEach((c, i) => { if (m >> i & 1) keep++; else q += cnt[c]; }); if (keep <= K) b = Math.min(b, q); } if (b !== answer) throw new Error("greedy differs from trying every set of letters"); }
    const del = ord.slice(0, ex), bad = []; { let left = ex; for (const c of [...ord]) { if (!left) break; for (let i = n - 1; i >= 0 && left; i--) if (S[i] === c) { bad.push(i); left--; if (cnt[c] > 1 && ex > 1) continue; } } } const rest = new Set([...S].filter((_, i) => !bad.includes(i))).size, q = (c) => `“${c}”`;
    push(0, [`Giữ nhiều nhất ${K} loại chữ cái`, `Keep at most ${K} different letter${es(K)}`], ["Được xóa ký tự ở bất cứ đâu. Hỏi phải xóa <b>ít nhất mấy ký tự</b>.", "Characters may be deleted anywhere. What is the <b>smallest number of deletions</b>?"], { m: 0 });
    push(0, [`Xóa ${answer} ký tự`, `Delete ${answer} character${es(answer)}`], ex ? [`Chuỗi có ${D} loại chữ. Xóa sạch ${del.map(q).join(", ")} thì còn ${K}.`, `The string has ${D} different letters. Deleting every ${del.map(q).join(", ")} leaves ${K}.`] : [`Chuỗi chỉ có ${D} loại chữ, không quá ${K}.`, `The string has only ${D} different letter${es(D)}, no more than ${K}.`], { m: 0, gone: del });
    push(1, ex ? [`Thừa ${ex} loại, vậy xóa ${ex} ký tự?`, `${ex} letter${es(ex)} too many, so ${ex} deletion${es(ex)}?`] : ["Thừa mấy loại thì xóa bấy nhiêu ký tự?", "One deletion for each extra letter?"], ex && rest > K ? [`Xóa ${ex} ký tự tô đỏ rồi vẫn còn <b>${rest} loại chữ</b>. Xóa một bản mà bản khác còn đó thì chữ ấy <b>chưa mất</b>.`, `Delete the ${ex} character${es(ex)} in red and <b>${rest} different letters</b> remain. If another copy is still there, the letter <b>is not gone</b>.`] : ["Chỉ đúng khi mỗi chữ thừa có đúng một bản. Còn bản nào thì chữ ấy <b>chưa mất</b>.", "That is right only if each extra letter has a single copy. While a copy remains, the letter <b>is not gone</b>."], { m: 0, bad: ex && rest > K ? bad : [] });
    push(1, ["Mỗi chữ: giữ hết hoặc xóa sạch", "Each letter: keep all or delete all"], ["Xóa dở dang chỉ phí công. Vậy nên xóa sạch những chữ <b>hiếm nhất</b>, vì chúng tốn ít lần xóa nhất.", "Deleting only some copies is wasted work. So wipe out the <b>rarest</b> letters, as they take the fewest deletions."], { m: 0 });
    push(2, ["Đếm từng chữ", "Count each letter"], [`Có <b>${D}</b> loại chữ cái.`, `There ${D === 1 ? "is" : "are"} <b>${D}</b> different letter${es(D)}.`], { m: 1, o: ab, lines: [0] });
    push(2, ["Xếp từ hiếm nhất tới nhiều nhất", "Sort from rarest to most common"], ["Chữ hiếm nằm trên cùng. Bằng nhau thì chữ nào trước cũng được.", "The rare letters are on top. Ties may go either way."], { m: 1, o: ord, lines: [0] });
    push(2, ex ? [`${D} − ${K} = ${ex}: phải bỏ ${ex} loại chữ`, `${D} − ${K} = ${ex}: ${ex} letter${es(ex)} must go`] : [`${D} ≤ ${K}: không phải bỏ chữ nào`, `${D} ≤ ${K}: no letter has to go`], ex ? [`Lấy <b>${ex} hàng trên cùng</b>.`, `Take the <b>top ${ex === 1 ? "row" : ex + " rows"}</b>.`] : ["Trả về <b>0</b>.", "Return <b>0</b>."], { m: 1, o: ord, mark: ex, lines: ex ? [1] : [1, 2, 3] });
    let tot = 0; del.forEach((c, i) => { tot += cnt[c]; push(2, [`Xóa sạch ${q(c)}: ${cnt[c]} lần xóa`, `Delete every ${q(c)}: ${cnt[c]} deletion${es(cnt[c])}`], [`Tổng cộng <b>${tot}</b>. Còn ${D - i - 1} loại chữ.`, `That makes <b>${tot}</b> in all. ${D - i - 1} different letter${es(D - i - 1)} left.`], { m: 1, o: ord, mark: ex, gone: del.slice(0, i + 1), cur: c, tot, lines: [4] }); });
    end([ex ? `Phải xóa ít nhất <b>${answer}</b> ký tự.` : "Không phải xóa gì: <b>0</b>.", ex ? `At least <b>${answer}</b> deletion${es(answer)}.` : "Nothing to delete: <b>0</b>."], ["Đếm <b>O(n)</b>, sắp xếp nhiều nhất 26 số đếm.", "Counting is <b>O(n)</b>, then at most 26 counts are sorted."], ["Muốn bớt <b>số loại</b> với ít công nhất: đếm, sắp xếp, bỏ loại <b>ít nhất</b> trước. Bài 1481 cùng ý này.", "To reduce the <b>number of kinds</b> with the least work: count, sort, drop the <b>rarest</b> first. Problem 1481 uses the same idea."], { m: 1, o: ord, gone: del });
    return { answer, steps, S, K, cnt, ord };
  },

  draw(st, g, { S, K, cnt, ord, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const gone = st.gone || [], bad = st.bad || [], col = ["g0", "g3", "g4", "g1", "soft"];
    cells("a", [...S], (v, i) => (bad.includes(i) ? "red#" : gone.includes(v) ? "red~" : st.gone ? "g2" : "g0"), { max: 44, h: 36, idx: false });
    if (bad.length || gone.length) { const n = S.length, c = Math.min(44, (W - 14) / n); [...S].forEach((v, i) => { if (gone.includes(v)) g.line("x" + i, W / 2 + (i - (n - 1) / 2) * c - 10, y - 19, W / 2 + (i - (n - 1) / 2) * c + 10, y - 39, { c: "red", w: 2, layer: 2 }); }); }
    y += 8;
    if (st.m === 1) { const u = Math.min(20, (W - 150) / Math.max(...Object.values(cnt))); g.text("h", 8, y + 6, ["chữ", "letter"], { size: 13, a: "start" }); g.text("h2", 66, y + 6, ["số bản", "copies"], { size: 13, a: "start" }); y += 20;
    st.o.forEach((v, i) => { const off = gone.includes(v), c = off ? "red" : st.mark > i ? "g1" : st.done ? "g2" : "g0", yy = y + 15; g.box("v" + v, 28, yy, 34, 26, { t: v, size: 17, bold: true, r: 6, c, on: v === st.cur, dash: off }); for (let j = 0; j < cnt[v]; j++) g.box("q" + v + "_" + j, 66 + (j + .5) * u, yy, u - 3, u - 3, { t: "", r: 3, c, fill: off ? "tint" : "solid", dash: off }); g.text("n" + v, 76 + cnt[v] * u, yy, off ? [cnt[v] + " (xóa)", cnt[v] + " (deleted)"] : cnt[v], { size: 14.5, bold: true, a: "start", c: off ? "red" : "ink" }); y += 32; }); y += 4; if (st.tot) note("tt", [`đã xóa: ${st.tot}`, `deleted: ${st.tot}`], { size: 15, bold: true, c: "red" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
