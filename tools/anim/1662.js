const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1662, Check If Two String Arrays are Equivalent. Walk both lists letter by letter, jumping to the next word when one ends. The cuts between words do not matter. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 8 letters cut in two different ways, sometimes with one letter changed.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["ab", "c", "de"], ["a", "bcd", "e"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["a", "cb"], ["ab", "c"]] },
    ex1: { name: ["Một bên ngắn hơn", "One side is shorter"], input: [["ab"], ["abc"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const s = arr(r(4, 8), () => "abc"[r(0, 2)]).join(""), cut = (t) => { const o = []; for (let i = 0; i < t.length; ) { const k = r(1, 3); o.push(t.slice(i, i + k)); i += k; } return o; }; let t = s; if (!r(0, 2)) { const i = r(0, s.length - 1); t = s.slice(0, i) + "abc"[r(0, 2)] + s.slice(i + 1); } return [cut(s), cut(t)];
  },
  code: [
    "i = a = j = b = 0         # word and letter in each list",
    "while i < len(word1) and j < len(word2):",
    "    if word1[i][a] != word2[j][b]:",
    "        return False",
    "    a += 1",
    "    if a == len(word1[i]): i, a = i + 1, 0",
    "    b += 1",
    "    if b == len(word2[j]): j, b = j + 1, 0",
    "return i == len(word1) and j == len(word2)",
  ],

  record([P, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const f = (L) => L.flatMap((w, i) => [...w].map((c, j) => [c, i, j, j === w.length - 1])), A = f(P), B = f(Q), S = []; let k = 0; while (k < A.length && k < B.length) { const ok = A[k][0] === B[k][0]; S.push({ k, ok }); if (!ok) break; k++; } const cut = S.length && !S[S.length - 1].ok, answer = !cut && A.length === B.length; if ((P.join("") === Q.join("")) !== answer) throw new Error("differs from joining");
    const toy = Math.max(A.length, B.length) <= 11, wi = P.findIndex((w, i) => w !== Q[i]), same = P.length === Q.length && wi < 0, T = (L) => "[" + L.slice(0, 5).map((w) => (w.length > 8 ? w.slice(0, 7) + "…" : w)).join(", ") + (L.length > 5 ? ", …" : "") + "]";
    push(0, ["Nối lại có giống nhau không?", "Are they equal once joined?"], ["Nối các từ của mỗi danh sách theo thứ tự. Hai chuỗi thu được có <b>giống hệt</b> nhau không?", "Join the words of each list in order. Are the two strings <b>identical</b>?"], {});
    push(0, answer ? ["Giống nhau", "They are equal"] : ["Khác nhau", "They differ"], answer ? [`Cả hai đều ra “${A.length > 14 ? P.join("").slice(0, 13) + "…" : P.join("")}”.`, `Both give “${A.length > 14 ? P.join("").slice(0, 13) + "…" : P.join("")}”.`] : cut ? [`Lệch ở chữ thứ ${num(k + 1)}.`, `They part at letter ${numE(k + 1)}.`] : ["Một bên hết chữ trước.", "One side runs out of letters first."], answer ? { upto: k, all: true } : cut ? { upto: k, bad: k } : { upto: k, tail: true });
    push(1, ["So từng từ với từng từ?", "Compare word by word?"], same ? ["Ở đây không sao, nhưng cùng một chuỗi có thể bị <b>cắt khác nhau</b>: [ab, c] và [a, bc].", "It does no harm here, but the same string can be <b>cut differently</b>: [ab, c] and [a, bc]."] : answer ? [`${wi >= 0 && Q[wi] ? `“${P[wi].slice(0, 9)}” khác “${Q[wi].slice(0, 9)}”` : "Số từ khác nhau"}, thế là trả lời sai. Chuỗi giống nhau, chỉ có <b>chỗ cắt khác nhau</b>.`, `${wi >= 0 && Q[wi] ? `“${P[wi].slice(0, 9)}” is not “${Q[wi].slice(0, 9)}”` : "The word counts differ"}, so it says no. That is wrong: only the <b>cuts</b> differ.`] : ["Ở đây tình cờ đúng. Nhưng [ab, c] và [a, bc] nối lại <b>giống nhau</b> dù từng từ khác nhau.", "It happens to be right here. But [ab, c] and [a, bc] are <b>equal once joined</b>, though no word matches."], { red: !same && answer });
    push(1, ["Đi song song trên hai bên", "Walk both sides together"], ["Nối thật thì đúng nhưng <b>tốn thêm bộ nhớ</b>. Chỉ cần hai con trỏ (từ, chữ); hết từ thì sang <b>đầu từ kế tiếp</b>.", "Really joining works but <b>costs extra memory</b>. Two (word, letter) pointers are enough; at the end of a word, go to the <b>start of the next</b>."], {});
    if (toy) { S.forEach((e) => { const x = A[e.k], z = B[e.k], h = [x[3], z[3]]; push(2, e.ok ? [`${x[0]} = ${z[0]}: khớp`, `${x[0]} = ${z[0]}: match`] : [`${x[0]} ≠ ${z[0]}: dừng ngay`, `${x[0]} ≠ ${z[0]}: stop here`], !e.ok ? ["Trả về sai, không cần xem tiếp.", "Return false; no need to read on."] : h[0] && h[1] ? ["Cả hai bên cùng hết từ.", "Both sides finish a word."] : h[0] ? ["Bên trên hết từ, sang từ kế tiếp.", "The top finishes a word and moves to the next."] : h[1] ? ["Bên dưới hết từ, sang từ kế tiếp.", "The bottom finishes a word and moves to the next."] : ["Cả hai đi tiếp trong từ đang đọc.", "Both move on within their words."], { upto: e.k, k: e.k, bad: e.ok ? undefined : e.k, lines: e.ok ? [1, 2, 4, ...(h[0] ? [5] : []), 6, ...(h[1] ? [7] : [])] : [1, 2, 3] }); });
      if (!cut) push(2, answer ? ["Cả hai cùng hết", "Both end together"] : ["Một bên hết trước", "One side ends first"], answer ? ["Không còn chữ nào thừa.", "No letter is left over."] : ["Còn chữ thừa nên <b>độ dài khác nhau</b>.", "Letters are left over, so the <b>lengths differ</b>."], answer ? { upto: k, lines: [8] } : { upto: k, tail: true, lines: [8] }); }
    else push(2, ["So từng chữ một", "Compare letter by letter"], [`${num(S.length)} lần so.`, `${numE(S.length)} comparison${es(S.length)}.`], { lines: [1, 2, 4, 5, 6, 7] });
    end(answer ? ["<b>Đúng</b>.", "<b>True</b>."] : ["<b>Sai</b>.", "<b>False</b>."], ["Mỗi chữ so một lần: <b>O(tổng độ dài)</b>, thêm <b>O(1)</b> bộ nhớ.", "Each letter is compared once: <b>O(total length)</b>, with <b>O(1)</b> extra memory."], ["Dữ liệu bị cắt thành nhiều khúc? Dùng <b>con trỏ hai cấp</b> (khúc, vị trí) để đi như trên một dãy liền.", "Data cut into chunks? A <b>two-level pointer</b> (chunk, position) walks it as if it were one piece."], answer ? { upto: k, all: true } : cut ? { upto: k, bad: k } : { upto: k, tail: true });
    return { answer, steps, A, B, toy, k };
  },

  draw(st, g, { A, B, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(chuỗi dài, không vẽ)", "(strings too long to draw)"]); else {
      const n = Math.max(A.length, B.length), c = Math.min(44, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, K = ["g0", "g3", "g4"];
      [["a", A, "word1"], ["b", B, "word2"]].forEach(([id, L, t], r0) => { note("h" + id, t, { size: 13 }); const Y = y + 22; L.forEach(([ch, w, j, e], i) => { if (!j) { let z = i; while (!L[z][3]) z++; g.box(id + "w" + w, (X(i) + X(z)) / 2, Y, (z - i + 1) * c - 4, 42, { r: 9, layer: 0, ...look(st.red ? "red" : K[w % 3] + "-") }); }
          g.box(id + i, X(i), Y, c - 14, 30, { t: ch, size: 18, bold: true, r: 5, ...look(i === st.bad ? "red#" : i === st.k ? "g1#" : st.upto !== undefined && i < st.upto ? "g2" : st.tail && i >= st.upto ? "red#" : "line") }); }); y += 58; });
      note("k", ["mỗi khung là một từ", "each frame is one word"], { size: 13 });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
