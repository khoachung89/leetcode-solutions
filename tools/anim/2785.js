const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2785, Sort Vowels in a String. The vowel places never change, only who sits there. Pull the vowels down into a row, sort that row with capitals first, and pour it back into the same places. Viewers play, pause, step or scrub, switch language, change speed and try random short strings of capital and small letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["pOtuMaEi"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["lEetcOde"] },
    ex1: { name: ["Không có nguyên âm", "No vowels"], input: ["lYmpH"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 10), () => "aeiouAEIObcdTR"[r(0, 13)]).join("")];
  },
  code: [
    ["rút các nguyên âm của s ra một danh sách", "pull the vowels of s into a list"],
    ["sắp danh sách theo mã ký tự          (chữ hoa trước chữ thường)", "sort the list by character code          (capitals before small letters)"],
    ["với mỗi vị trí i trong s:", "for each place i of s:"],
    ["    s[i] là nguyên âm:   thay bằng nguyên âm kế tiếp trong danh sách", "    s[i] is a vowel:   replace it with the next vowel of the list"],
    ["trả về s", "return s"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 12, is = (c) => "aeiouAEIOU".includes(c), P = []; [...s].forEach((c, i) => { if (is(c)) P.push(i); }); const V = P.map((i) => s[i]), S = [...V].sort((a, b) => a.charCodeAt(0) - b.charCodeAt(0)), R = [...s]; P.forEach((i, k) => { R[i] = S[k]; }); const answer = R.join(""), sh = (x) => (x.length > 16 ? x.slice(0, 14) + "…" : x), m = P.length;
    push(0, ["Chỉ sắp lại các nguyên âm", "Sort only the vowels"], ["Phụ âm <b>đứng yên</b>. Các nguyên âm đọc từ trái sang phải phải tăng dần theo mã ký tự.", "Consonants <b>stay put</b>. The vowels, read left to right, must rise by character code."], { c: [...s] });
    push(0, [`Kết quả: ${sh(answer)}`, `The result: ${sh(answer)}`], [`Có <b>${num(m)}</b> nguyên âm.`, `There ${m === 1 ? "is" : "are"} <b>${numE(m)}</b> vowel${es(m)}.`], { c: R, fin: true });
    push(1, ["Đổi chỗ dần từng cặp?", "Swap pairs little by little?"], ["Có thể tốn <b>O(n²)</b> lần đổi, lại dễ nhầm chữ hoa và chữ thường.", "That may take <b>O(n²)</b> swaps, and capitals are easy to get wrong."], { c: [...s] });
    push(2, ["Chỗ của nguyên âm không đổi", "The vowel places never change"], ["Chỉ có <b>ai ngồi chỗ nào</b> thay đổi. Rút các nguyên âm ra riêng.", "Only <b>who sits where</b> changes. Pull the vowels out."], { c: s.split("").map((x) => (is(x) ? "" : x)), L: V, k: 0, lines: [0] });
    push(2, ["Sắp danh sách", "Sort the list"], ["Mã ký tự: mọi chữ hoa <b>đứng trước</b> mọi chữ thường.", "Character codes: every capital comes <b>before</b> every small letter."], { c: s.split("").map((x) => (is(x) ? "" : x)), L: S, k: 0, srt: true, lines: [1] });
    if (sm) P.forEach((i, k) => push(2, [`Vị trí ${i} nhận ${S[k]}`, `Place ${i} gets ${S[k]}`], V[k] === S[k] ? ["Vẫn là chữ cũ.", "The same letter as before."] : [`Trước đây ở đó là <b>${V[k]}</b>.`, `It used to hold <b>${V[k]}</b>.`], { c: s.split("").map((x, z) => (is(x) ? (P.indexOf(z) <= k ? S[P.indexOf(z)] : "") : x)), L: S, k: k + 1, at: i, srt: true, lines: [2, 3] })); if (!sm || !m) push(2, m ? ["Rót lại từng chỗ", "Pour them back"] : ["Không có gì để rót", "Nothing to pour back"], m ? ["Đi một lượt từ trái sang phải.", "One pass from left to right."] : ["Chuỗi giữ nguyên.", "The string stays the same."], { c: R, lines: [2, 3] });
    end([`Kết quả <b>${sh(answer)}</b>.`, `The result is <b>${sh(answer)}</b>.`], ["Do sắp xếp: <b>O(n log n)</b>; đếm 10 loại nguyên âm thì O(n).", "Sorting: <b>O(n log n)</b>; counting the 10 kinds of vowels gives O(n)."], ["Chỉ một phần cần sắp? <b>Rút ra, sắp, rồi rót lại</b> đúng chỗ.", "Only part of it needs sorting? <b>Pull out, sort, pour back</b>."], { c: R, fin: true, lines: [4] });
    return { answer, steps, s, sm, P, out: sh(answer) };
  },

  draw(st, g, { s, sm, P, out }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const C = cells("a", st.c, (v, i) => (P.includes(i) ? (v === "" ? "g1~" : i === st.at ? "g2!" : st.fin || st.at != null ? "g2" : "g1") : ""), { max: 42 }); if (st.L && st.L.length) { y += 4; note("ln", st.srt ? ["nguyên âm đã sắp:", "vowels, sorted:"] : ["nguyên âm rút ra:", "vowels pulled out:"], { size: 13 }); cells("v", st.L, (_, k) => (k === st.k - 1 ? "g2!" : k < st.k ? "-" : "g1"), { max: 42, idx: false }); } }
    if (st.done) ans(out);
    g.text("floor", 0, y, "");
  },
};
