const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3397, Maximum Number of Distinct Elements After Operations. Each number may land anywhere in a range of the same width. Go from small to large and always take the smallest free value in range, which leaves the most room for the ones that follow. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 7, 2, 3, 2, 2], 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 2, 3, 3, 4], 2] },
    ex1: { name: ["Không được đổi", "No change allowed"], input: [[1, 1, 3], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(1, 6)), r(0, 2)];
  },
  code: [
    ["sắp xếp mảng,   đếm = 0,   cuối = −∞", "sort the array,   count = 0,   last = −∞"],
    ["với mỗi x:", "for each x:"],
    ["    chỗ = max(cuối + 1,   x − k)          (chỗ trống nhỏ nhất trong khoảng)", "    spot = max(last + 1,   x − k)          (smallest free value in range)"],
    ["    nếu chỗ ≤ x + k:   đếm += 1,   cuối = chỗ", "    if spot ≤ x + k:   count += 1,   last = spot"],
    ["    ngược lại:   khoảng đã kín,   bỏ qua", "    otherwise:   the range is full,   skip"],
    ["trả về đếm", "return count"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), n = S.length, lo = S[0] - k, hi = S.at(-1) + k, sm = n <= 8 && hi - lo <= 12, T = [], C = []; let answer = 0, la = -Infinity; S.forEach((x, i) => { const c = Math.max(la + 1, x - k), ok = c <= x + k, o = la; if (ok) { answer++; la = c; } if (sm) { C.push(ok ? c : null); T.push({ i, x, c, ok, o, n: answer }); } });
    push(0, [`Mỗi số được cộng từ −${num(k)} tới ${num(k)}`, `Add anything from −${numE(k)} to ${numE(k)} to each`], ["Muốn có <b>nhiều giá trị khác nhau nhất</b> sau khi cộng.", "Afterwards we want <b>as many different values as possible</b>."], {});
    push(0, [`Nhiều nhất ${num(answer)} giá trị`, `At most ${numE(answer)} value${es(answer)}`], [answer === n ? "Ở đây mọi số đều có chỗ riêng." : `${num(n - answer)} số không còn chỗ riêng.`, answer === n ? "Here every number gets its own spot." : `${numE(n - answer)} number${es(n - answer)} find${n - answer === 1 ? "s" : ""} no spot of its own.`], { u: n });
    push(1, ["Thử mọi cách cộng?", "Try every choice?"], [`Mỗi số có ${num(2 * k + 1)} cách, n số là <b>${num(2 * k + 1)}^n</b> cách.`, `Each has ${numE(2 * k + 1)} choice${es(2 * k + 1)}, so <b>${numE(2 * k + 1)}^n</b> in all.`], {});
    push(1, ["Số nào chưa trùng thì giữ nguyên?", "Leave numbers that are not duplicated?"], ["Chưa chắc: giữ nguyên có thể <b>chiếm mất chỗ</b> của số khác.", "Not always: staying put may <b>take another number's spot</b>."], {});
    push(2, ["Xếp chỗ ngồi từ nhỏ tới lớn", "Seat them from small to large"], ["Mọi khoảng <b>rộng bằng nhau</b>, nên ngồi ở chỗ nhỏ nhất luôn để lại nhiều chỗ nhất cho người sau.", "All ranges have <b>the same width</b>, so the smallest free seat leaves the most room."], { u: 0, lines: [0] });
    T.forEach((t) => push(2, t.ok ? [`Số ${num(t.x)}: ngồi chỗ ${num(t.c)}`, `Number ${numE(t.x)}: takes ${numE(t.c)}`] : [`Số ${num(t.x)}: hết chỗ`, `Number ${numE(t.x)}: no spot`], t.ok ? (t.o === -Infinity || t.x - k > t.o ? [`Khoảng từ ${num(t.x - k)} tới ${num(t.x + k)} còn trống từ đầu.`, `Its range ${numE(t.x - k)} to ${numE(t.x + k)} is free from the start.`] : [`Các chỗ tới ${num(t.o)} đã có người, lấy <b>${num(t.o)} + 1</b>.`, `Up to ${numE(t.o)} is taken, so use <b>${numE(t.o)} + 1</b>.`]) : [`Khoảng chỉ tới ${num(t.x + k)}, mà chỗ trống kế tiếp là ${num(t.c)}. <b>Đành trùng</b>.`, `Its range ends at ${numE(t.x + k)}, but the next free spot is ${numE(t.c)}. <b>It must repeat</b>.`], { u: t.i + 1, cur: t.i, c: t.n, lines: t.ok ? [1, 2, 3] : [1, 2, 4] })); if (!sm) push(2, ["Mỗi số lấy chỗ trống nhỏ nhất", "Each takes the smallest free spot"], ["Vượt quá khoảng thì bỏ qua.", "If it falls outside the range, skip it."], { u: 0, lines: [1, 2, 3, 4] });
    end([`Nhiều nhất <b>${num(answer)}</b> giá trị khác nhau.`, `At most <b>${numE(answer)}</b> different value${es(answer)}.`], ["Sắp xếp rồi một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Các khoảng cùng độ rộng tranh chỗ? Đi từ trái, <b>lấy chỗ sớm nhất</b>.", "Equal-width ranges competing? Go left to right and <b>take the earliest spot</b>."], { u: n, lines: [5] });
    return { answer, steps, A, S, C, k, lo, hi, sm };
  },

  draw(st, g, { A, S, C, k, lo, hi, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(khoảng giá trị quá rộng để vẽ)", "(range too wide to draw)"]); else { const cs = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), u = st.u ?? 0, M = (v) => String(v).replace("-", "−"), tk = new Set(C.slice(0, u).filter((v) => v != null)); note("h", st.u == null ? ["mảng ban đầu:", "the array:"] : ["mỗi hàng: khoảng của một số (đã sắp xếp)", "each row: one number's range (sorted)"], { size: 13 }); if (st.u == null) cells("a", A, () => "", { idx: false, max: 42, h: 34 }); table("t", S.map(() => cs.map(M)), (v, i, j) => { const x = cs[j], inn = x >= S[i] - k && x <= S[i] + k; if (st.u == null) return "-"; if (i < u && C[i] === x) return "g2#"; if (!inn) return "-"; return i < u && C[i] == null ? "red" + (i === st.cur ? "!" : "") : i === st.cur ? "g0!" : "g0"; }, { side: S.map((v) => M(v)), sw: 30, max: 36, h: 28, size: 14 });
    note("n", ["ô đậm: giá trị được chọn; đỏ: hết chỗ", "solid: chosen value; red: no spot left"], { size: 13 }); if (st.c != null && !st.done) chips("z", [[`đếm: ${st.c}`, `count: ${st.c}`]], () => "g4"); }
    if (st.done) ans([`${answer} giá trị`, `${answer} value${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
