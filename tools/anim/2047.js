const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2047, Number of Valid Words in a Sentence. Every rule looks at one character and its neighbours, so one pass over each token decides. A digit, a misplaced hyphen or punctuation before the end rejects the token at once. Viewers play, pause, step or scrub, switch language, change speed and try random sentences of 4 to 6 tokens.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["a-b. !this  1-s x-y-z ab-! wow!"] },
    ex1: { name: ["Đều hợp lệ, có hai dấu cách", "All valid, with a double space"], input: ["cat and  dog"] },
    ex2: { name: ["Chỉ toàn dấu", "Marks only"], input: ["! - a-. ."] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const P = ["cat", "wow!", "a-b", "a-b.", "ok,", "b8d", "-a", "a-", "x-y-z", "no.w", "!hi", "a-1", ".", "well-known", "sun"]; return [arr(r(4, 6), () => P[r(0, 14)]).join(r(0, 1) ? " " : "  ")];
  },
  code: [
    ["với từng token, bỏ qua dấu cách thừa:", "for each token, ignoring extra spaces:"],
    ["    có chữ số: hỏng", "    a digit: rejected"],
    ["    dấu \"-\" thứ hai, hoặc hai bên không phải chữ cái: hỏng", "    a second \"-\", or no letter on both sides: rejected"],
    ["    dấu câu không đứng cuối: hỏng", "    punctuation that is not last: rejected"],
    ["    còn lại: đếm += 1", "    otherwise: count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([text]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = text.split(/\s+/).filter(Boolean), n = T.length, low = (c) => c !== undefined && c >= "a" && c <= "z";
    const S = T.map((t) => { let h = 0; for (let i = 0; i < t.length; i++) { const c = t[i]; if (c >= "0" && c <= "9") return { rule: 0, at: i }; if (c === "-") { if (++h > 1) return { rule: 1, at: i, two: true }; if (!low(t[i - 1]) || !low(t[i + 1])) return { rule: 1, at: i }; } else if ("!.,".includes(c) && i < t.length - 1) return { rule: 2, at: i }; } return { rule: -1, at: -1 }; });
    const good = S.map((q) => q.rule < 0), answer = good.filter(Boolean).length, plain = T.filter((t) => /^([a-z]+(-[a-z]+)?)?[!.,]?$/.test(t)).length; if (plain !== answer) throw new Error("recorded run differs from the pattern");
    const nd = T.filter((t) => !/\d/.test(t)).length, none = { i: -1, upto: 0, count: 0 }, q2 = (t) => `"${t}"`, dbl = /  /.test(text);
    push(0, ["Đếm các từ hợp lệ trong câu", "Count the valid words in the sentence"], [`Câu có <b>${n}</b> cụm ký tự cách nhau bởi dấu cách. Cụm nào giữ đúng cả ba luật thì được tính.`, `The sentence has <b>${n}</b> token${es(n)} separated by spaces. A token that keeps all three rules counts.`], none);
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], answer ? [`Hợp lệ: <b>${T.filter((_, i) => good[i]).join("</b>, <b>")}</b>`.replace(/$/, ""), `Valid: <b>${T.filter((_, i) => good[i]).join("</b>, <b>")}</b>`] : ["Không cụm nào giữ đủ ba luật.", "No token keeps all three rules."], { ...none, upto: n, show: 1 });
    push(1, ["Chỉ cần không có chữ số?", "Is having no digit enough?"], nd === answer ? [`Ở đây ra ${nd}, tình cờ đúng. Nhưng cụm như "a--b" hay "!x" cũng không có chữ số mà vẫn sai luật.`, `Here it gives ${nd}, right by luck. But tokens such as "a--b" or "!x" have no digit and still break a rule.`] : [`Đếm vậy ra <b>${nd}</b>, đúng phải là ${answer}. Dấu "-" và dấu câu đặt sai chỗ cũng làm hỏng.`, `That counts <b>${nd}</b>, but the answer is ${answer}. A misplaced "-" or punctuation mark spoils a token too.`], { ...none, nodigit: 1 });
    push(1, ["Mỗi luật chỉ nhìn một ký tự và hai bên", "Each rule looks at one character and its sides"], ["Đọc từng cụm từ trái sang, gặp ký tự <b>phạm luật đầu tiên</b> là loại ngay. Đọc hết mà không sao thì tính.", "Read each token from the left and reject it at the <b>first</b> character that breaks a rule. If none does, it counts."], { ...none, rules: 1 });
    let c = 0; S.forEach((q, i) => { const t = T[i]; if (q.rule < 0) c++; const ch = t[q.at], hy = t.includes("-"), pu = "!.,".includes(t.at(-1));
    const why = q.rule === 0 ? [`Có chữ số <b>${ch}</b>.`, `It has the digit <b>${ch}</b>.`] : q.rule === 1 ? (q.two ? ["Đây là dấu \"-\" <b>thứ hai</b>, chỉ được có một.", "This is the <b>second</b> \"-\", and only one is allowed."] : ["Dấu \"-\" phải nằm giữa <b>hai chữ cái</b>.", "The \"-\" must sit between <b>two letters</b>."]) : q.rule === 2 ? [`Dấu <b>${ch}</b> không đứng cuối cụm.`, `The mark <b>${ch}</b> is not the last character.`] : hy || pu ? [[hy && "Dấu \"-\" nằm giữa hai chữ cái.", pu && "Dấu câu đứng cuối."].filter(Boolean).join(" "), [hy && "The \"-\" sits between two letters.", pu && "The punctuation mark comes last."].filter(Boolean).join(" ")] : ["Toàn chữ cái, không phạm luật nào.", "Only letters, so no rule is broken."];
    push(2, q.rule < 0 ? [`${q2(t)} hợp lệ, đếm được ${c}`, `${q2(t)} is valid, count ${c}`] : [`${q2(t)} bị loại`, `${q2(t)} is rejected`], why, { i, upto: i + 1, count: c, rules: 1, lines: q.rule < 0 ? [0, 4] : [0, q.rule + 1] }); });
    end([`Có <b>${answer}</b> từ hợp lệ trong ${n} cụm.`, `<b>${answer}</b> of the ${n} token${es(n)} ${answer === 1 ? "is" : "are"} valid.`], ["Mỗi ký tự được đọc nhiều nhất một lần: <b>O(n)</b> theo độ dài câu.", "Each character is read at most once: <b>O(n)</b> in the length of the sentence."], ["Bài kiểm tra theo luật: viết mỗi luật thành một điều kiện <b>tại chỗ</b>. Nhớ rằng nhiều dấu cách liền nhau sinh ra <b>cụm rỗng</b> khi tách.", "For rule checking, turn each rule into a <b>local</b> condition. Remember that runs of spaces give <b>empty tokens</b> when splitting."], { i: -1, upto: n, count: answer, lines: [5] });
    return { answer, steps, T, S, good };
  },

  draw(st, g, { T, S, good, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("t", T, (v, i) => (st.nodigit ? (/\d/.test(v) ? "red" : good[i] ? "g0" : "g1!") : i === st.i ? (good[i] ? "g2#" : "red#") : i < st.upto ? (good[i] ? "g2" : "red") : "g0"), { min: 40, size: 16 });
    if (st.nodigit) note("nd", T.some((v, i) => !good[i] && !/\d/.test(v)) ? ["cam: không có chữ số mà vẫn sai luật", "orange: no digit, yet a rule is broken"] : ["đỏ: có chữ số", "red: has a digit"], { size: 13 });
    if (st.i >= 0) { const t = T[st.i], q = S[st.i]; y += 6; cells("L", t.split(""), (v, i) => (i === q.at ? "red#" : q.at >= 0 && i > q.at ? "line" : /[a-z]/.test(v) ? "g0" : "g2"), { max: 40, h: 38, idx: false }); y += 4; }
    if (st.rules) { const q = st.i >= 0 ? S[st.i] : null; [["không có chữ số", "no digits"], ["nhiều nhất một \"-\", giữa hai chữ cái", "at most one \"-\", between two letters"], ["dấu câu chỉ được đứng cuối", "punctuation only at the end"]].forEach((w, i) => { const s = !q ? "line" : q.rule === i ? "red" : q.rule < 0 ? "g2" : "line"; g.box("r" + i, W / 2, y + 15, Math.min(W - 8, 330), 27, { t: w, size: 14, ...look(s) }); y += 32; }); y += 2; if (st.i >= 0) note("c", [`đếm: ${st.count}`, `count: ${st.count}`], { size: 16, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
