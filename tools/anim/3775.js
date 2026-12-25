const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3775, Reverse Words With Same Vowel Count. Count the vowels of the first word, then treat every later word on its own: same count, swap its ends inwards until it is reversed; otherwise leave it. Viewers play, pause, step or scrub, switch language, change speed and try random sentences.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["over the river we ran home"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cat and mice"] },
    ex1: { name: ["Chỉ có một từ", "A single word"], input: ["single"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = () => arr(r(1, 5), () => "aeioubcdfg"[r(0, 9)]).join(""); return [arr(r(1, 5), w).join(" ")];
  },
  code: [
    ["tách câu thành các từ", "split the sentence into words"],
    ["mốc = số nguyên âm của từ đầu", "target = vowels in the first word"],
    ["với mỗi từ từ thứ hai trở đi:", "for each word from the second on:"],
    ["    nếu số nguyên âm = mốc:", "    if its vowels = target:"],
    ["        đảo ngược từ đó", "        reverse that word"],
    ["return ghép các từ bằng dấu cách", "return the words joined by spaces"],
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const w = s.split(" "), n = w.length, vo = (x) => [...x].filter((c) => "aeiou".includes(c)).length, V = w.map(vo), rv = w.map((x, i) => (i && V[i] === V[0] ? [...x].reverse().join("") : x)), answer = rv.join(" "), cut = (x) => (x.length > 40 ? x.slice(0, 40) + "…" : x), k = V.filter((v, i) => i && v === V[0]).length;
    push(0, ["Đảo các từ giống từ đầu", "Reverse words that match the first"], [`Từ đầu <b>${w[0]}</b> có ${V[0]} nguyên âm. Từ nào phía sau cũng có ${V[0]} thì bị <b>đảo ngược</b>.`, `The first word <b>${w[0]}</b> has ${V[0]} vowel${es(V[0])}. Later words that also have ${V[0]} get <b>reversed</b>.`], { t: 0 });
    push(0, [`Có ${k} từ bị đảo`, `${k} word${es(k)} ${k === 1 ? "is" : "are"} reversed`], [`Kết quả: <b>${cut(answer)}</b>`, `Result: <b>${cut(answer)}</b>`], { t: n });
    push(1, ["Đảo luôn cả từ đầu?", "Reverse the first word too?"], ["Không. Nó có cùng số nguyên âm với chính nó, nhưng đề nói <b>giữ nguyên</b>.", "No. It matches itself, but the task says it <b>stays as is</b>."], { t: 0, at: 0 });
    push(1, ["Chữ y có phải nguyên âm?", "Is y a vowel?"], ["Không. Chỉ có năm chữ <b>a, e, i, o, u</b>.", "No. Only five letters count: <b>a, e, i, o, u</b>."], { t: 0 });
    push(2, [`Từ đầu: ${w[0]}`, `First word: ${w[0]}`], [`Mốc là <b>${V[0]}</b> nguyên âm.`, `The target is <b>${V[0]}</b> vowel${es(V[0])}.`], { t: 1, at: 0, cnt: 1, lines: [0, 1] });
    for (let i = 1; i < Math.min(n, 9); i++) { const ok = V[i] === V[0]; push(2, [`Từ "${w[i]}": ${V[i]} nguyên âm`, `Word "${w[i]}": ${V[i]} vowel${es(V[i])}`], ok ? ["Bằng mốc: <b>sẽ đảo</b>.", "Equal to the target: <b>reverse it</b>."] : [`Khác ${V[0]}: <b>giữ nguyên</b>.`, `Not ${V[0]}: <b>leave it</b>.`], { t: ok ? i : i + 1, at: i, cnt: i + 1, lines: [2, 3] }); if (ok) push(2, [`${w[i]} → ${rv[i]}`, `${w[i]} → ${rv[i]}`], w[i].length < 2 ? ["Từ một chữ, đảo xong <b>vẫn vậy</b>.", "One letter: reversing <b>changes nothing</b>."] : [`Đổi chỗ hai đầu rồi tiến vào giữa: <b>${Math.floor(w[i].length / 2)}</b> lần đổi.`, `Swap the two ends and move inwards: <b>${Math.floor(w[i].length / 2)}</b> swap${es(Math.floor(w[i].length / 2))}.`], { t: i + 1, at: i, cnt: i + 1, sw: i, lines: [4] }); }
    if (n === 1) push(2, ["Không còn từ nào phía sau", "No word follows"], ["Câu giữ nguyên.", "The sentence stays the same."], { t: 1, cnt: 1, lines: [2] });
    end([`<b>${cut(answer)}</b>`, `<b>${cut(answer)}</b>`], ["Mỗi chữ được đọc vài lần: <b>thời gian tuyến tính</b>.", "Each letter is read a few times: <b>linear time</b>."], ["Đảo tại chỗ? <b>Hai con trỏ</b> từ hai đầu đi vào giữa.", "Reversing in place? <b>Two pointers</b> moving in from the ends."], { t: n, cnt: n, lines: [5] });
    return { answer, steps, w, V, rv, n };
  },

  draw(st, g, { w, V, rv, n }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const L = Math.max(...w.map((x) => x.length)), c = Math.min(34, (W - 92) / L), x0 = 6 + Math.max(0, (W - 92 - c * L) / 2); note("h", ["cam: nguyên âm; bên phải: số nguyên âm", "orange: vowels; on the right: how many"], { size: 13 });
    const y0 = y; w.slice(0, 9).forEach((x, i) => { const yy = y0 + i * 36 + 20, cur = i < st.t ? rv[i] : x, m = x.length, chg = i < st.t && i && V[i] === V[0]; if (i === st.sw) for (let a = 0; a < Math.floor(m / 2); a++) g.line("s" + a, x0 + (a + 0.5) * c, yy + 17, x0 + (m - a - 0.5) * c, yy + 17, { c: "g2", w: 1.8, bend: -(9 - a * 3) }); [...cur].forEach((h, a) => g.box(`l${i}_${a}`, x0 + (a + 0.5) * c, yy, c - 4, 28, { t: h, size: Math.min(16, c * 0.62), bold: true, r: 5, ...look(("aeiou".includes(h) ? "g1" : chg ? "g2" : "") + (i === st.at ? "!" : "")) })); if (st.cnt == null || i < st.cnt) g.box("v" + i, W - 60, yy, 28, 26, { t: V[i], size: 15, bold: true, r: 13, ...look(i === 0 ? "g3!" : V[i] === V[0] ? "g2!" : "") }); if (st.cnt == null ? false : i && i < st.cnt) g.text("e" + i, W - 24, yy, V[i] === V[0] ? ["đảo", "flip"] : ["giữ", "keep"], { size: 13, bold: V[i] === V[0], c: V[i] === V[0] ? "g2" : undefined }); });
    y = y0 + Math.min(n, 9) * 36 + 6; if (st.done) { const t = rv.join(" "); ans(t.length > 34 ? t.slice(0, 33) + "…" : t); }
    g.text("floor", 0, y, "");
  },
};
