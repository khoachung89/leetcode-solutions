const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3039, Apply Operations to Make String Empty. Each round takes one copy of every letter, always the first. So only the most frequent letters reach the last round, and the copy left is their last one. Viewers play, pause, step or scrub, switch language, change speed and try random short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cabcbabcd"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aabcbbca"] },
    ex1: { name: ["Mỗi chữ một lần", "Every letter once"], input: ["abcd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 11), () => "abcd"[r(0, 3)]).join("")];
  },
  code: [
    ["với mỗi vị trí i:", "for each position i:"],
    ["    đếm[s[i]] += 1,     cuối[s[i]] = i", "    count[s[i]] += 1,     last[s[i]] = i"],
    ["F = số đếm lớn nhất          (đúng bằng số vòng)", "F = largest count          (exactly the number of rounds)"],
    ["giữ các chữ có đếm = F,     xếp theo vị trí cuối", "keep the letters with count = F,     ordered by last position"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 14, C = {}, L = {}; for (let i = 0; i < n; i++) { C[s[i]] = (C[s[i]] || 0) + 1; L[s[i]] = i; } const U = Object.keys(C).sort(), F = U.reduce((a, c) => Math.max(a, C[c]), 0), K = U.filter((c) => C[c] === F).sort((a, b) => L[a] - L[b]), answer = K.join(""), kp = K.map((c) => L[c]); const rd = Array(n).fill(0); if (sm) { const q = {}; for (let i = 0; i < n; i++) { q[s[i]] = (q[s[i]] || 0) + 1; rd[i] = q[s[i]]; } }
    push(0, ["Mỗi vòng xóa bản đầu của mỗi chữ", "Each round drops each letter's first copy"], ["Lặp tới khi chuỗi rỗng. Hỏi <b>chuỗi ngay trước vòng cuối</b>.", "Repeat until the string is empty. What is the string <b>just before the last round</b>?"], {});
    push(0, [`Còn lại "${answer.length > 16 ? answer.slice(0, 16) + "…" : answer}"`, `"${answer.length > 16 ? answer.slice(0, 16) + "…" : answer}" is left`], [`Có <b>${num(F)}</b> vòng tất cả.`, `There ${F === 1 ? "is" : "are"} <b>${numE(F)}</b> round${es(F)} in all.`], { kp: true });
    push(1, ["Làm từng vòng thật?", "Really play every round?"], ["Mỗi vòng quét cả chuỗi, có thể tới n vòng: <b>O(n²)</b>.", "Each round scans the string, up to n rounds: <b>O(n²)</b>."], {});
    if (sm) for (let q = 1; q <= F; q++) { const gone = U.filter((c) => C[c] === q); push(2, [`Vòng ${q}: mỗi chữ mất một bản`, `Round ${q}: every letter loses one`], q === F ? [`Vòng cuối. Trước nó mỗi chữ chỉ còn <b>bản cuối cùng</b>: "${answer}".`, `The last round. Before it only the <b>last copies</b> remained: "${answer}".`] : gone.length ? [`${gone.map((c) => `"${c}"`).join(", ")} chỉ có ${q} bản nên <b>hết</b>.`, `${gone.map((c) => `"${c}"`).join(", ")} had only ${q} cop${q === 1 ? "y" : "ies"}, so ${gone.length > 1 ? "they are" : "it is"} <b>gone</b>.`] : ["Chưa chữ nào hết.", "No letter runs out yet."], { q, CC: true, lines: [2] }); }
    push(2, ["Chữ có f bản sống đúng f vòng", "A letter with f copies lasts f rounds"], [`Số đếm lớn nhất là <b>${num(F)}</b>. Chỉ các chữ có đủ ${num(F)} bản còn tới vòng cuối.`, `The largest count is <b>${numE(F)}</b>. Only letters with ${numE(F)} cop${F === 1 ? "y" : "ies"} reach the last round.`], { CC: true, top: true, lines: [0, 1, 2] });
    push(2, ["Bản còn lại là bản cuối cùng", "The copy left is the last one"], ["Xếp các chữ ấy theo <b>vị trí cuối</b>.", "Order those letters by <b>last position</b>."], { CC: true, top: true, kp: true, lines: [3] });
    end([`Chuỗi còn lại: <b>${answer}</b>.`, `The string left: <b>${answer}</b>.`], ["Một lượt đếm: <b>O(n)</b>.", "One counting pass: <b>O(n)</b>."], ["Thay vì mô phỏng, hỏi: mỗi thứ <b>sống được mấy vòng</b>?", "Instead of simulating ask: <b>how many rounds</b> does each one last?"], { CC: true, top: true, kp: true, lines: [3] });
    return { answer, steps, s, sm, U, C, L, F, kp, rd, answer };
  },

  draw(st, g, { s, sm, U, C, L, F, kp, rd, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const co = ["g0", "g1", "g3", "g4"], cl = (c) => co[U.indexOf(c) % 4]; if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else cells("a", [...s], (c, i) => (st.kp ? (kp.includes(i) ? "g2#" : "-") : st.q ? (rd[i] < st.q ? "-" : rd[i] === st.q ? "red!" : cl(c)) : cl(c)), { max: 40 }); if (st.CC && U.length <= 8) { note("cn", ["số bản của mỗi chữ:", "copies of each letter:"], { size: 13 }); chips("c", U.map((c) => `${c}: ${C[c]}`), (_, i) => (st.top ? (C[U[i]] === F ? "g2!" : "-") : cl(U[i])), { size: 15, min: 44 }); if (st.top && st.kp) { note("ln", ["vị trí cuối của các chữ còn lại:", "last positions of the letters left:"], { size: 13 }); chips("l", [...answer].map((c) => `${c}: ${L[c]}`), () => "g2", { size: 15, min: 44 }); } }
    if (st.done) ans(answer.length > 14 ? answer.slice(0, 14) + "…" : answer);
    g.text("floor", 0, y, "");
  },
};
