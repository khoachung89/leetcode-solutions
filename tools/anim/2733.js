const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2733, Neither Minimum nor Maximum. Among any three different numbers the middle one has a smaller and a larger neighbour in value, so it is neither the minimum nor the maximum of the whole array. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 8 different numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 9, 1, 7, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 1, 4]] },
    ex1: { name: ["Chỉ có hai số", "Only two numbers"], input: [[1, 2]] },
  },
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(), k = r(3, 8); while (S.size < k) S.add(r(1, 30)); return [[...S]];
  },
  code: [
    "if len(nums) < 3:",
    "    return -1",
    "return sorted(nums[:3])[1]",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, lo = Math.min(...A), hi = Math.max(...A), T = A.slice(0, 3), S = [...T].sort((a, b) => a - b), answer = n < 3 ? -1 : S[1], mid = Math.floor(n / 2), all = A.filter((x) => x !== lo && x !== hi);
    if (answer < 0 ? all.length : !all.includes(answer)) throw new Error("not a valid answer");
    push(0, ["Tìm một số không nhỏ nhất, không lớn nhất", "Find a number that is neither end"], ["Các số đều khác nhau. Trả về <b>số nào cũng được</b>, miễn nó không phải nhỏ nhất hay lớn nhất. Không có thì trả về −1.", "All numbers are different. Return <b>any</b> number that is neither the smallest nor the largest, or −1 if there is none."]);
    push(0, all.length ? [`Có thể trả về ${answer}`, `${answer} is a valid answer`] : ["Không có số nào: −1", "There is none: −1"], all.length ? [all.length === 1 ? "Đây là số duy nhất hợp lệ." : `${all.length === 2 ? "Hai" : `Cả ${all.length}`} cột xanh ngọc đều hợp lệ; chỉ cần đưa ra một.`, all.length === 1 ? "It is the only valid one." : `${all.length === 2 ? "Both" : `All ${all.length}`} teal bars are valid; one is enough.`] : [n === 1 ? "Số duy nhất vừa nhỏ nhất vừa lớn nhất." : "Một số là nhỏ nhất, số kia là lớn nhất.", n === 1 ? "The only number is both the smallest and the largest." : "One is the smallest, the other the largest."], { all: 1 });
    const mb = A[mid] === lo || A[mid] === hi;
    push(1, ["Lấy số đứng giữa mảng?", "Take the one in the middle of the array?"], mb ? [`Đó là ${A[mid]}, mà ${A[mid]} lại <b>${A[mid] === lo ? "nhỏ nhất" : "lớn nhất"}</b>. <b>Sai</b>: đứng giữa về vị trí không có nghĩa là ở giữa về giá trị.`, `That is ${A[mid]}, which is the <b>${A[mid] === lo ? "smallest" : "largest"}</b>. <b>Wrong</b>: the middle place is not the middle value.`] : [`Đó là ${A[mid]}, lần này may mà hợp lệ. Nhưng với 5, 9, 1, 7, 3 thì số đứng giữa lại là số <b>nhỏ nhất</b>.`, `That is ${A[mid]}, valid by luck. In 5, 9, 1, 7, 3 the one in the middle is the <b>smallest</b>.`], { mid });
    push(1, ["Có cần xem hết mảng không?", "Must we look at everything?"], ["Tìm min và max mất O(n). Nhưng chỉ cần <b>ba số</b>: số ở giữa đã có một số nhỏ hơn và một số lớn hơn nó.", "Finding the min and max takes O(n). But <b>three numbers</b> will do: the middle value already has one below it and one above it."], n < 3 ? {} : { three: 1 });
    if (n < 3) push(2, [`Chỉ có ${n} số: trả về −1`, `Only ${n} number${es(n)}: return −1`], ["Dưới ba số thì số nào cũng là nhỏ nhất hoặc lớn nhất.", "With fewer than three, every number is the smallest or the largest."], { all: 1, lines: [0, 1] });
    else {
    push(2, [`Có ${n} số, đủ ba`, `${n} numbers, at least three`], ["Vậy chắc chắn có đáp án.", "So an answer surely exists."], { lines: [0] });
    push(2, [`Lấy ba số đầu: ${T.join(", ")}`, `Take the first three: ${T.join(", ")}`], [n > 3 ? "Các số còn lại không cần nhìn tới." : "Mảng có đúng ba số.", n > 3 ? "The rest need not be looked at." : "The array has exactly three."], { three: 1, S: T, lines: [2] });
    push(2, [`Xếp lại: ${S.join(" < ")}`, `Sort them: ${S.join(" < ")}`], [`Số ở giữa là <b>${answer}</b>.`, `The middle one is <b>${answer}</b>.`], { three: 1, S, pick: 1, lines: [2] });
    push(2, ["Phần còn lại có thể làm hỏng không?", "Can the rest spoil it?"], [`Không. ${S[0]} luôn nhỏ hơn ${answer}, ${S[2]} luôn lớn hơn ${answer}, dù các số sau là gì.`, `No. ${S[0]} is always below ${answer} and ${S[2]} always above it, whatever the other numbers are.`], { three: 1, S, pick: 1, line: 1, lines: [2] }); }
    end(answer < 0 ? ["Không có số nào: <b>−1</b>.", "There is none: <b>−1</b>."] : [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], ["Chỉ đọc ba số: <b>O(1)</b>, mảng dài mấy cũng vậy.", "Only three numbers are read: <b>O(1)</b>, however long the array."], ["Đề cho trả về <b>đáp án bất kỳ</b> thì hỏi: xem ít nhất bao nhiêu dữ liệu là đủ chắc chắn?", "When <b>any answer</b> will do, ask how little of the data is enough to be sure."], n < 3 ? { all: 1, lines: [0, 1] } : { three: 1, S, pick: 1, line: 1, lines: [2] });
    return { answer, steps, A, n, lo, hi };
  },

  draw(st, g, { A, n, lo, hi, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    const B = bars("b", A, 120, (x, i) => (st.all ? (x === lo || x === hi ? "red" : "g2#") : st.mid !== undefined ? (i === st.mid ? (x === lo || x === hi ? "red#" : "g1#") : "soft-") : st.three ? (i > 2 ? "soft-" : st.pick && x === answer ? "g2#" : "g0#") : "g0"), { max: 56 });
    if (st.all) note("lg", ["đỏ: nhỏ nhất và lớn nhất", "red: the smallest and the largest"], { size: 13.5, c: "red" });
    if (st.line) g.line("lv", 6, B.Y(answer), W - 6, B.Y(answer), { c: "g2", w: 2, dash: true, layer: 0 });
    if (st.S) { note("sl", st.pick ? ["ba số đầu, đã xếp", "the first three, sorted"] : ["ba số đầu", "the first three"], { size: 13.5 }); chips("s", st.S, (x) => (st.pick && x === answer ? "g2#" : "g0"), { min: 44 }); }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
