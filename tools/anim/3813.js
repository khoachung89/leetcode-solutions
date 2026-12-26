const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3813, Vowel-Consonant Score. Count vowels and consonants in one pass, skipping digits and spaces, then divide and keep the whole part. With no consonants the score is 0. Viewers play, pause, step or scrub, switch language, change speed and try random strings of letters, digits and spaces.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["eau 2 oh"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cooear"] },
    ex1: { name: ["Không có phụ âm", "No consonants"], input: ["au 123"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => { const q = Math.random(); return q < .5 ? "aeiou"[r(0, 4)] : q < .78 ? "bcdfghklmnprstvxyz"[r(0, 17)] : q < .9 ? " " : String(r(0, 9)); }).join("")];
  },
  code: [
    "vowels = consonants = 0",
    "for ch in s:",
    "    if \"a\" <= ch <= \"z\":",
    "        if ch in \"aeiou\":",
    "            vowels += 1",
    "        else:",
    "            consonants += 1",
    "return vowels // consonants if consonants else 0",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, V = (s.match(/[aeiou]/g) || []).length, C = (s.match(/[b-df-hj-np-tv-z]/g) || []).length, answer = C ? Math.floor(V / C) : 0;
    const kd = [...s].map((c) => ("aeiou".includes(c) ? 0 : c >= "a" && c <= "z" ? 1 : 2)), other = n - V, bad = other ? Math.floor(V / other) : 0, junk = other - C;
    push(0, ["Nguyên âm chia phụ âm", "Vowels divided by consonants"], ["Điểm là số nguyên âm (a, e, i, o, u) chia số phụ âm, <b>lấy phần nguyên</b>. Không có phụ âm thì điểm là 0.", "The score is vowels (a, e, i, o, u) divided by consonants, <b>whole part only</b>. No consonants means 0."], {});
    push(0, [`Điểm: ${answer}`, `Score: ${answer}`], [`${V} nguyên âm, ${C} phụ âm: ${C ? `${V} ÷ ${C} lấy phần nguyên là <b>${answer}</b>` : "không chia được nên điểm là <b>0</b>"}.`, `${V} vowel${es(V)}, ${C} consonant${es(C)}: ${C ? `the whole part of ${V} ÷ ${C} is <b>${answer}</b>` : "nothing to divide by, so the score is <b>0</b>"}.`], { all: 1 });
    push(1, junk ? ["Không phải nguyên âm thì là phụ âm?", "Not a vowel, so a consonant?"] : ["Bẫy: chữ số và dấu cách", "The trap: digits and spaces"], junk ? [`Đếm vậy thì ${junk} ô đỏ (chữ số, dấu cách) cũng thành phụ âm: ${V} ÷ ${other} ra <b>${bad}</b>${bad === answer ? ", lần này may mắn trùng đáp án" : `, sai với ${answer}`}.`, `Then the ${junk} red box${junk === 1 ? "" : "es"} (digits, spaces) count as consonants too: ${V} ÷ ${other} gives <b>${bad}</b>${bad === answer ? ", equal only by luck" : `, not ${answer}`}.`] : ["Chuỗi này chỉ có chữ cái nên không sao. Nhưng <b>chữ số và dấu cách không phải phụ âm</b>.", "This string has letters only, so it is safe. But <b>digits and spaces are not consonants</b>."], { all: 1, bad: 1 });
    push(1, ["Hỏi hai câu, theo thứ tự", "Ask two questions, in order"], ["<b>Có phải chữ cái không?</b> Không thì bỏ qua. Phải thì mới hỏi: nguyên âm hay phụ âm?", "<b>Is it a letter?</b> If not, skip it. Only then ask: vowel or consonant?"], {});
    push(2, ["Hai bộ đếm bắt đầu từ 0", "Two counters start at 0"], ["Đi từ trái sang phải, xem từng ký tự một lần.", "Go left to right, looking at each character once."], { i: -1, v: 0, c: 0, lines: [0] });
    let v = 0, c = 0;
    [...s].forEach((ch, i) => { const k = kd[i], nm = ch === " " ? ["dấu cách", "a space"] : [ch, ch]; if (k === 0) v++; else if (k === 1) c++; push(2, k === 0 ? [`${ch}: nguyên âm, thành ${v}`, `${ch}: a vowel, now ${v}`] : k === 1 ? [`${ch}: phụ âm, thành ${c}`, `${ch}: a consonant, now ${c}`] : [`Gặp ${nm[0]}: bỏ qua`, `${ch === " " ? "A space" : ch}: skip it`], k === 2 ? ["Không phải chữ cái, <b>không đếm vào đâu cả</b>.", "Not a letter, so it <b>counts for neither side</b>."] : k ? ["Là chữ cái nhưng không thuộc a, e, i, o, u.", "It is a letter, but not one of a, e, i, o, u."] : ["Thuộc nhóm a, e, i, o, u.", "It is one of a, e, i, o, u."], { i, v, c, lines: k === 0 ? [2, 3, 4] : k === 1 ? [2, 5, 6] : [1, 2] }); });
    push(2, c ? [`${v} ÷ ${c}, phần nguyên là ${answer}`, `${v} ÷ ${c}, whole part ${answer}`] : ["Không có phụ âm: điểm 0", "No consonants: score 0"], c ? [v % c ? `Còn dư ${v % c}, bỏ phần dư.` : "Chia vừa hết.", v % c ? `The remainder ${v % c} is dropped.` : "It divides evenly."] : ["Phải kiểm tra <b>trước khi chia</b>, nếu không sẽ chia cho 0.", "Check this <b>before dividing</b>, or it would divide by 0."], { i: n, v, c, lines: [7] });
    if (v !== V || c !== C) throw new Error("counts differ");
    end([`Điểm là <b>${answer}</b>.`, `The score is <b>${answer}</b>.`], ["Một lượt qua chuỗi: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "One pass over the string: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Chữ <b>“còn lại”</b> hay giấu bẫy: liệt kê rõ từng loại ký tự. Và luôn kiểm tra <b>mẫu số bằng 0</b>.", "<b>“Everything else”</b> hides traps: name each kind of character. And always check for a <b>zero divisor</b>."], { i: n, v, c });
    return { answer, steps, S: [...s], kd, V, C };
  },

  draw(st, g, { S, kd, V, C, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const col = ["g2", "g3", "line"], n = S.length;
    y += 4;
    cells("s", S.map((c) => (c === " " ? "␣" : c)), (v, i) => (st.all ? (st.bad && kd[i] === 2 ? "red#" : col[kd[i]] + (kd[i] < 2 ? "#" : "")) : st.i === undefined ? "g0" : i < st.i ? col[kd[i]] + (kd[i] < 2 ? "#" : "~") : i === st.i ? "g1!" : "g0"), { h: 40 });
    const v = st.all ? V : st.v, c = st.all ? (st.bad ? n - V : C) : st.c;
    if (v !== undefined) { table("t", [[g.t(["nguyên âm", "vowels"]), String(v)], [g.t(st.bad ? ["“phụ âm”", "“consonants”"] : ["phụ âm", "consonants"]), String(c)]], (q, i) => (i ? (st.bad ? "red" : "g3") : "g2"), { max: 120, h: 34, size: 16 }); y += 2; }
    note("lg", st.bad ? ["đỏ: chữ số, dấu cách bị đếm nhầm", "red: digits and spaces counted by mistake"] : ["␣ là dấu cách", "␣ is a space"], { size: 13, c: st.bad ? "red" : undefined });
    if (st.done) ans([`điểm = ${answer}`, `score = ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
