const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 442, Find All Duplicates in an Array. The values fit the places exactly, so the value v can own place v. A minus sign there is a free tick mark, the number itself stays readable, and finding the mark already set means a duplicate. Viewers play, pause, step or scrub, switch language, change speed and try random four to nine numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 6, 3, 1, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 3, 2, 7, 8, 2, 3, 1]] },
    ex1: { name: ["Không số nào trùng", "No duplicates"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 9), o = []; const c = {}; while (o.length < n) { const v = r(1, n); if ((c[v] || 0) < 2) { c[v] = (c[v] || 0) + 1; o.push(v); } } return [o];
  },
  code: [
    ["với mỗi số x trong mảng:", "for each number x in the array:"],
    ["    v = |x|          (dấu có thể đã bị đổi)", "    v = |x|          (its sign may have been flipped)"],
    ["    ô v đang âm:     v đã gặp rồi, ghi v vào kết quả", "    place v is negative:     v was seen, add v to the result"],
    ["    không thì:     đổi ô v thành số âm", "    otherwise:     make place v negative"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = [...A], S = [], answer = [], sm = n <= 10; for (let i = 0; i < n; i++) { const v = Math.abs(B[i]), dup = B[v - 1] < 0, neg = B[i] < 0; if (dup) answer.push(v); else B[v - 1] = -B[v - 1]; if (sm) S.push({ i, v, dup, neg, a: [...B], o: [...answer] }); }
    push(0, ["Số nào xuất hiện hai lần?", "Which numbers appear twice?"], [`Có ${num(n)} số, đều nằm trong <b>1 … ${num(n)}</b>, mỗi số một hoặc hai lần. Phải làm trong O(n) và <b>không thêm bộ nhớ</b>.`, `There ${n === 1 ? "is" : "are"} ${numE(n)} number${es(n)}, all within <b>1 … ${numE(n)}</b>, each once or twice. Do it in O(n) with <b>no extra memory</b>.`], { a: A, o: [] });
    push(0, answer.length ? [answer.length <= 6 ? `Đó là ${answer.map(num).join(", ")}` : `Có ${num(answer.length)} số`, answer.length <= 6 ? `They are ${answer.map(numE).join(", ")}` : `There are ${numE(answer.length)}`] : ["Không có số nào", "There are none"], ["Trả về theo thứ tự nào cũng được.", "Any order is fine."], { a: A, o: answer, hl: 1 });
    push(1, ["Dùng bảng băm, hay sắp xếp?", "A hash table, or sorting?"], ["Bảng băm nhanh nhưng tốn <b>O(n) bộ nhớ</b>. Sắp xếp không tốn bộ nhớ nhưng mất <b>O(n log n)</b>. Đề đòi cả hai cùng tốt.", "A hash table is fast but takes <b>O(n) memory</b>. Sorting saves memory but takes <b>O(n log n)</b>. We are asked for both at once."], { a: A, o: [] });
    push(2, ["Số v làm chủ ô v", "The value v owns place v"], [`Giá trị chạy từ 1 tới ${num(n)}, vừa khớp với số ô. Các số đều dương, nên <b>dấu trừ</b> là chỗ trống để đánh dấu mà <b>không mất giá trị</b>.`, `Values run from 1 to ${numE(n)}, just like the places. All are positive, so <b>the minus sign</b> is free for a mark and <b>loses no value</b>.`], { a: A, o: [], lines: [0] });
    if (sm) S.forEach((t) => push(2, t.dup ? [`Ô ${t.v} đã âm: ${t.v} bị trùng`, `Place ${t.v} is negative: ${t.v} is a duplicate`] : [`Gặp ${t.v}: đánh dấu ô ${t.v}`, `Meet ${t.v}: mark place ${t.v}`], [`${t.neg ? `Ô này ghi −${t.v}, nhưng bỏ dấu đi vẫn đọc được <b>${t.v}</b>. ` : ""}${t.dup ? "Lần trước đã đánh dấu rồi." : `Ô ${t.v} đang dương: lần đầu gặp ${t.v}.`}`, `${t.neg ? `This place shows −${t.v}, but without the sign it still reads <b>${t.v}</b>. ` : ""}${t.dup ? "It was marked the first time." : `Place ${t.v} was positive: ${t.v} is new.`}`], { a: t.a, o: t.o, cur: t.i, v: t.v, dup: t.dup, lines: t.dup ? [1, 2] : [1, 3] })); else push(2, ["Đi một lượt, đánh dấu dần", "One pass, marking as you go"], [`Tìm được ${num(answer.length)} số trùng.`, `${numE(answer.length)} duplicate${es(answer.length)} found.`], { a: A, o: [], lines: [1, 2, 3] });
    end(answer.length ? [`Bị trùng: <b>${answer.slice(0, 10).map(num).join(", ")}</b>.`, `Duplicates: <b>${answer.slice(0, 10).map(numE).join(", ")}</b>.`] : ["Không có số nào trùng.", "There are no duplicates."], ["Một lượt: <b>O(n)</b>, thêm <b>O(1)</b> bộ nhớ.", "One pass: <b>O(n)</b>, with <b>O(1)</b> extra memory."], ["Giá trị nằm trong 1 … n: <b>dùng chính mảng làm bảng đánh dấu</b>.", "Values within 1 … n: <b>let the array itself be the table of marks</b>."], { a: sm ? B : A, o: answer });
    return { answer, steps, n, sm, answer };
  },

  draw(st, g, { n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { y += 14; const R = cells("a", st.a.map(mi), (v, i) => { const own = st.v === i + 1; if (st.hl) return st.o.includes(Math.abs(st.a[i])) ? "g2" : ""; if (i === st.cur) return own ? (st.dup ? "red!" : "g1!") : "g1!"; if (own) return st.dup ? "red#" : "g3#"; return st.a[i] < 0 ? "g3" : "g0"; }, { max: 46, h: 40, size: 18, base: 1 }); if (st.cur != null && st.v - 1 !== st.cur) { const x1 = R.X(st.cur), x2 = R.X(st.v - 1), L = Math.abs(x2 - x1); g.line("ar", x1, R.y + 40, x2, R.y + 40, { c: st.dup ? "red" : "g3", w: 2.4, arrow: true, bend: (x2 > x1 ? -1 : 1) * Math.min(26, 12 + L / 14) }); } y += 34; note("lg", ["tím: ô đã đánh dấu bằng số âm", "purple: places marked with a minus"], { size: 13, c: "g3" }); const o = st.o; g.text("rl", W / 2 - 60, y + 14, g.t(["bị trùng", "twice"]), { size: 13.5, c: "soft", a: "end" }); const m = Math.max(1, Math.min(4, answer.length)), cw = Math.min(38, (W / 2 + 50) / 5); for (let q = 0; q < Math.max(answer.length, 1); q++) g.box("o" + q, W / 2 - 50 + (q + 0.5) * cw, y + 14, cw - 5, 28, { t: q < o.length ? String(o[q]) : "", size: 15, bold: true, r: 6, c: q < o.length ? "g2" : "line", fill: q < o.length ? "tint" : "none", on: st.dup && q === o.length - 1 }); y += 34; }
    g.text("floor", 0, y, "");
  },
};
