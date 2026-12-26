const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3258, Count Substrings That Satisfy K-Constraint I. A substring is fine when it has at most k zeros or at most k ones. Anything inside a fine substring is fine too, so a sliding window finds, for each right end, how many starts work. Viewers play, pause, step or scrub, switch language, change speed and try random binary strings of 4 to 8 characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["10101", 1] },
    ex1: { name: ["Toàn số 1", "All ones"], input: ["1111", 1] },
    ex2: { name: ["Hai nhóm liền nhau", "Two blocks"], input: ["000111", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8); return [arr(n, () => r(0, 1)).join(""), r(1, 2)];
  },
  code: [
    "def countKConstraintSubstrings(s, k):",
    "    cnt = [0, 0]",
    "    left = total = 0",
    "    for right, ch in enumerate(s):",
    "        cnt[int(ch)] += 1",
    "        while cnt[0] > k and cnt[1] > k:",
    "            cnt[int(s[left])] -= 1",
    "            left += 1",
    "        total += right - left + 1",
    "    return total",
  ],

  record([s, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, A = [...s]; const miss = []; let plain = 0, both = 0; for (let i = 0; i < n; i++) { const c = [0, 0]; for (let j = i; j < n; j++) { c[+s[j]]++; if (c[0] <= k || c[1] <= k) plain++; if (c[0] <= k && c[1] <= k) both++; else if (c[0] <= k || c[1] <= k) miss.push(s.slice(i, j + 1)); } }
    const all = n * (n + 1) / 2;
    push(0, [`Đếm chuỗi con có ít số 0 hoặc ít số 1`, "Count substrings with few 0s or few 1s"], [`Chuỗi con hợp lệ khi có không quá <b>${k}</b> số 0, <b>hoặc</b> không quá <b>${k}</b> số 1. Thỏa một trong hai là đủ.`, `A substring is valid with at most <b>${k}</b> zero${es(k)}, <b>or</b> at most <b>${k}</b> one${es(k)}. Either one is enough.`], { L: 0, R: -1 });
    push(0, [`Có ${plain} chuỗi con hợp lệ`, `${plain} substring${es(plain)} ${plain === 1 ? "is" : "are"} valid`], [`Trong tất cả ${all} chuỗi con, <b>${plain}</b> hợp lệ.`, `Of all ${all} substrings, <b>${plain}</b> ${plain === 1 ? "is" : "are"} valid.`], { L: 0, R: -1, tot: plain });
    push(1, ["“Hoặc”, không phải “và”", "“Or”, not “and”"], [both !== plain ? `Nếu bắt <b>cả hai</b> đều không quá ${k} thì chỉ đếm được ${both}, <b>thiếu</b> ${plain - both}. Còn thử mọi chuỗi con rồi đếm lại từ đầu thì tốn tới <b>O(n³)</b>.` : "Lần này “và” cũng ra đúng số đó, nhưng chỉ là tình cờ. Còn thử mọi chuỗi con rồi đếm lại từ đầu thì tốn tới <b>O(n³)</b>.", both !== plain ? `Asking for <b>both</b> to be at most ${k} counts only ${both}, <b>missing</b> ${plain - both}. And trying every substring with a fresh count costs up to <b>O(n³)</b>.` : "Here “and” happens to give the same number, only by luck. And trying every substring with a fresh count costs up to <b>O(n³)</b>."], { L: 0, R: -1, miss: miss.slice(0, 6), more: miss.length > 6 });
    push(1, ["Đoạn hợp lệ thì mọi phần của nó cũng hợp lệ", "Inside a valid stretch, all is valid"], ["Cắt bớt thì số 0 và số 1 chỉ giảm. Nên với mỗi đầu phải, chỉ cần tìm <b>đầu trái xa nhất</b> còn hợp lệ. Đầu trái đó chỉ tiến, không lùi.", "Cutting it down only lowers the counts. So for each right end, just find the <b>farthest left start</b> that is still valid. That start only moves forward."], { L: 0, R: -1 });
    push(2, ["Cửa sổ rỗng", "An empty window"], ["Chỉ thu lại từ bên trái khi <b>cả hai</b> số đếm đều vượt k.", "Shrink from the left only when <b>both</b> counts are above k."], { L: 0, R: -1, c: [0, 0], tot: 0, lines: [1, 2] });
    let L = 0, tot = 0; const c = [0, 0], rec = n <= 14;
    for (let R = 0; R < n; R++) { c[+s[R]]++; const over = c[0] > k && c[1] > k;
      if (over) { if (rec) push(2, [`Thêm ${s[R]}: cả hai đều vượt ${k}`, `Add ${s[R]}: both counts are above ${k}`], [`${c[0]} số 0 và ${c[1]} số 1: hết hợp lệ, phải bỏ bớt bên trái.`, `${c[0]} zeros and ${c[1]} ones: no longer valid, so drop some on the left.`], { L, R, c: [...c], tot, over, lines: [3, 4, 5] }); const L0 = L; while (c[0] > k && c[1] > k) c[+s[L++]]--; tot += R - L + 1; if (rec) push(2, [`Bỏ ${L - L0} ký tự bên trái, cộng ${R - L + 1}`, `Drop ${L - L0} on the left, add ${R - L + 1}`], [`Lại hợp lệ. Có <b>${R - L + 1}</b> chuỗi con kết thúc ở đây. Tổng ${tot}.`, `Valid again. <b>${R - L + 1}</b> substring${es(R - L + 1)} end${R === L ? "s" : ""} here. Total ${tot}.`], { L, R, c: [...c], tot, sub: 1, lines: [5, 6, 7, 8] }); }
      else { tot += R - L + 1; if (rec) push(2, [`Thêm ${s[R]}: vẫn hợp lệ, cộng ${R - L + 1}`, `Add ${s[R]}: still valid, add ${R - L + 1}`], [`Có <b>${R - L + 1}</b> chuỗi con kết thúc ở đây, mỗi chỗ bắt đầu trong cửa sổ cho một chuỗi. Tổng ${tot}.`, `<b>${R - L + 1}</b> substring${es(R - L + 1)} end${R === L ? "s" : ""} here, one for each start in the window. Total ${tot}.`], { L, R, c: [...c], tot, sub: 1, lines: [3, 4, 8] }); } }
    if (!rec) push(2, ["Trượt cửa sổ hết chuỗi", "Slide the window along"], [`Tổng ${tot}.`, `Total ${tot}.`], { L: 0, R: -1, tot, lines: [3, 4, 5, 6, 7, 8] });
    const answer = tot; if (answer !== plain) throw new Error("differs");
    end([`Có <b>${answer}</b> chuỗi con hợp lệ.`, `<b>${answer}</b> valid substring${es(answer)}.`], ["Mỗi ký tự vào và ra cửa sổ nhiều nhất một lần: <b>O(n)</b>.", "Each character enters and leaves the window at most once: <b>O(n)</b>."], ["Đếm đoạn con mà “hợp lệ thì mọi phần cũng hợp lệ”? Dùng <b>cửa sổ trượt</b>, mỗi đầu phải cộng độ dài cửa sổ. Họ hàng: bài 713.", "Counting stretches where every part of a valid one is valid? Use a <b>sliding window</b> and add its length for each right end. A relative: problem 713."], { L: 0, R: -1, tot: answer, lines: [9] });
    return { answer, steps, A, k, s, rec };
  },

  draw(st, g, { A, k, s, rec, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6; const w = st.R >= st.L;
    const R = cells("a", A, (v, i) => (!w ? "g0" : i < st.L || i > st.R ? "line" : st.over ? "red" : i === st.R ? "g1#" : "g1"), { max: 46, h: 38 });
    if (w) g.box("win", (R.X(st.L) + R.X(st.R)) / 2, R.y, (st.R - st.L + 1) * R.c + 2, 47, { t: "", r: 9, c: st.over ? "red" : "g1", fill: "none", on: true, layer: 0 });
    if (st.c) { y += 4; const T = [["số 0", "zeros"], ["số 1", "ones"]], cw = Math.min(150, W / 2 - 6); [0, 1].forEach((d) => g.box("c" + d, W / 2 + (d ? 1 : -1) * (cw / 2 + 4), y + 17, cw, 32, { t: g.t(T[d]) + ": " + st.c[d] + (st.c[d] > k ? " > " : " ≤ ") + k, size: 15, bold: true, r: 8, c: st.over ? "red" : st.c[d] > k ? "soft" : "g2", fill: "tint" })); y += 44; }
    if (st.sub && rec) { note("ns", ["kết thúc ở đây:", "ending here:"], { size: 13 }); chips("s", arr(st), () => "g2"); }
    if (st.tot !== undefined && !st.done) note("nt", [`tổng: ${st.tot}`, `total: ${st.tot}`], { size: 15, bold: true, c: "g2" });
    if (st.miss && st.miss.length) { note("nm", ["hợp lệ nhưng bị “và” bỏ sót:", "valid, but missed by “and”:"], { size: 13 }); chips("ms", st.more ? [...st.miss, "…"] : st.miss, () => "red"); }
    if (st.done) ans(String(answer));
    function arr(q) { const o = []; for (let i = q.R; i >= q.L; i--) o.push(s.slice(i, q.R + 1)); return o; }
    g.text("floor", 0, y, "");
  },
};
