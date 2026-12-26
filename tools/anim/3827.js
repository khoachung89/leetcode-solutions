const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3827, Count Monobit Integers. A positive number never starts with 0 in binary, so one kind of digit means all ones: 1, 3, 7, 15 and so on. Count those up to n and add one for the number 0. Viewers play, pause, step or scrub, switch language, change speed and try random limits from 0 to 18.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4] },
    ex1: { name: ["Chỉ có số 0", "Only zero"], input: [0] },
    ex2: { name: ["Vừa chạm số toàn 1", "Landing on all ones"], input: [15] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 18)];
  },
  code: [
    "count = 1          # 0",
    "ones = 1           # 1, 3, 7, 15, …",
    "while ones <= n:",
    "    count += 1",
    "    ones = ones * 2 + 1",
    "return count",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = Array.from({ length: n + 1 }, (_, v) => v.toString(2)).filter((s) => new Set(s).size === 1).length, small = n <= 20;
    const hits = []; for (let v = 0; v <= n; v++) if (new Set(v.toString(2)).size === 1) hits.push(v);
    const seen = hits.slice(0, 5).join(", ") + (hits.length > 5 ? ", …" : "");
    push(0, [`Từ 0 tới ${num(n)}, bao nhiêu số viết bằng một loại bit?`, `From 0 to ${numE(n)}, how many use one kind of bit?`], ["Viết mỗi số ở dạng nhị phân. Số được đếm khi <b>mọi bit giống nhau</b>: toàn 0 hoặc toàn 1.", "Write each number in binary. It counts when <b>all its bits are the same</b>: all 0 or all 1."], {});
    push(0, [`Đáp án: ${answer}`, `Answer: ${answer}`], [`Đó là ${seen}. Nhớ rằng <b>số 0 cũng được tính</b>.`, `${hits.length > 1 ? "They are" : "It is"} ${seen}. Note that <b>0 counts too</b>.`], { hits });
    push(1, ["Kiểm tra từng số thì phí", "Checking every number is wasteful"], [`Phải đổi cả ${num(n + 1)} số sang nhị phân, mà chỉ <b>${answer}</b> số được đếm.`, `All ${numE(n + 1)} number${es(n + 1)} must be converted to binary, yet only <b>${answer}</b> count${answer === 1 ? "s" : ""}.`], { hits, miss: true });
    push(1, ["Số dương luôn bắt đầu bằng bit 1", "A positive number always starts with a 1"], ["Vậy các bit giống nhau nghĩa là <b>toàn 1</b>: 1, 11, 111, … Thêm một bit 1 vào cuối là <b>nhân 2 rồi cộng 1</b>.", "So equal bits must mean <b>all 1s</b>: 1, 11, 111, … Adding a 1 at the end is <b>double, then add 1</b>."], {});
    push(2, ["Tính số 0 trước: đếm = 1", "Count 0 first: count = 1"], ["Số 0 là số duy nhất viết toàn bit 0. Số toàn 1 đầu tiên cần thử là <b>1</b>.", "0 is the only number written with 0 bits only. The first all-ones number to try is <b>1</b>."], { hits: [0], rows: [[0, 1]], count: 1, lines: [0, 1] });
    const rows = [[0, 1]]; let count = 1, ones = 1;
    while (ones <= n) { count++; rows.push([ones, 1]); push(2, [`${num(ones)} ≤ ${num(n)}: đếm = ${count}`, `${numE(ones)} ≤ ${numE(n)}: count = ${count}`], [`<b>${ones.toString(2)}</b> toàn bit 1. Số kế tiếp: ${num(ones)} × 2 + 1 = <b>${num(ones * 2 + 1)}</b>.`, `<b>${ones.toString(2)}</b> is all 1s. The next one: ${numE(ones)} × 2 + 1 = <b>${numE(ones * 2 + 1)}</b>.`], { hits: rows.map((q) => q[0]), rows: [...rows], count, now: ones, lines: [2, 3, 4] }); ones = ones * 2 + 1; }
    rows.push([ones, 0]);
    push(2, [`${num(ones)} > ${num(n)}: dừng`, `${numE(ones)} > ${numE(n)}: stop`], ["Các số sau còn lớn hơn nữa, không cần thử tiếp.", "Every later one is even larger, so there is nothing more to try."], { hits, rows: [...rows], count, now: ones, lines: [2, 5] });
    if (count !== answer) throw new Error("count differs");
    end([`Có <b>${answer}</b> số: ${seen}.`, `<b>${answer}</b> number${es(answer)}: ${seen}.`], ["Mỗi vòng gần như gấp đôi: <b>O(log n)</b> thời gian, O(1) bộ nhớ.", "Each round about doubles: <b>O(log n)</b> time, O(1) memory."], ["Số toàn bit 1 là <b>2^b − 1</b>. Gặp điều kiện hiếm, hãy <b>sinh thẳng</b> các số thỏa thay vì lọc từng số.", "All-ones numbers are <b>2^b − 1</b>. When a condition is rare, <b>generate</b> the matches instead of filtering everything."], { hits, rows: [...rows], count });
    return { answer, steps, n, small };
  },

  draw(st, g, { n, small, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const H = st.hits || [];
    if (small) { note("h", ["các số từ 0, viết nhị phân", "the numbers from 0, in binary"], { size: 13 }); chips("a", Array.from({ length: n + 1 }, (_, v) => v.toString(2)), (v, i) => (H.includes(i) ? "g2#" : st.miss ? "red" : "g0"), { min: 40, size: 14, h: 28 }); }
    if (st.rows) { y += 4; table("t", st.rows.map(([v, ok]) => [String(v), v.toString(2), ok ? "≤ " + n : "> " + n]), (v, i) => { const [q, ok] = st.rows[i]; return (ok ? "g2" : "red") + (q === st.now ? "#" : ""); }, { max: 104, h: 30, size: 15, top: [g.t(["số", "number"]), g.t(["nhị phân", "binary"]), g.t(["so với n", "against n"])] }); note("c", ["đếm = " + st.count, "count = " + st.count], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
