const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2841, Maximum Sum of Almost Unique Subarray. A window of fixed length slides one place at a time: one number enters, one leaves. The sum and the count of each value follow along, and only windows with enough different values may compete. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with a small window.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 7, 9, 9, 2, 8, 9], 3, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 6, 7, 3, 1, 7], 3, 4] },
    ex1: { name: ["Không đoạn nào đủ", "No window qualifies"], input: [[1, 2, 1, 2, 1, 2, 1], 3, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9), k = r(2, Math.min(5, n)); return [arr(n, () => r(1, 6)), r(1, k), k];
  },
  code: [
    ["đếm = bảng rỗng,     tổng = 0,     tốt = 0", "count = empty map,     sum = 0,     best = 0"],
    ["với mỗi vị trí i:", "for each place i:"],
    ["    nums[i] vào:   tổng += nums[i],     đếm[nums[i]] += 1", "    nums[i] enters:   sum += nums[i],     count[nums[i]] += 1"],
    ["    nums[i − k] ra:   tổng −= nums[i − k],     đếm giảm 1          (về 0 thì xóa khỏi bảng)", "    nums[i − k] leaves:   sum −= nums[i − k],     count down by 1          (at 0 remove it)"],
    ["    đủ k số và bảng có ≥ m giá trị:   tốt = max(tốt, tổng)", "    k numbers and at least m values:   best = max(best, sum)"],
    ["trả về tốt", "return best"],
  ],

  record([A, m, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10 && A.every((v) => v < 100), H = new Map(), T = []; let s = 0, answer = 0, W1 = -1; for (let i = 0; i < n; i++) { H.set(A[i], (H.get(A[i]) || 0) + 1); s += A[i]; if (i >= k) { const q = A[i - k]; s -= q; if (H.get(q) === 1) H.delete(q); else H.set(q, H.get(q) - 1); } if (i >= k - 1) { const ok = H.size >= m, up = ok && s > answer; if (up) { answer = s; W1 = i - k + 1; } if (sm) T.push({ i: i - k + 1, s, d: H.size, ok, up, H: [...H].sort((a, b) => a[0] - b[0]), b: answer }); } }
    push(0, [`Đoạn dài ${num(k)} có tổng lớn nhất`, `The window of ${numE(k)} with the largest sum`], [`Chỉ tính các đoạn có ít nhất <b>${num(m)}</b> giá trị khác nhau.`, `Only windows with at least <b>${numE(m)}</b> different value${es(m)} count.`], {});
    push(0, answer ? [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`] : ["Không đoạn nào đủ điều kiện", "No window qualifies"], answer ? (sm ? [`${A.slice(W1, W1 + k).join(" + ")} = <b>${answer}</b>.`, `${A.slice(W1, W1 + k).join(" + ")} = <b>${answer}</b>.`] : ["Là một trong các đoạn hợp lệ.", "It is one of the valid windows."]) : ["Trả về <b>0</b>.", "Return <b>0</b>."], { w: answer ? W1 : null });
    push(1, ["Cộng lại từ đầu cho mỗi đoạn?", "Add up every window from scratch?"], ["Hai đoạn liền nhau chung gần hết các số: tính lại là <b>lãng phí</b>.", "Neighbouring windows share nearly everything: recomputing is <b>wasteful</b>."], {});
    push(2, ["Một số vào, một số ra", "One number in, one number out"], ["Giữ <b>tổng</b> và <b>bảng đếm</b> của cửa sổ. Số dòng trong bảng là số giá trị khác nhau.", "Keep the window's <b>sum</b> and a <b>count table</b>. The number of rows is the number of different values."], { lines: [0, 1, 2, 3] });
    T.forEach((t, q) => push(2, t.ok ? [`Tổng ${t.s}, ${t.d} giá trị: hợp lệ`, `Sum ${t.s}, ${t.d} value${es(t.d)}: valid`] : [`Tổng ${t.s}, chỉ ${t.d} giá trị: loại`, `Sum ${t.s}, only ${t.d} value${es(t.d)}: rejected`], [(q ? `<b>${A[t.i + k - 1]}</b> vào, <b>${A[t.i - 1]}</b> ra. ` : "Cửa sổ đầu tiên. ") + (t.up ? "Tốt nhất đến giờ." : t.ok ? `Không hơn ${t.b}.` : `Cần ít nhất ${m}.`), (q ? `<b>${A[t.i + k - 1]}</b> enters, <b>${A[t.i - 1]}</b> leaves. ` : "The first window. ") + (t.up ? "The best so far." : t.ok ? `No better than ${t.b}.` : `At least ${m} needed.`)], { w: t.i, ...t, on: true, lines: q ? [1, 2, 3, 4] : [1, 2, 4] })); if (!sm) push(2, ["Trượt cửa sổ hết mảng", "Slide across the array"], ["Mỗi bước chỉ sửa hai chỗ.", "Each step touches just two entries."], { lines: [1, 2, 3, 4] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest sum: <b>${numE(answer)}</b>.`], ["Mỗi số vào ra một lần: <b>O(n)</b>.", "Each number enters and leaves once: <b>O(n)</b>."], ["Độ dài đoạn cố định? <b>Cửa sổ trượt</b>, cập nhật chỗ vào và chỗ ra.", "Fixed window length? <b>Slide it</b>, updating what enters and what leaves."], { w: answer ? W1 : null, lines: [5] });
    return { answer, steps, A, m, k, sm, out: num(answer), outE: numE(answer), V: [...new Set(A)].sort((a, b) => a - b), mv: num(m), mE: numE(m), kv: num(k), kE: numE(k) };
  },

  draw(st, g, { A, m, k, sm, out, outE, V, mv, mE, kv, kE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const col = (v) => "g" + (V.indexOf(v) % 5), w = st.w, C = cells("a", A, (v, i) => (w == null ? (st.done ? "-" : col(v)) : i >= w && i < w + k ? col(v) + (st.on ? "" : "!") : st.on && i === w - 1 ? "red~" : "-"), { max: 44 }); if (w != null) { g.line("w", C.X(w) - C.c / 2 + 3, y + 2, C.X(w + k - 1) + C.c / 2 - 3, y + 2, { c: st.on && !st.ok ? "red" : "g2", w: 3.2 }); } y += 12; if (st.H) chips("h", st.H.map(([v, c]) => `${v}: ×${c}`), (_, i) => col(st.H[i][0]), { size: 13, h: 26 }); }
    chips("z", [...(st.on ? [[`tổng: ${st.s}`, `sum: ${st.s}`], [`khác nhau: ${st.d}`, `different: ${st.d}`], [`tốt nhất: ${st.b}`, `best: ${st.b}`]] : [[`độ dài ${kv}`, `length ${kE}`], [`ít nhất ${mv} giá trị`, `at least ${mE} value${mE === "1" ? "" : "s"}`]])], (_, i) => (st.on ? ["soft", st.ok ? "g2" : "red", st.up ? "g3!" : "g3"][i] : "soft"), { size: 13 });
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
