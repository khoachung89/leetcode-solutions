const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3823, Reverse Letters Then Special Characters in a String. Letters and special characters live on two separate sets of positions. Put each kind on its own stack, then walk the string again and pop from the matching stack. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 5 to 9 characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ab#c!d"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [")ebc#da@f("] },
    ex1: { name: ["Chỉ có chữ cái", "Letters only"], input: ["abc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => (Math.random() < .6 ? "abcdefghijklmnopqrstuvwxyz"[r(0, 25)] : "!@#$%^*()"[r(0, 8)])).join("")];
  },
  code: [
    "letters = [c for c in s if c.islower()]",
    "others  = [c for c in s if not c.islower()]",
    "res = []",
    "for c in s:",
    "    res.append(letters.pop() if c.islower()",
    "               else others.pop())",
    "return \"\".join(res)",
  ],

  record([s]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const low = (c) => c >= "a" && c <= "z", h = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;"), n = s.length;
    const c2 = [...s]; for (const f of [low, (c) => !low(c)]) { let i = 0, j = n - 1; while (i < j) { if (!f(c2[i])) i++; else if (!f(c2[j])) j--; else { [c2[i], c2[j]] = [c2[j], c2[i]]; i++; j--; } } }
    const answer = c2.join(""), flip = [...s].reverse().join(""), bad = [...s].flatMap((c, i) => (low(c) !== low(flip[i]) ? [i] : []));
    const A = [...s].filter(low), B = [...s].filter((c) => !low(c)), a0 = A.join(" "), b0 = B.join(" ");
    push(0, ["Đảo chữ cái riêng, ký tự đặc biệt riêng", "Reverse letters and symbols separately"], ["Chữ cái đổi chỗ <b>chỉ với chữ cái</b>, ký tự đặc biệt <b>chỉ với ký tự đặc biệt</b>. Loại ở mỗi vị trí không đổi.", "Letters trade places <b>only with letters</b>, symbols <b>only with symbols</b>. The kind at each position stays."], {});
    push(0, [`Kết quả: ${answer}`, `The result: ${answer}`], ["So hai hàng: màu ở mỗi cột vẫn như cũ, chỉ thứ tự bên trong mỗi màu bị đảo.", "Compare the rows: each column keeps its colour, only the order inside each colour is reversed."], { res: answer });
    push(1, bad.length ? ["Đảo cả chuỗi thì sai loại", "Reversing it all mixes the kinds"] : ["Đảo cả chuỗi: lần này may mắn", "Reversing it all: lucky this time"], bad.length ? [`Được <b>${h(flip)}</b>: ${bad.length} vị trí bị <b>đổi loại</b> (ô đỏ).`, `That gives <b>${h(flip)}</b>: ${bad.length} positions <b>changed kind</b> (in red).`] : ["Ở đây loại ký tự nằm đối xứng nên vẫn đúng. Chuỗi như <b>a#b!</b> thì hỏng ngay.", "Here the kinds are symmetric, so it works. A string like <b>a#b!</b> breaks it at once."], { res: flip, bad });
    push(1, ["Hai loại không đụng chạm nhau", "The two kinds never touch"], ["Chúng ở <b>hai nhóm vị trí rời nhau</b>. Vậy cho mỗi loại vào một <b>ngăn xếp</b>: lấy từ đỉnh ra là đọc ngược.", "They sit on <b>two separate sets of positions</b>. Give each kind its own <b>stack</b>: popping from the top reads it backwards."], {});
    push(2, ["Xếp vào hai ngăn", "Fill the two stacks"], [`Chữ cái: ${A.length ? "<b>" + a0 + "</b>" : "không có"}. Đặc biệt: ${B.length ? "<b>" + h(b0) + "</b>" : "không có"}. Đỉnh ở bên phải.`, `Letters: ${A.length ? "<b>" + a0 + "</b>" : "none"}. Symbols: ${B.length ? "<b>" + h(b0) + "</b>" : "none"}. The top is on the right.`], { na: A.length, nb: B.length, res: "", lines: [0, 1, 2] });
    let na = A.length, nb = B.length, res = "";
    for (let i = 0; i < n; i++) { const L = low(s[i]), x = L ? A[--na] : B[--nb]; res += x; push(2, [`Vị trí ${i} là ${L ? "chữ cái" : "ký tự đặc biệt"}: lấy ${x}`, `Position ${i} is a ${L ? "letter" : "symbol"}: take ${x}`], [`Lấy <b>${h(x)}</b> từ đỉnh ngăn ${L ? "chữ cái" : "đặc biệt"}, viết vào vị trí ${i}.`, `Pop <b>${h(x)}</b> from the ${L ? "letter" : "symbol"} stack and write it at position ${i}.`], { na, nb, res, i, lines: L ? [3, 4] : [3, 5] }); }
    if (res !== answer) throw new Error("stacks differ from two pointers");
    end([`<b>${h(answer)}</b>. Mỗi loại đã đảo ngược trên đúng các vị trí của nó.`, `<b>${h(answer)}</b>. Each kind is reversed on its own positions.`], ["Đi qua chuỗi hai lượt: <b>O(n)</b> thời gian, <b>O(n)</b> bộ nhớ cho hai ngăn.", "Two passes over the string: <b>O(n)</b> time, <b>O(n)</b> memory for the stacks."], ["Đảo riêng một nhóm: gom vào <b>ngăn xếp</b> rồi lấy ra, hoặc hai con trỏ bỏ qua loại khác, như bài 917.", "To reverse one group only, use a <b>stack</b>, or two pointers that skip the other kind, as in problem 917."], { res: answer });
    return { answer, steps, S: [...s], A, B, L: [...s].map(low) };
  },

  draw(st, g, { S, A, B, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = S.length, kind = (i) => (L[i] ? "g0" : "g3");
    note("h1", ["chuỗi ban đầu", "the original string"], { size: 13 });
    cells("s", S, (v, i) => kind(i) + (i === st.i ? "#!" : ""), { h: 36 });
    if (st.na !== undefined) { note("ha", ["ngăn chữ cái (đỉnh bên phải)", "letter stack (top on the right)"], { size: 13, c: "g0" }); if (A.length) cells("a", A, (v, i) => (i < st.na ? "g0" + (i === st.na - 1 ? "!" : "") : "line-~"), { h: 30, idx: false, max: 40 }); else note("a0", ["(trống)", "(empty)"]); note("hb", ["ngăn đặc biệt (đỉnh bên phải)", "symbol stack (top on the right)"], { size: 13, c: "g3" }); if (B.length) cells("b", B, (v, i) => (i < st.nb ? "g3" + (i === st.nb - 1 ? "!" : "") : "line-~"), { h: 30, idx: false, max: 40 }); else note("b0", ["(trống)", "(empty)"]); }
    if (st.res !== undefined) { y += 2; note("h2", st.bad ? ["đảo cả chuỗi", "the whole string reversed"] : ["kết quả", "the result"], { size: 13 }); cells("r", S.map((_, i) => st.res[i] || ""), (v, i) => (!v ? "line~" : st.bad ? (st.bad.includes(i) ? "red#" : kind(i)) : kind(i) + (i === st.i ? "#!" : "")), { h: 36, idx: false }); }
    note("lg", ["xanh dương: chữ cái · tím: ký tự đặc biệt", "blue: letters · purple: symbols"], { size: 13 });
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
