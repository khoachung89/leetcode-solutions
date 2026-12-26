const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3289, The Two Sneaky Numbers of Digitville. Walk through the numbers and tick each value off. A value that is already ticked is one of the two that sneaked in twice. Viewers play, pause, step or scrub, switch language, change speed and try random shuffled lists of 6 to 10 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 1, 3, 0, 1, 4, 2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 1, 0]] },
    ex1: { name: ["Mười hai số", "Twelve numbers"], input: [[7, 1, 5, 4, 3, 4, 6, 0, 9, 5, 8, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8), A = arr(n, (i) => i), a = r(0, n - 1), b = (a + r(1, n - 1)) % n; A.push(a, b); for (let i = A.length - 1; i > 0; i--) { const j = r(0, i); [A[i], A[j]] = [A[j], A[i]]; } return [A];
  },
  code: [
    "seen = [False] * len(nums)",
    "result = []",
    "for x in nums:",
    "    if seen[x]:",
    "        result.append(x)",
    "    seen[x] = True",
    "return result",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = m - 2, seen = Array(n).fill(false), answer = [], dup = [...A].sort((a, b) => a - b).filter((v, i, q) => i && v === q[i - 1]), tot = A.reduce((a, v) => a + v, 0), sum = tot - n * (n - 1) / 2, prs = []; for (let a = 0; a < n; a++) { const b = sum - a; if (b > a && b < n) prs.push(`${a} + ${b}`); }
    push(0, ["Hai số lẻn vào lần thứ hai", "Two numbers sneaked in twice"], [`Đáng lẽ mỗi số từ 0 đến ${n - 1} có mặt <b>đúng một lần</b>, nhưng có <b>hai số</b> xuất hiện hai lần. Tìm chúng.`, `Every number from 0 to ${n - 1} should appear <b>exactly once</b>, but <b>two of them</b> appear twice. Find them.`], { i: -1 });
    push(0, [`Đáp án: ${dup.join(" và ")}`, `The answer: ${dup.join(" and ")}`], ["Trả về theo thứ tự nào cũng được.", "They may be returned in any order."], { i: -1, D: dup });
    push(1, [`Lấy tổng trừ đi? Dư ${sum}`, `Subtract the expected total? ${sum} is left`], prs.length > 1 ? [`Tổng dư là hai số cộng lại, nhưng ${sum} có thể là <b>${prs.slice(0, 3).join("</b> hay <b>")}</b>${prs.length > 3 ? "…" : ""}. Một con số chưa đủ để biết.`, `The surplus is the two added together, but ${sum} could be <b>${prs.slice(0, 3).join("</b> or <b>")}</b>${prs.length > 3 ? "…" : ""}. One total is not enough.`] : [`Ở đây chỉ có ${prs[0]} nên may mắn đoán được. Mảng dài hơn thì <b>nhiều cặp có cùng tổng</b>.`, `Here only ${prs[0]} fits, so we get lucky. In a longer array <b>many pairs share a sum</b>.`], { i: -1 });
    push(1, ["Chỉ cần hỏi: đã gặp số này chưa?", "Just ask: have I seen this one?"], [`Đếm lại cả mảng cho từng số thì mất <b>O(n²)</b>. Các số đều nhỏ, nên dùng luôn số đó làm <b>chỉ số của ô đánh dấu</b>.`, `Recounting the array for each number is <b>O(n²)</b>. The values are small, so use each one as the <b>index of a tick box</b>.`], { i: -1 });
    push(2, [`${n} ô đánh dấu, đều trống`, `${n} tick boxes, all empty`], ["Mỗi giá trị có một ô riêng.", "Each value has its own box."], { i: -1, seen: [...seen], D: [], lines: [0, 1] });
    A.forEach((x, i) => { const hit = seen[x]; if (hit) answer.push(x); seen[x] = true; push(2, hit ? [`${x} đã có dấu: bắt được!`, `${x} is already ticked: caught!`] : [`${x} chưa có dấu: đánh dấu`, `${x} is new: tick it`], hit ? [`Đây là số lẻn vào thứ <b>${answer.length === 1 ? "nhất" : "hai"}</b>.`, `This is the <b>${answer.length === 1 ? "first" : "second"}</b> sneaky number.`] : ["Lần đầu gặp nên không sao.", "The first time we see it, so all is well."], { i, x, hit, seen: [...seen], D: [...answer], lines: hit ? [2, 3, 4, 5] : [2, 3, 5] }); });
    if (String([...answer].sort((a, b) => a - b)) !== String(dup)) throw new Error("wrong pair");
    end([`Hai số lẻn vào là <b>${answer.join("</b> và <b>")}</b>.`, `The sneaky numbers are <b>${answer.join("</b> and <b>")}</b>.`], ["Một lượt duyệt và một mảng đánh dấu: <b>O(n)</b> thời gian, <b>O(n)</b> bộ nhớ.", "One pass and one array of ticks: <b>O(n)</b> time, <b>O(n)</b> memory."], ["Giá trị nằm trong khoảng nhỏ biết trước? Dùng <b>chính giá trị làm chỉ số</b>, khỏi cần bảng băm. Bài 442 cũng vậy.", "Values in a small known range? Use <b>the value as an index</b> instead of a hash table. Problem 442 is similar."], { i: -1, seen: [...seen], D: [...answer], lines: [6] });
    return { answer, steps, A };
  },

  draw(st, g, { A }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const D = st.D || [], fin = st.i < 0; y += 2;
    cells("a", A, (v, i) => (fin ? (D.includes(v) ? "red#" : "g0") : i === st.i ? (st.hit ? "red#" : "g1#") : i > st.i ? "line" : D.includes(v) ? "red" : "g0"), { max: 46, idx: false, h: 36 });
    if (st.seen) { y += 6; note("l", ["đã gặp chưa?", "seen yet?"], { size: 13.5 }); cells("s", st.seen.map((v) => (v ? "✓" : "")), (v, i) => (D.includes(i) ? (st.x === i && st.hit ? "red#" : "red") : i === st.x ? "g2#" : v ? "g2" : "line"), { max: 46, h: 32 });
    if (!st.done) note("d", D.length ? [`lẻn vào: ${D.join(", ")}`, `sneaky: ${D.join(", ")}`] : [" ", " "], { size: 16, bold: true, c: "red" }); }
    if (st.done) ans(D.join(", "));
    g.text("floor", 0, y, "");
  },
};
