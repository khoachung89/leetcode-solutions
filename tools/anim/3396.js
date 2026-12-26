const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3396, Minimum Number of Operations to Make Elements in Array Distinct. Every move leaves a suffix, so walk from the right until a value repeats at index i. Everything up to i must go, three at a time, which is i // 3 + 1 moves. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 5, 2, 3, 2, 6, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 2, 3, 3, 5, 7]] },
    ex1: { name: ["Đã khác nhau hết", "All different already"], input: [[6, 7, 8, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(5, 12); return [arr(r(5, 9), () => r(1, m))];
  },
  code: [
    "seen = set()",
    "for i in range(len(nums) - 1, -1, -1):",
    "    if nums[i] in seen:",
    "        return i // 3 + 1",
    "    seen.add(nums[i])",
    "return 0",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, seen = new Set(), S = []; let hit = -1; for (let i = n - 1; i >= 0; i--) { if (seen.has(A[i])) { hit = i; break; } seen.add(A[i]); S.push(i); }
    const answer = hit < 0 ? 0 : Math.floor(hit / 3) + 1; let plain = 0, rest = [...A]; while (new Set(rest).size < rest.length) { rest = rest.slice(3); plain++; } if (plain !== answer) throw new Error("formula differs from the simulation");
    const cut = Math.min(n, answer * 3), left = A.slice(cut), w = Math.ceil(hit / 3), twin = hit < 0 ? -1 : A.indexOf(A[hit], hit + 1), lst = left.length > 12 ? left.slice(0, 12).join(", ") + ", …" : left.join(", ");
    push(0, ["Mỗi lần cắt bỏ ba số đầu", "Each move cuts the first three"], ["Còn ít hơn ba số thì cắt hết. Cần ít nhất mấy lần để các số còn lại <b>đôi một khác nhau</b>?", "If fewer than three are left, cut them all. How few moves make the remaining numbers <b>all different</b>?"], { i: n });
    push(0, answer ? [`Cần ${num(answer)} lần`, `${numE(answer)} move${es(answer)} needed`] : ["Không cần lần nào: 0", "No move needed: 0"], answer ? [left.length ? `Còn lại ${lst}, không số nào trùng.` : "Mảng bị cắt hết, mảng rỗng thì không có số trùng.", left.length ? `What remains is ${lst}, with no repeats.` : "Everything is cut, and an empty array has no repeats."] : ["Các số đã khác nhau sẵn.", "The numbers are all different already."], { i: n, cut });
    push(1, hit > 0 && w < answer ? [`Cắt tới trước số trùng: ${num(w)} lần, thiếu`, `Cutting just up to the repeat: ${numE(w)}, too few`] : ["Cắt rồi kiểm tra lại từ đầu?", "Cut, then check all over again?"], hit > 0 && w < answer ? [`Sau ${num(w)} lần, số ${num(A[hit])} ở vị trí ${hit} <b>vẫn còn</b> và trùng với số ${num(A[hit])} ở vị trí ${twin}. Chính nó cũng phải đi.`, `After ${numE(w)} move${es(w)}, the ${numE(A[hit])} at position ${hit} is <b>still there</b>, matching the ${numE(A[hit])} at position ${twin}. It has to go too.`] : ["Mỗi lần cắt lại dò trùng cả mảng: <b>O(n²)</b>.", "Searching the whole array for repeats after each cut is <b>O(n²)</b>."], hit > 0 && w < answer ? { i: n, cut: w * 3, pair: [hit, twin] } : { i: n });
    push(1, ["Phần còn lại luôn là đoạn cuối", "What remains is always the tail"], ["Vậy chỉ cần tìm <b>đoạn cuối dài nhất không có số trùng</b>. Đi từ phải sang trái, gặp số đã thấy là dừng.", "So look for <b>the longest tail without repeats</b>. Walk from right to left and stop at a number already seen."], { i: n });
    S.forEach((i, k) => push(2, [`${num(A[i])} chưa có: ghi nhớ`, `${numE(A[i])} is new: remember it`], [`Đoạn cuối từ vị trí ${i} vẫn khác nhau hết.`, `The tail from position ${i} is still all different.`], { i, walk: 1, lines: k ? [1, 2, 4] : [0, 1, 2, 4] }));
    if (hit >= 0) { push(2, [`${num(A[hit])} đã thấy: dừng ở vị trí ${hit}`, `${numE(A[hit])} was seen: stop at position ${hit}`], [`Trùng với vị trí ${twin}. Mọi số từ 0 đến ${hit} đều phải bỏ, tức <b>${hit + 1}</b> số.`, `It matches position ${twin}. Everything from 0 to ${hit} must go, that is <b>${hit + 1}</b> number${es(hit + 1)}.`], { i: hit, walk: 1, pair: [hit, twin], lines: [1, 2] }); push(2, [`${hit} // 3 + 1 = ${num(answer)}`, `${hit} // 3 + 1 = ${numE(answer)}`], [`Bỏ ${hit + 1} số, mỗi lần ba số: <b>${num(answer)}</b> lần.${cut > hit + 1 ? " Lần cuối cắt lố cũng không sao." : ""}`, `Removing ${hit + 1} number${es(hit + 1)}, three per move: <b>${numE(answer)}</b> move${es(answer)}.${cut > hit + 1 ? " The last move may cut a little extra, which is fine." : ""}`], { i: n, cut, lines: [3] }); } else push(2, ["Đi hết mảng, không trùng", "Reached the start, no repeats"], ["Không phải cắt gì.", "Nothing has to be cut."], { i: 0, walk: 1, lines: [5] });
    end([`Số lần cắt ít nhất: <b>${num(answer)}</b>.`, `The fewest moves: <b>${numE(answer)}</b>.`], ["Một lượt từ phải sang trái: <b>O(n)</b> thời gian, O(n) bộ nhớ cho tập đã thấy.", "One pass from the right: <b>O(n)</b> time, O(n) memory for the set of seen numbers."], ["Chỉ cắt ở đầu? Phần còn lại là <b>đoạn cuối</b>, nên hãy <b>duyệt từ cuối lên</b>.", "Cuts only at the front? What remains is a <b>tail</b>, so <b>walk from the end</b>."], { i: n, cut, lines: [hit < 0 ? 5 : 3] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const n = A.length, cut = st.cut || 0, pr = st.pair || [];
    const R = cells("a", A, (v, i) => (pr.includes(i) ? "red#" : i < cut ? "line-" : st.walk && i === st.i ? "g1#" : (st.walk && i > st.i) || (st.cut !== undefined && !st.pair) ? "g2" : "g0"), { max: 46, h: 40 });
    for (let b = 0; b * 3 < cut; b++) { const a = b * 3, z = Math.min(n - 1, a + 2), x1 = R.X(a) - R.c / 2 + 5, x2 = R.X(z) + R.c / 2 - 5; g.line("c" + b, x1, y + 2, x2, y + 2, { c: "red", w: 3 }); g.text("ct" + b, (x1 + x2) / 2, y + 16, g.t(["lần ", "move "]) + (b + 1), { size: 13, bold: true, c: "red" }); }
    y += 28;
    if (st.walk) { const L = A.slice(st.i + (st.pair ? 1 : 0)); note("ls", ["đã thấy", "seen"], { size: 13, c: "soft" }); chips("s", [...L].reverse(), (v) => (st.pair && v === A[st.i] ? "red" : "g2"), { min: 34 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
