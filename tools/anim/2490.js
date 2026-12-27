const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2490, Circular Sentence. Every join between two words is a space, so compare the letters on both sides of each space, and compare the first and last letters of the whole sentence for the way back. Viewers play, pause, step or scrub, switch language, change speed and try random short sentences.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["eat tea Apple"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leetcode exercises sound delightful"] },
    ex1: { name: ["Vòng về bị gãy", "The way back fails"], input: ["Time eats salt"] },
    ex2: { name: ["Chỉ một từ", "A single word"], input: ["level"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const f = "abe"[r(0, 2)], k = r(2, 4); let c = f, out = []; for (let i = 0; i < k; i++) { const e = i === k - 1 && r(0, 3) ? f : "abe"[r(0, 2)], s = r(0, 6) ? c : c.toUpperCase(); out.push(s + arr(r(1, 3), () => "lnrst"[r(0, 4)]).join("") + e); c = e; } return [out.join(" ")];
  },
  code: [
    "if sentence[0] != sentence[-1]:",
    "    return False",
    "for i in range(len(sentence)):",
    "    if sentence[i] == \" \" and sentence[i - 1] != sentence[i + 1]:",
    "        return False",
    "return True",
  ],

  record([T]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = T.length, w = T.split(" "), k = w.length, plain = w.every((x, i) => x.at(-1) === w[(i + 1) % k][0]), ok0 = T[0] === T[n - 1], J = []; let answer = ok0;
    if (ok0) for (let i = 0; i < n; i++) if (T[i] === " ") { const ok = T[i - 1] === T[i + 1]; J.push({ i, a: i - 1, b: i + 1, ok }); if (!ok) { answer = false; break; } }
    if (answer !== plain) throw new Error("recorded run differs from splitting into words");
    const same = w.every((x, i) => x.at(-1).toLowerCase() === w[(i + 1) % k][0].toLowerCase()), inner = w.slice(0, -1).every((x, i) => x.at(-1) === w[i + 1][0]);
    const joints = []; for (let i = 0; i < n; i++) if (T[i] === " ") joints.push([i - 1, i + 1]);
    const bad = !ok0 ? [0, n - 1] : answer ? null : [J.at(-1).a, J.at(-1).b], shut = answer ? { good: [[0, n - 1], ...joints] } : { bad, good: ok0 ? [[0, n - 1], ...J.slice(0, -1).map((q) => [q.a, q.b])] : [] };
    push(0, ["Từ này nối sang từ kia", "One word leads to the next"], ["Chữ cuối của mỗi từ phải <b>trùng</b> chữ đầu của từ kế tiếp, và từ cuối phải nối về từ đầu.", "The last letter of each word must <b>equal</b> the first letter of the next, and the last word must lead back to the first."], {});
    push(0, answer ? ["Đáp án: true", "The answer: true"] : ["Đáp án: false", "The answer: false"], answer ? ["Mọi chỗ nối đều khớp.", "Every join matches."] : [`Chữ ${T[bad[0]]} và chữ ${T[bad[1]]} không khớp.`, `The letters ${T[bad[0]]} and ${T[bad[1]]} do not match.`], shut);
    push(1, !answer && same ? ["Không phân biệt hoa thường: ra true, sai", "Ignoring upper and lower case: true, wrong"] : !answer && inner ? ["Chỉ xem các dấu cách: ra true, sai", "Looking only at the spaces: true, wrong"] : ["Hai chỗ dễ quên", "Two things easy to forget"], !answer && same ? [`${T[bad[0]]} và ${T[bad[1]]} là <b>hai ký tự khác nhau</b>. Cũng đừng quên chỗ nối từ cuối câu về đầu câu.`, `${T[bad[0]]} and ${T[bad[1]]} are <b>different characters</b>. Do not forget the way back from the end to the start either.`] : ["Chữ hoa <b>khác</b> chữ thường, và từ cuối còn phải <b>nối về</b> từ đầu.", "Upper case <b>differs</b> from lower case, and the last word must also <b>lead back</b> to the first."], !answer && (same || inner) ? { bad } : {});
    push(1, joints.length ? ["Mỗi dấu cách là một chỗ nối", "Every space is a join"] : ["Không có dấu cách nào", "There are no spaces"], joints.length ? ["Không cần tách câu thành danh sách từ. Chỉ nhìn <b>hai chữ cạnh dấu cách</b>, cùng chữ đầu và chữ cuối của cả câu.", "No need to split into a list of words. Look at the <b>two letters beside each space</b>, plus the first and last of the sentence."] : ["Một từ phải tự nối về chính nó: chỉ cần so <b>chữ đầu và chữ cuối</b>.", "A single word must lead back to itself: just compare its <b>first and last letters</b>."], { mark: [[0, n - 1], ...joints] });
    push(2, ok0 ? [`Đầu câu ${T[0]}, cuối câu ${T[n - 1]}: khớp`, `First ${T[0]}, last ${T[n - 1]}: they match`] : [`Đầu câu ${T[0]}, cuối câu ${T[n - 1]}: không khớp`, `First ${T[0]}, last ${T[n - 1]}: no match`], ok0 ? (k > 1 ? ["Từ cuối nối được về từ đầu.", "The last word leads back to the first."] : ["Từ này tự nối được về chính nó.", "The word leads back to itself."]) : ["Vòng bị gãy ngay ở đây, trả về false.", "The circle breaks right here, return false."], { ...(ok0 ? { now: [0, n - 1] } : { bad }), cmp: [T[n - 1], T[0]], lines: ok0 ? [0] : [0, 1] });
    const g0 = [[0, n - 1]];
    for (const q of J) { push(2, q.ok ? [`Hai bên dấu cách là ${T[q.a]} và ${T[q.b]}: khớp`, `Beside the space: ${T[q.a]} and ${T[q.b]}, a match`] : [`Hai bên dấu cách là ${T[q.a]} và ${T[q.b]}: không khớp`, `Beside the space: ${T[q.a]} and ${T[q.b]}, no match`], q.ok ? ["Hai từ này nối được với nhau.", "These two words are joined."] : [T[q.a].toLowerCase() === T[q.b].toLowerCase() ? "Cùng một chữ nhưng khác hoa thường, vẫn là <b>khác nhau</b>. Trả về false." : "Vòng bị gãy, trả về false ngay.", T[q.a].toLowerCase() === T[q.b].toLowerCase() ? "The same letter, but upper and lower case <b>differ</b>. Return false." : "The circle breaks, return false at once."], { ...(q.ok ? { now: [q.a, q.b] } : { bad: [q.a, q.b] }), good: [...g0], cmp: [T[q.a], T[q.b]], lines: q.ok ? [2, 3] : [2, 3, 4] }); g0.push([q.a, q.b]); }
    if (answer && k > 1) push(2, ["Hết câu, không chỗ nào gãy", "The end, and nothing broke"], [`Cả ${k} chỗ nối đều khớp.`, `All ${k} joins match.`], { ...shut, lines: [5] });
    end(answer ? ["Mọi chỗ nối đều khớp: <b>true</b>.", "Every join matches: <b>true</b>."] : ["Có một chỗ không khớp: <b>false</b>.", "One join does not match: <b>false</b>."], ["Đi qua câu một lần: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "One pass over the sentence: <b>O(n)</b> time, O(1) memory."], ["Cần so các mối nối? Đi theo <b>dấu ngăn cách</b>, và nhớ mối nối từ cuối về đầu.", "Need to compare joins? Follow the <b>separators</b>, and remember the join from the end back to the start."], { ...shut, lines: answer ? [5] : ok0 ? [4] : [1] });
    return { answer, steps, T };
  },

  draw(st, g, { T, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const words = []; { let i = 0; for (const w of T.split(" ")) { words.push([i, w.length]); i += w.length + 1; } }
    const c = Math.min(30, (W - 14) / Math.max(12, ...words.map((w) => w[1]))), most = Math.floor((W - 12) / c), rows = [[]]; let used = 0;
    for (const w of words) { if (used && used + 1 + w[1] > most) { rows.push([]); used = 0; } rows.at(-1).push(w); used += (used ? 1 : 0) + w[1]; }
    const has = (L, i) => (L || []).some((p) => p.includes(i)), h = 40;
    y += 4; rows.forEach((R) => { const len = R.reduce((a, w) => a + w[1] + 1, -1); let x = W / 2 - len * c / 2; for (const [s, L] of R) { for (let k = 0; k < L; k++) { const i = s + k, l = (st.bad || []).includes(i) ? "red#" : (st.now || []).includes(i) ? "g1#" : has(st.good, i) ? "g2#" : has(st.mark, i) ? "g3#" : "line", col = l.replace("#", ""); g.box("c" + i, x + c / 2, y + h / 2 - 4, c - 3, 32, { t: T[i], size: 17, bold: true, r: 5, c: col, fill: l === "line" ? "pane" : "solid", ink: l === "line" ? "ink" : undefined }); x += c; } x += c; } y += h; });
    y += 4;
    if (st.cmp) note("cp", st.bad ? `${st.cmp[0]} ≠ ${st.cmp[1]}` : `${st.cmp[0]} = ${st.cmp[1]}`, { size: 20, bold: true, c: st.bad ? "red" : "g1" });
    if (st.mark) note("lg", ["tím: các chữ cần so", "purple: the letters to compare"], { size: 13 }); else if (st.good && st.good.length) note("lg", ["xanh ngọc: đã khớp", "teal: matched"], { size: 13 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
