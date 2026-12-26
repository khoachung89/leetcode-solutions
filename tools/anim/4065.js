const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4065, Rearrange Array by Removing Distinct Values. Round r takes exactly the values that occur more than r times, so count once, sort the distinct values once, and read the piles row by row. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 10 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 3, 2, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[7, 7, 4, 4, 4]] },
    ex1: { name: ["Mọi số khác nhau", "All different"], input: [[9, 8, 7, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(2, 4), v = arr(k, () => r(1, 30)); return [arr(r(4, 10), () => v[r(0, k - 1)])];
  },
  code: [
    "count = Counter(nums)",
    "values = sorted(count)",
    "ans = []",
    "for r in range(max(count.values())):",
    "    for v in values:",
    "        if count[v] > r:",
    "            ans.append(v)",
    "return ans",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cnt = {}; A.forEach((v) => (cnt[v] = (cnt[v] || 0) + 1)); const V = Object.keys(cnt).map(Number).sort((a, b) => a - b), C = V.map((v) => cnt[v]), most = Math.max(...C), answer = [], S = [];
    for (let r = 0; r < most; r++) V.forEach((v, j) => { const yes = C[j] > r; if (yes) answer.push(v); S.push({ r, j, v, yes, k: answer.length }); });
    let left = [...A], plain = []; while (left.length) { const u = [...new Set(left)].sort((a, b) => a - b); u.forEach((v) => { plain.push(v); left.splice(left.indexOf(v), 1); }); }
    if (plain.join() !== answer.join()) throw new Error("recorded run differs from removing by hand");
    const srt = [...A].sort((a, b) => a - b), trap = srt.join() !== answer.join(), sm = V.length <= 8 && A.length <= 14, L = (x) => x.slice(0, 14).join(", ") + (x.length > 14 ? ", …" : "");
    push(0, ["Mỗi vòng lấy mỗi giá trị một bản", "Each round takes one of each value"], ["Mỗi vòng: lấy <b>một bản</b> của mỗi giá trị còn trong mảng, ghi <b>tăng dần</b> vào cuối kết quả. Lặp tới khi mảng rỗng.", "Each round: remove <b>one copy</b> of every value still there and append them <b>in increasing order</b>. Repeat until empty."], { k: 0 });
    push(0, ["Kết quả của ví dụ này", "The result here"], [`<b>${L(answer)}</b>, sau ${most} vòng.`, `<b>${L(answer)}</b>, after ${most} round${es(most)}.`], { k: 0, res: answer });
    push(1, trap ? ["Cái bẫy: chỉ sắp xếp mảng", "The trap: just sort the array"] : ["Xóa từng bản khỏi mảng?", "Delete copies one by one?"], trap ? [`Sắp xếp cho ${L(srt)}: các bản giống nhau đứng cạnh nhau, <b>sai</b>. Còn xóa từng bản khỏi mảng thì mỗi lần phải tìm lại từ đầu.`, `Sorting gives ${L(srt)}: equal copies sit together, which is <b>wrong</b>. And deleting copies one by one searches the array again each time.`] : ["Mỗi lần xóa phải tìm lại trong mảng, rồi dồn các số phía sau: tới <b>O(n²)</b>.", "Each deletion searches the array and shifts what follows: up to <b>O(n²)</b>."], trap ? { k: 0, res: srt, bad: true } : { k: 0 });
    push(1, ["Có mấy bản thì góp mặt mấy vòng", "As many rounds as copies"], ["Vòng <b>r</b> (đếm từ 0) lấy đúng những giá trị có <b>số bản > r</b>. Vậy chỉ cần đếm, không cần xóa gì.", "Round <b>r</b> (from 0) takes exactly the values with <b>more than r copies</b>. So count, and delete nothing."], { k: 0 });
    push(2, ["Đếm rồi xếp thành chồng", "Count, then stack"], [`Các giá trị xếp <b>tăng dần</b> từ trái sang phải. Chồng cao nhất có ${most} bản, nên có ${most} vòng.`, `Values go <b>in increasing order</b> from left to right. The tallest pile has ${most}, so there ${most === 1 ? "is 1 round" : `are ${most} rounds`}.`], { k: 0, pile: true, lines: [0, 1, 2] });
    if (S.length <= 16) S.forEach((q) => push(2, q.yes ? [`Vòng ${q.r}: lấy ${q.v}`, `Round ${q.r}: take ${q.v}`] : [`Vòng ${q.r}: hết số ${q.v}`, `Round ${q.r}: no ${q.v} left`], q.yes ? [`Số ${q.v} có ${C[q.j]} bản, ${C[q.j]} > ${q.r}: ghi vào kết quả.`, `${q.v} has ${C[q.j]} cop${C[q.j] === 1 ? "y" : "ies"}, ${C[q.j]} > ${q.r}: append it.`] : [`Số ${q.v} chỉ có ${C[q.j]} bản, không lớn hơn ${q.r}: bỏ qua.`, `${q.v} has only ${C[q.j]} cop${C[q.j] === 1 ? "y" : "ies"}, not more than ${q.r}: skip.`], { ...q, pile: true, lines: q.yes ? [3, 4, 5, 6] : [3, 4, 5] }));
    else for (let r = 0; r < most; r++) { const got = V.filter((_, j) => C[j] > r), k = S.filter((q) => q.r <= r).at(-1).k; push(2, [`Vòng ${r}: lấy ${got.length} giá trị`, `Round ${r}: take ${got.length} value${es(got.length)}`], [`Lấy <b>${L(got)}</b>: những giá trị có hơn ${r} bản.`, `Take <b>${L(got)}</b>: the values with more than ${r} cop${r === 1 ? "y" : "ies"}.`], { r, k, pile: true, lines: [3, 4, 5, 6] }); }
    end([`<b>${L(answer)}</b>.`, `<b>${L(answer)}</b>.`], ["Đếm O(n), sắp k giá trị khác nhau O(k log k), các vòng xét mọi chồng: <b>O(k × số vòng)</b>, rất nhỏ vì n ≤ 100.", "Count O(n), sort k distinct values O(k log k), then the rounds check every pile: <b>O(k × rounds)</b>, small here since n ≤ 100."], ["Lặp nhiều vòng, mỗi vòng lấy một bản? <b>Đếm tần suất</b> rồi đọc theo hàng, khỏi phải xóa.", "Repeated rounds taking one copy each? <b>Count frequencies</b> and read row by row, with no deleting."], { k: answer.length, pile: true, lines: [7] });
    return { answer, steps, A, V, C, most, sm };
  },

  draw(st, g, { A, V, C, most, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    if (!sm) note("b", ["(mảng không tiện vẽ)", "(array not practical to draw)"]); else {
    note("h", ["nums", "nums"], { size: 13.5 }); cells("a", A.map(String), () => (st.pile ? "line" : "g0"), { idx: false, max: 42, h: 32 });
    const n = A.length, rc = Math.min(42, (W - 14) / n), RX = (i) => W / 2 + (i - (n - 1) / 2) * rc;
    if (st.pile) { const bh = Math.min(32, 150 / most), side = 58, pw = Math.min(64, (W - side - 10) / V.length), PX = (j) => W / 2 + side / 2 + (j - (V.length - 1) / 2) * pw, top = y + 8, PY = (r) => top + (most - 1 - r) * bh + bh / 2, ry = top + most * bh + 70; let q = 0;
    for (let r = 0; r < most; r++) { g.text("rl" + r, PX(0) - pw / 2 - 8, PY(r), g.t(["vòng ", "round "]) + r, { size: 13, a: "end", bold: r === st.r, c: r === st.r ? "g1" : "soft" }); V.forEach((v, j) => { if (C[j] <= r) { if (r === st.r && j === st.j) g.box("no", PX(j), PY(r), Math.min(pw - 6, 44), bh - 4, { t: "–", c: "red", fill: "none", dash: true, r: 5 }); return; } const out = q < st.k, cur = out && (st.j === undefined ? r === st.r : r === st.r && j === st.j); if (out) g.box("g" + r + "_" + j, PX(j), PY(r), Math.min(pw - 6, 44), bh - 4, { t: "", c: "line", fill: "none", dash: true, r: 5, layer: 0 }); g.box("p" + r + "_" + j, out ? RX(q) : PX(j), out ? ry : PY(r), out ? rc - 5 : Math.min(pw - 6, 44), out ? 32 : bh - 4, { t: v, size: Math.min(17, out ? 17 : bh * 0.6, (rc - 6) / String(v).length * 1.7), bold: true, r: 5, c: cur ? "g1" : out ? "g2" : "g0", fill: cur ? "solid" : "tint", ink: cur ? undefined : "ink" }); q++; }); }
    V.forEach((v, j) => g.text("pv" + j, PX(j), top + most * bh + 12, v + " (×" + C[j] + ")", { size: Math.min(13.5, pw / 4), bold: true })); g.text("rh", W / 2, ry - 29, g.t(["kết quả", "result"]), { size: 13.5 }); y = ry + 26; }
    else if (st.res) { note("rh2", st.bad ? ["nếu chỉ sắp xếp", "if we only sort"] : ["kết quả", "result"], { size: 13.5 }); cells("z", st.res.map(String), (v, i) => (st.bad ? (v === String(answer[i]) ? "g0" : "red") : "g2#"), { idx: false, max: 42, h: 32 }); } }
    g.text("floor", 0, y, "");
  },
};
