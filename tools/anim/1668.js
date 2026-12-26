const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1668, Maximum Repeating Substring. If the word fits k times in a row, it also fits k − 1 times. So keep adding one more copy until it is no longer found. Viewers play, pause, step or scrub, switch language, change speed and try random texts of 6 to 10 letters, words of 1 to 3.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcabcxabc", "abc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["ababc", "ab"] },
    ex1: { name: ["Từ tự chồng lên nhau", "A word that overlaps itself"], input: ["aaabaaab", "aaab"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = arr(r(1, 3), () => "ab"[r(0, 1)]).join(""); let t = ""; const n = r(6, 10); while (t.length < n) t += r(0, 2) ? w : "ab"[r(0, 1)]; return [t.slice(0, 10), w];
  },
  code: [
    "k, rep = 0, word",
    "while rep in sequence:",
    "    k += 1",
    "    rep += word",
    "return k",
  ],

  record([s, w]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = w.length, n = s.length, S = []; let k = 0; for (;;) { const t = w.repeat(k + 1), at = s.indexOf(t); S.push({ k: k + 1, t, at }); if (at < 0) break; k++; } const answer = k, toy = n <= 14 && m <= 10; { const D = Array(n + 1).fill(0); let b = 0; for (let i = m; i <= n; i++) if (s.slice(i - m, i) === w) { D[i] = D[i - m] + 1; b = Math.max(b, D[i]); } if (b !== answer) throw new Error("differs from the DP"); }
    let cnt = 0; const P = []; for (let i = 0; i + m <= n; i++) if (s.startsWith(w, i)) { cnt++; P.push(i); } const bad = cnt !== answer, A = answer ? S[answer - 1] : null, sh = (t) => (t.length > 14 ? t.slice(0, 13) + "…" : t), last = S[S.length - 1], over = P.some((p, i) => i && p - P[i - 1] < m);
    push(0, ["Từ lặp liền nhau được mấy lần?", "How many times in a row does the word fit?"], [`Viết “${sh(w)}” liền k lần. Tìm <b>k lớn nhất</b> để chuỗi đó nằm trong chuỗi đã cho.`, `Write “${sh(w)}” k times in a row. Find the <b>largest k</b> for which that text appears in the given one.`], {});
    push(0, [`Được ${num(answer)} lần`, `It fits ${answer === 1 ? "once" : numE(answer) + " times"}`], A ? [`“${sh(A.t)}” bắt đầu ở vị trí ${num(A.at)}.`, `“${sh(A.t)}” starts at place ${numE(A.at)}.`] : ["Từ này không xuất hiện lần nào.", "The word does not appear at all."], A ? { at: A.at, len: A.t.length, ok: true } : {});
    push(1, ["Đếm số lần từ xuất hiện?", "Count how often the word appears?"], bad ? [`Xuất hiện <b>${num(cnt)}</b> lần, nhưng ${over ? "chúng <b>chồng lên nhau</b> hoặc cách quãng" : "chúng <b>không nối liền nhau</b>"}. Đáp án là ${num(answer)}.`, `It appears <b>${numE(cnt)}</b> times, but the copies ${over ? "<b>overlap</b> or have gaps" : "are <b>not side by side</b>"}. The answer is ${numE(answer)}.`] : ["Ở đây tình cờ đúng. Thường thì các lần xuất hiện có thể <b>cách nhau</b> hoặc <b>chồng lên nhau</b>.", "It happens to work here. In general the copies may have <b>gaps</b> or <b>overlap</b>."], bad ? { starts: P } : {});
    push(1, ["Lặp k lần được thì k − 1 lần cũng được", "If k copies fit, so do k − 1"], ["Vậy cứ thử <b>1, 2, 3, …</b> và dừng ở lần <b>đầu tiên không thấy</b>. Mỗi lần dùng phép tìm chuỗi có sẵn.", "So try <b>1, 2, 3, …</b> and stop at the <b>first miss</b>. Each try is an ordinary text search."], {});
    if (toy) { S.forEach((e) => push(2, e.at >= 0 ? [`Thử ${num(e.k)} lần: có`, `Try ${numE(e.k)} cop${e.k === 1 ? "y" : "ies"}: found`] : [`Thử ${num(e.k)} lần: không thấy`, `Try ${numE(e.k)} cop${e.k === 1 ? "y" : "ies"}: not found`], e.at >= 0 ? [`“${sh(e.t)}” ở vị trí ${num(e.at)}. Tăng k.`, `“${sh(e.t)}” is at place ${numE(e.at)}. Raise k.`] : [`Dừng, k = <b>${num(answer)}</b>. ${e.t.length > n ? "Chuỗi thử còn dài hơn cả chuỗi đã cho." : "Thêm nữa cũng vô ích."}`, `Stop with k = <b>${numE(answer)}</b>. ${e.t.length > n ? "The test text is longer than the given one." : "More copies cannot help."}`], { t: e.t, at: e.at >= 0 ? e.at : undefined, len: e.t.length, ok: e.at >= 0, miss: e.at < 0, lines: e.at >= 0 ? [...(e.k === 1 ? [0] : []), 1, 2, 3] : [...(e.k === 1 ? [0] : []), 1, 4] })); }
    else push(2, ["Nối thêm từng bản", "Add one copy at a time"], [`Thử tới k = ${num(last.k)}.`, `Tried up to k = ${numE(last.k)}.`], { lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Tối đa n ÷ m lần tìm. Chuỗi dài nhất 100 chữ nên rất nhanh.", "At most n ÷ m searches. With at most 100 letters that is instant."], ["Điều kiện “đúng tới một ngưỡng rồi sai mãi” là <b>đơn điệu</b>: tăng dần rồi dừng ở lần sai đầu tiên, hoặc tìm nhị phân.", "“True up to a point, then false forever” is <b>monotone</b>: go up until the first failure, or use binary search."], A ? { at: A.at, len: A.t.length, ok: true } : {});
    return { answer, steps, s, w, n, m, toy };
  },

  draw(st, g, { s, w, n, m, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(chuỗi dài, không vẽ)", "(text too long to draw)"]); else {
      const c = Math.min(38, (W - 8) / Math.max(n, m)), X = (i) => W / 2 + (i - (n - 1) / 2) * c, sz = Math.min(18, c * .55), Y = y + 20, on = (i) => st.ok && i >= st.at && i < st.at + st.len, K = (j) => (Math.floor(j / m) % 2 ? "g3" : "g2");
      [...s].forEach((ch, i) => g.box("s" + i, X(i), Y, c - 4, 36, { t: ch, size: sz, bold: true, r: 5, ...look(on(i) ? K(i - st.at) + "#" : "g0") }));
      if (st.starts) st.starts.forEach((p, k) => g.box("p" + k, (X(p) + X(p + m - 1)) / 2, Y + 32 + k % 3 * 16, m * c - 10, 10, { r: 4, ...look("red#") }));
      y += 48; if (st.starts) y += 40; else if (st.t !== undefined) { note("h", ["chuỗi đang thử", "text being tried"], { size: 13 }); const L = st.t.length, d = Math.min(c, (W - 8) / L), q = st.miss ? W / 2 - (L - 1) / 2 * d : X(st.at); [...st.t].forEach((ch, j) => g.box("t" + j, q + j * (st.miss ? d : c), y + 18, (st.miss ? d : c) - 4, 34, { t: ch, size: Math.min(sz, d * .6), bold: true, r: 5, ...look(st.miss ? "red" : K(j)) })); y += 40; } else if (!st.done) y += 58;
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
