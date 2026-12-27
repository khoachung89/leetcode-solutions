const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2108, Find First Palindromic String in the Array. Two pointers walk inward from both ends of each word and stop at the first pair that differs; the first word whose pointers meet is returned. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 5 short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["robber", "salad", "rotor", "noon"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["abc", "car", "ada", "racecar", "cool"]] },
    ex1: { name: ["Không có từ nào", "No such word"], input: [["def", "that", "ghi"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => { const h = arr(r(1, 3), () => "abc"[r(0, 2)]), t = [...h].reverse(); const w = h.concat(r(0, 1) ? t : t.slice(1)); if (r(0, 2)) w[r(0, w.length - 1)] = "abc"[r(0, 2)]; return w.join(""); })];
  },
  code: [
    "for w in words:",
    "    i, j = 0, len(w) - 1",
    "    while i < j and w[i] == w[j]:",
    "        i += 1",
    "        j -= 1",
    "    if i >= j:",
    "        return w",
    "return \"\"",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = []; let at = -1;
    for (let k = 0; k < A.length && at < 0; k++) {
      const w = A[k]; let i = 0, j = w.length - 1;
      while (i < j && w[i] === w[j]) { S.push({ k, i, j, t: 1 }); i++; j--; }
      if (i >= j) { at = k; S.push({ k, i, j, t: 2 }); } else S.push({ k, i, j, t: 0 });
    }
    const answer = at < 0 ? "" : A[at], n = A.length;
    if (answer !== (A.find((w) => w === [...w].reverse().join("")) ?? "")) throw new Error("recorded run differs from reversing");
    const lure = A.findIndex((w) => w[0] === w.at(-1)), fooled = lure >= 0 && lure !== at, back = (w) => [...w].reverse().join("");
    push(0, ["Từ đầu tiên đọc xuôi ngược như nhau", "The first word that reads the same both ways"], ["Tìm từ <b>đầu tiên</b> như vậy. Không có thì trả về chuỗi rỗng.", "Find the <b>first</b> such word. If there is none, return an empty string."], { k: -1 });
    push(0, at < 0 ? ["Không có: trả về chuỗi rỗng", "None: return an empty string"] : [`Đáp án: ${answer}`, `The answer: ${answer}`], at < 0 ? ["Từ nào đọc ngược cũng ra từ khác.", "Every word turns into another one when read backwards."] : [`${answer} đọc ngược vẫn là ${answer}.${A.slice(at + 1).some((w) => w === back(w)) ? " Phía sau còn từ khác cũng vậy, nhưng đề chỉ lấy từ đầu tiên." : ""}`, `${answer} backwards is still ${answer}.${A.slice(at + 1).some((w) => w === back(w)) ? " A later word works too, but only the first one counts." : ""}`], { k: -1, win: at, all: at < 0 });
    push(1, fooled ? ["Chỉ so chữ đầu với chữ cuối?", "Compare just the first and last letter?"] : ["Đảo ngược từng từ rồi so?", "Reverse every word and compare?"], fooled ? [`<b>${A[lure]}</b> có hai đầu giống nhau, nhưng đọc ngược là ${back(A[lure])}. Còn đảo cả từ rồi so thì mỗi lần tạo thêm một chuỗi mới.`, `<b>${A[lure]}</b> has equal ends, but backwards it reads ${back(A[lure])}. And reversing whole words makes a new string each time.`] : ["Đúng, nhưng mỗi từ lại tạo một <b>chuỗi mới</b> và luôn đọc hết cả từ.", "That works, but each word makes a <b>new string</b> and is always read to its end."], { k: -1, lure: fooled ? lure : -1 });
    push(1, ["Hai con trỏ đi từ hai đầu vào", "Two pointers walk in from the ends"], ["So từng cặp đối xứng. Gặp cặp <b>khác nhau</b> là bỏ từ đó ngay; <b>gặp nhau ở giữa</b> thì từ đó đạt.", "Compare mirrored pairs. A pair that <b>differs</b> rejects the word at once; <b>meeting in the middle</b> accepts it."], { k: -1 });
    push(2, [`Bắt đầu với “${A[0]}”`, `Start with “${A[0]}”`], ["i ở chữ đầu, j ở chữ cuối.", "i is at the first letter, j at the last."], { k: 0, i: 0, j: A[0].length - 1, t: 3, lines: [0, 1] });
    S.forEach((q) => {
      const w = A[q.k], a = w[q.i], b = w[q.j];
      if (q.t === 1) push(2, [`${w}: ${a} = ${b}`, `${w}: ${a} = ${b}`], ["Cặp này khớp, cả hai con trỏ tiến vào trong.", "This pair matches, so both pointers step inward."], { ...q, lines: [2, 3, 4] });
      else if (q.t === 0) push(2, [`${w}: ${a} ≠ ${b}, bỏ`, `${w}: ${a} ≠ ${b}, reject it`], [q.k + 1 < n ? "Một cặp khác là đủ. Sang từ kế tiếp." : "Một cặp khác là đủ. Đã hết danh sách.", q.k + 1 < n ? "One bad pair is enough. On to the next word." : "One bad pair is enough. The list is finished."], { ...q, lines: [0, 1, 2] });
      else push(2, [`${w}: gặp nhau ở giữa`, `${w}: the pointers met`], [w.length === 1 ? "Từ một chữ cái luôn đọc xuôi ngược như nhau. Trả về ngay." : "Mọi cặp đều khớp. Trả về ngay, các từ phía sau <b>không cần xem</b>.", w.length === 1 ? "A one-letter word always reads the same both ways. Return it." : "Every pair matched. Return at once; later words <b>need no look</b>."], { ...q, lines: [5, 6] });
    });
    end(at < 0 ? ["Không có từ nào: <b>\"\"</b>.", "No word qualifies: <b>\"\"</b>."] : [`Từ đầu tiên là <b>${answer}</b>.`, `The first one is <b>${answer}</b>.`], ["Mỗi chữ cái xem nhiều nhất một lần: <b>O(tổng độ dài)</b>, bộ nhớ O(1).", "Each letter is seen at most once: <b>O(total length)</b>, with O(1) memory."], ["Kiểm tra đối xứng: <b>hai con trỏ từ hai đầu</b>, dừng ở cặp lệch đầu tiên. Cùng kiểu với bài 125 và 680.", "To test symmetry, use <b>two pointers from the ends</b> and stop at the first mismatch. Problems 125 and 680 work the same way."], { k: -1, win: at, all: at < 0, lines: [at < 0 ? 7 : 6] });
    return { answer, steps, A, at };
  },

  draw(st, g, { A, at, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("w", A, (v, i) => (st.all ? "red" : st.win >= 0 ? (i === st.win ? "g2#" : i < st.win ? "red" : "line") : i === st.lure ? "red#" : i === st.k ? (st.t === 2 ? "g2#" : st.t === 0 ? "red#" : "g1#") : i < st.k ? "red" : "g0"), { size: 16, min: 48 });
    if (st.k >= 0) {
      const w = A[st.k], i = st.i, j = st.j;
      y += 28;
      const R = cells("c", [...w], (v, x) => (x < i || x > j || st.t === 2 ? "g2" : x === i || x === j ? (st.t === 1 ? "g2#" : st.t === 0 ? "red#" : "g1#") : "line"), { max: 46, h: 42, size: 21 });
      const up = R.y - R.h / 2 - 11, p = { size: 15, bold: true, c: "g1" };
      if (i === j) g.text("pi", R.X(i), up, "i = j", p);
      else if (i < j) { g.text("pi", R.X(i), up, "i", p); g.text("pj", R.X(j), up, "j", p); }
    }
    if (st.done) { y += 4; ans(answer || '""'); }
    g.text("floor", 0, y, "");
  },
};
