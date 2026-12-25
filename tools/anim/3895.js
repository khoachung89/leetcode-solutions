const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3895, Count Digit Appearances. Peel digits off the right end with % 10 and integer division by 10, counting every match, until the number runs out. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[505, 57, 15, 250], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[12, 54, 32, 22], 2] },
    ex1: { name: ["Đếm chữ số 0", "Counting zeros"], input: [[1005, 10, 7], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(1, 9999)), r(0, 9)];
  },
  code: [
    ["đếm = 0", "count = 0"],
    ["với mỗi x trong nums:", "for each x in nums:"],
    ["    khi x > 0:", "    while x > 0:"],
    ["        nếu x % 10 = digit:   đếm += 1", "        if x % 10 = digit:   count += 1"],
    ["        x = x / 10,  bỏ phần dư", "        x = x / 10,  drop the remainder"],
    ["return đếm", "return count"],
  ],

  record([A, d]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const rows = A.map((x) => [...String(x)]), hit = rows.map((r) => r.filter((c) => +c === d).length), answer = hit.reduce((a, b) => a + b, 0), L = Math.max(...rows.map((r) => r.length)); let c = 0;
    push(0, [`Chữ số ${d} xuất hiện mấy lần?`, `How often does the digit ${d} appear?`], ["Tính trong <b>mọi số</b> của mảng. Một số có thể chứa nó nhiều lần.", "Count over <b>all numbers</b>. One number may hold it several times."], { row: -1 });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], answer ? [`Có <b>${answer}</b> chỗ được tô xanh.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> green spot${es(answer)}.`] : ["Không có chỗ nào.", "There is none."], { row: 99 });
    push(1, ["Đếm số lượng số chứa nó?", "Count the numbers that contain it?"], ["Không phải. 22 chứa chữ số 2 <b>hai lần</b>, phải đếm cả hai.", "No. 22 holds the digit 2 <b>twice</b>, and both count."], { row: -1 });
    push(1, ["Chữ số 0 có gì đặc biệt?", "Is the digit 0 special?"], ["Vòng lặp dừng khi x = 0. Số 0 đứng riêng sẽ bị bỏ sót, nhưng ở đây <b>mọi số đều từ 1 trở lên</b>.", "The loop stops at x = 0, so a lone 0 would be missed; but here <b>every number is at least 1</b>."], { row: -1 });
    push(2, ["Lấy chữ số từ bên phải", "Take digits from the right"], ["<b>x % 10</b> là chữ số cuối. <b>x / 10</b> bỏ chữ số đó đi.", "<b>x % 10</b> is the last digit. <b>x / 10</b> removes it."], { row: -1, lines: [0] });
    let shown = 0; A.slice(0, 6).forEach((x, i) => { const s = rows[i], n = s.length; if (i < 2) for (let j = n - 1; j >= 0; j--) { const ok = +s[j] === d; if (ok) c++; const left = Math.floor(x / 10 ** (n - j)); push(2, ok ? [`${s[j]} là chữ số cần tìm`, `${s[j]} is the digit we want`] : [`${s[j]} không phải ${d}`, `${s[j]} is not ${d}`], [`${Math.floor(x / 10 ** (n - 1 - j))} % 10 = <b>${s[j]}</b>. ${ok ? `Đếm lên <b>${c}</b>. ` : ""}${left ? `Còn lại ${left}.` : "Hết số này."}`, `${Math.floor(x / 10 ** (n - 1 - j))} % 10 = <b>${s[j]}</b>. ${ok ? `The count is now <b>${c}</b>. ` : ""}${left ? `${left} is left.` : "This number is done."}`], { row: i, col: j, c, lines: ok ? [2, 3, 4] : [2, 4] }); } else { c += hit[i]; push(2, [`Số ${x}: có ${hit[i]} lần`, `${x}: ${hit[i]} time${es(hit[i])}`], hit[i] ? [`Làm y như vậy. Đếm lên <b>${c}</b>.`, `The same steps. The count is now <b>${c}</b>.`] : ["Làm y như vậy, <b>không thêm gì</b>.", "The same steps, <b>nothing to add</b>."], { row: i, col: 0, c, lines: [1, 2, 3, 4] }); } });
    end([`Tổng cộng <b>${answer}</b> lần.`, `<b>${answer}</b> time${es(answer)} in total.`], ["Mỗi số có tối đa <b>7 chữ số</b>, nên rất nhanh.", "Each number has at most <b>7 digits</b>, so this is fast."], ["Cặp phép tính <b>% 10</b> và <b>/ 10</b> đi qua mọi chữ số mà không cần đổi sang chuỗi.", "The pair <b>% 10</b> and <b>/ 10</b> visits every digit without making a string."], { row: 99, c: answer, lines: [5] });
    return { answer, steps, d, L, T: rows.map((r) => [...Array(L - r.length).fill(null), ...r]) };
  },

  draw(st, g, { d, L, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("d", [[`chữ số cần tìm: ${d}`, `digit to find: ${d}`]], () => "g3");
    table("t", T, (v, i, j) => { const q = L - T[i].filter((x) => x !== null).length, on = i < st.row || (i === st.row && j - q >= st.col), now = i === st.row && j - q === st.col; if (!on) return i === st.row ? "" : st.row < 0 ? "" : ""; return (+v === d ? "g2" : now ? "g0" : "-") + (now ? "!" : ""); }, { max: 46, h: 36 });
    note("n", ["xanh lá: đúng chữ số cần tìm; mờ: đã xem", "green: a match; faded: already seen"], { size: 13 });
    if (st.c != null) chips("c", [[`đếm = ${st.c}`, `count = ${st.c}`]], () => "g2"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
