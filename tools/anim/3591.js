const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3591, Check if Any Element Has Prime Frequency. Count how often each value appears, then test each count for being prime. A count of 1 is not prime, and neither is 4. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 6 to 11 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 4, 2, 4, 7, 7, 4, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 4]] },
    ex1: { name: ["Đếm được 3 lần", "A count of 3"], input: [[6, 5, 6, 5, 6, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4); return [arr(r(6, 11), () => r(1, m))];
  },
  code: [
    "count = Counter(nums)",
    "for f in count.values():",
    "    d = 2",
    "    while d * d <= f and f % d: d += 1",
    "    if f >= 2 and d * d > f:",
    "        return True",
    "return False",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, vals = [...new Set(A)], cnt = vals.map((v) => A.filter((x) => x === v).length), divs = (f) => Array.from({ length: f }, (_, i) => i + 1).filter((d) => f % d === 0).length;
    const answer = cnt.some((f) => divs(f) === 2);
    const isP = (f) => { if (f < 2) return false; for (let d = 2; d * d <= f; d++) if (f % d === 0) return false; return true; };
    if (cnt.some(isP) !== answer) throw new Error("trial division differs from counting divisors");
    const w = cnt.findIndex((f) => isP(f)), V = String(answer), one = cnt.indexOf(1), rep = cnt.findIndex((f) => f > 1 && !isP(f)), lo = (f) => { let d = 2; while (f % d) d++; return d; };
    push(0, ["Có giá trị nào xuất hiện một số lần nguyên tố?", "Does any value appear a prime number of times?"], ["Số nguyên tố là 2, 3, 5, 7, 11… Ta xét <b>số lần xuất hiện</b>, không xét bản thân giá trị.", "The primes are 2, 3, 5, 7, 11… We look at <b>how often</b> a value appears, not at the value itself."], { m: 0 });
    push(0, [`Đáp án: ${V}`, `The answer: ${V}`], w < 0 ? [`Các số lần xuất hiện là <b>${cnt.join(", ")}</b>. Không số nào nguyên tố.`, `The counts are <b>${cnt.join(", ")}</b>. None of them is prime.`] : [`Giá trị ${vals[w]} xuất hiện <b>${cnt[w]} lần</b>, mà ${cnt[w]} là số nguyên tố.`, `The value ${vals[w]} appears <b>${cnt[w]} times</b>, and ${cnt[w]} is prime.`], { m: 0, hit: w });
    push(1, ["Cứ lặp lại là được? Một lần cũng được?", "Is any repeat enough? Is once enough?"], [(rep >= 0 ? `Không: ${vals[rep]} lặp lại ${cnt[rep]} lần, nhưng ${cnt[rep]} = ${lo(cnt[rep])} × ${cnt[rep] / lo(cnt[rep])}. ` : "Không: lặp lại 4 lần thì 4 = 2 × 2. ") + (one >= 0 ? `Còn ${vals[one]} xuất hiện 1 lần, mà <b>1 không phải số nguyên tố</b>.` : "Và <b>1 không phải số nguyên tố</b>."), (rep >= 0 ? `No: ${vals[rep]} appears ${cnt[rep]} times, but ${cnt[rep]} = ${lo(cnt[rep])} × ${cnt[rep] / lo(cnt[rep])}. ` : "No: a value may appear 4 times, and 4 = 2 × 2. ") + (one >= 0 ? `And ${vals[one]} appears once, but <b>1 is not prime</b>.` : "And <b>1 is not prime</b>.")], { m: 1 });
    push(1, ["Tách thành hai câu hỏi", "Split it into two questions"], ["Mỗi giá trị xuất hiện <b>mấy lần</b>? Rồi: số lần đó có chia được cho số nào từ 2 trở lên, nhỏ hơn chính nó, không?", "<b>How many times</b> does each value appear? Then: can that count be divided by something from 2 up, smaller than itself?"], { m: 1 });
    push(2, ["Đếm mỗi giá trị một lượt", "Count every value in one pass"], [`Có ${vals.length} giá trị khác nhau, nên có ${vals.length} số lần cần kiểm tra.`, `There ${vals.length === 1 ? "is 1 distinct value, so there is 1 count" : `are ${vals.length} distinct values, so there are ${vals.length} counts`} to test.`], { m: 2, k: -1, lines: [0] });
    for (let i = 0; i < vals.length; i++) { const f = cnt[i], p = isP(f); push(2, p ? [`${vals[i]} xuất hiện ${f} lần: nguyên tố`, `${vals[i]} appears ${f} times: prime`] : [`${vals[i]} xuất hiện ${f} lần: không nguyên tố`, `${vals[i]} appears ${f === 1 ? "once" : f + " times"}: not prime`], p ? [f < 4 ? `Thử từ d = 2: 2 × 2 = 4 đã lớn hơn ${f}, không còn gì để thử. <b>Dừng ngay</b>.` : `Không số d nào có d × d ≤ ${f} chia hết ${f}. <b>Dừng ngay</b>.`, f < 4 ? `Start at d = 2: 2 × 2 = 4 is already above ${f}, so nothing is left to try. <b>Stop here</b>.` : `No d with d × d ≤ ${f} divides ${f}. <b>Stop here</b>.`] : f === 1 ? ["Số nguyên tố phải từ <b>2</b> trở lên.", "A prime must be at least <b>2</b>."] : [`${f} chia hết cho ${lo(f)}: ${f} = <b>${lo(f)} × ${f / lo(f)}</b>.`, `${f} can be divided by ${lo(f)}: ${f} = <b>${lo(f)} × ${f / lo(f)}</b>.`], { m: 2, k: i, lines: p ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] }); if (p) break; }
    if (!answer) push(2, ["Hết giá trị, không có số nguyên tố", "No values left, and no prime"], ["Mọi số lần đều đã bị loại.", "Every count has been ruled out."], { m: 2, k: vals.length, lines: [6] });
    end(w < 0 ? ["<b>false</b>: không số lần nào là số nguyên tố.", "<b>false</b>: no count is prime."] : [`<b>true</b>: giá trị ${vals[w]} xuất hiện ${cnt[w]} lần.`, `<b>true</b>: the value ${vals[w]} appears ${cnt[w]} times.`], ["Đếm <b>O(n)</b>. Thử chia mỗi số lần f chỉ tới <b>√f</b>, nên rất ít.", "Counting is <b>O(n)</b>. Each count f is tried only up to <b>√f</b>, which is very little."], ["Câu hỏi về “số lần xuất hiện”: <b>đếm trước</b>, rồi xét các số đếm. Nhớ rằng 1 không phải số nguyên tố.", "A question about “how often”: <b>count first</b>, then look at the counts. Remember that 1 is not prime."], { m: 2, k: w < 0 ? vals.length : w });
    return { answer, steps, A, vals, cnt, ok: cnt.map(isP), lows: cnt.map((f) => (f > 1 && !isP(f) ? lo(f) : 0)) };
  },

  draw(st, g, { A, vals, cnt, ok, lows, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const cur = st.m === 2 && st.k >= 0 && st.k < vals.length ? vals[st.k] : null;
    cells("a", A, (v) => (st.hit >= 0 && v === vals[st.hit] ? "g2#" : v === cur ? (ok[st.k] ? "g2" : "g1") : "g0"), { max: 46, h: 36, idx: false });
    y += 6;
    if (st.m === 2) { g.text("h", 8, y + 6, ["giá trị", "value"], { size: 13, a: "start" }); g.text("h2", 66, y + 6, ["số lần xuất hiện", "how often it appears"], { size: 13, a: "start" }); y += 20;
    const u = Math.min(20, (W - 160) / Math.max(...cnt));
    vals.forEach((v, i) => { const seen = i <= st.k, c = !seen ? "g0" : ok[i] ? "g2" : "red", yy = y + 15; g.box("v" + i, 28, yy, 34, 26, { t: v, size: 16, bold: true, r: 6, c: i === st.k && !st.done ? "g1" : c, on: i === st.k && !st.done }); for (let j = 0; j < cnt[i]; j++) g.box("q" + i + "_" + j, 66 + (j + .5) * u, yy, u - 3, u - 3, { t: "", r: 3, c, fill: "solid" }); g.text("n" + i, 76 + cnt[i] * u, yy, !seen ? String(cnt[i]) : ok[i] ? [cnt[i] + ": nguyên tố", cnt[i] + ": prime"] : lows[i] ? `${cnt[i]} = ${lows[i]} × ${cnt[i] / lows[i]}` : ["1: không", "1: no"], { size: 14, bold: true, a: "start", c: seen ? c : "ink" }); y += 32; }); y += 4; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
