const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3160, Find the Number of Distinct Colors Among the Balls. Repainting a ball changes only two counts, the old color loses one and the new color gains one. Keep both tables and drop a color when its count reaches zero. Viewers play, pause, step or scrub, switch language, change speed and try random a few balls repainted several times.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, [[0, 1], [1, 2], [2, 2], [0, 2], [3, 4], [3, 1], [1, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[1, 4], [2, 5], [1, 3], [3, 4]]] },
    ex1: { name: ["Tô lại đúng màu cũ", "Repainted with the same color"], input: [3, [[1, 5], [1, 5], [1, 6], [2, 6], [1, 5]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = r(2, 4); return [L, arr(r(4, 8), () => [r(0, L), r(1, 4)])];
  },
  code: [
    ["màu của bóng = bảng băm rỗng,     số bóng của màu = bảng băm rỗng", "color of ball = empty map,     balls of color = empty map"],
    ["với mỗi truy vấn (bóng, màu):", "for each query (ball, color):"],
    ["    bóng đã có màu cũ:   số bóng của màu cũ −= 1,   về 0 thì xoá màu đó", "    the ball has an old color:   its count −= 1,   drop the color at 0"],
    ["    ghi màu mới cho bóng,     số bóng của màu mới += 1", "    store the new color,     its count += 1"],
    ["    ghi lại số màu đang có trong bảng", "    output how many colors are in the map"],
  ],

  record([L, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = L <= 5 && Q.length <= 9 && new Set(Q.map((q) => q[1])).size <= 5 && Q.every((q) => q[1] < 100), bc = new Map(), cc = new Map(), answer = [], T = []; for (let i = 0; i < Q.length; i++) { const [b, c] = Q[i], o = bc.get(b); if (o !== undefined) { const k = cc.get(o) - 1; if (k) cc.set(o, k); else cc.delete(o); } bc.set(b, c); cc.set(c, (cc.get(c) || 0) + 1); answer.push(cc.size); if (sm) T.push({ i, b, c, o: o === undefined ? null : o, gone: o !== undefined && !cc.has(o), B: [...bc], C: [...cc], out: [...answer] }); } const last = answer[answer.length - 1], e = T.length ? T[T.length - 1] : null;
    push(0, ["Tô bóng, rồi đếm số màu", "Paint balls, then count the colors"], ["Mỗi truy vấn tô <b>một quả bóng</b>, thay màu cũ. Sau mỗi lần, có bao nhiêu <b>màu khác nhau</b>?", "Each query paints <b>one ball</b>, replacing its color. How many <b>different colors</b> are there after each?"], {});
    push(0, [`Sau lần cuối có ${num(last)} màu`, `After the last one: ${numE(last)} color${es(last)}`], ["Đáp án gồm một số cho mỗi truy vấn.", "The answer has one number per query."], e ? { B: e.B, C: e.C, out: answer } : {});
    push(1, ["Mỗi lần gom lại mọi màu?", "Collect all colors each time?"], ["Tốn O(số bóng) mỗi truy vấn, tổng cộng <b>O(q²)</b>.", "It costs O(balls) per query, <b>O(q²)</b> in total."], {});
    push(2, ["Mỗi lần chỉ hai màu thay đổi", "Only two colors change each time"], ["Màu cũ <b>mất một</b> quả, màu mới <b>thêm một</b> quả. Nhớ mỗi màu đang có mấy quả.", "The old color <b>loses one</b> ball, the new color <b>gains one</b>. Keep how many each color has."], { B: [], C: [], out: [], lines: [0] });
    T.forEach((t) => push(2, [`Tô bóng ${t.b} màu ${t.c}: có ${t.out[t.i]} màu`, `Paint ball ${t.b} with ${t.c}: ${t.out[t.i]} color${es(t.out[t.i])}`], t.o == null ? ["Bóng này <b>chưa có màu</b>, chỉ cần thêm.", "This ball <b>had no color</b>, so just add."] : t.o === t.c ? ["Cùng màu cũ: bớt một rồi thêm một, <b>không đổi</b>.", "The same color: minus one, plus one, <b>no change</b>."] : t.gone ? [`Màu ${t.o} không còn quả nào: <b>xoá khỏi bảng</b>.`, `Color ${t.o} has no balls left: <b>drop it</b>.`] : [`Màu ${t.o} bớt một quả nhưng <b>vẫn còn</b>.`, `Color ${t.o} loses a ball but <b>stays</b>.`], { ...t, lines: t.o == null ? [1, 3, 4] : [1, 2, 3, 4] })); if (!sm) push(2, ["Mỗi truy vấn sửa hai bộ đếm", "Two counters per query"], ["Đáp án là số màu còn trong bảng.", "The answer is the size of the map."], { lines: [1, 2, 3, 4] });
    end(sm ? [`Đáp án: <b>${answer.join(", ")}</b>.`, `The answer: <b>${answer.join(", ")}</b>.`] : [`Có <b>${num(answer.length)}</b> câu trả lời.`, `There are <b>${numE(answer.length)}</b> answers.`], ["Mỗi truy vấn vài thao tác bảng băm: <b>O(q)</b>.", "A few map operations per query: <b>O(q)</b>."], ["Hỏi sau <b>mỗi lần thay đổi</b>? Chỉ sửa phần bị ảnh hưởng.", "Asked after <b>every change</b>? Update only what is affected."], e ? { B: e.B, C: e.C, out: answer, lines: [4] } : { lines: [4] });
    return { answer, steps, L, Q, sm, CO: sm ? [...new Set(Q.map((q) => q[1]))].sort((a, b) => a - b) : [], last: num(last), lastE: numE(last) };
  },

  draw(st, g, { L, Q, sm, CO, last, lastE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const pal = ["g0", "g1", "g3", "g4", "soft"], cl = (c) => pal[CO.indexOf(c) % 5]; note("qn", ["truy vấn: bóng → màu", "queries: ball → color"], { size: 13 }); chips("q", Q.map(([b, c]) => `${b} → ${c}`), (_, i) => cl(Q[i][1]) + (st.i == null ? "" : i === st.i ? "!" : i < st.i ? "-" : ""), { size: 13, h: 24, min: 44 }); if (st.B) { const B = new Map(st.B), C = new Map(st.C), u = Math.min(56, (W - 10) / (L + 1)); y += 26; for (let b = 0; b <= L; b++) { const X = W / 2 + (b - L / 2) * u, c = B.get(b); g.text("bl" + b, X, y - 24, b, { size: 12, c: "soft" }); g.box("b" + b, X, y + 4, 38, 38, { t: c == null ? "" : c, size: 17, bold: true, r: 19, ...look(c == null ? "~" : cl(c) + (b === st.b ? "!" : "")) }); } y += 32; note("cn", ["mỗi màu có mấy quả:", "balls per color:"], { size: 13 }); chips("c", CO.map((c) => [`màu ${c}: ${C.get(c) || 0}`, `color ${c}: ${C.get(c) || 0}`]), (_, i) => (C.has(CO[i]) ? cl(CO[i]) + (CO[i] === st.c ? "!" : "") : CO[i] === st.o ? "red!" : "-"), { size: 13 }); note("on", ["số màu sau mỗi lần:", "colors after each query:"], { size: 13 }); cells("o", Q.map((_, i) => (i < st.out.length ? st.out[i] : "")), (v, i) => (v === "" ? "-" : i === st.i ? "g2!" : "g2"), { max: 34, h: 26, idx: false, size: 15 }); } }
    if (st.done) ans(sm ? [`[${answer.join(", ")}]`, `[${answer.join(", ")}]`] : [`lần cuối: ${last} màu`, `last: ${lastE}`]);
    g.text("floor", 0, y, "");
  },
};
