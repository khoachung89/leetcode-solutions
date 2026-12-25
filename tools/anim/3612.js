const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3612, Process String with Special Operations I. The input has at most 20 characters, so simply act out each one. A star on an empty result does nothing, and doubling must copy the result before appending it. Viewers play, pause, step or scrub, switch language, change speed and try random short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ca*t#%b"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["a#b%*"] },
    ex1: { name: ["Kết quả rỗng", "Empty result"], input: ["*%#"] },
    ex2: { name: ["Chỉ nhân đôi", "Only doubling"], input: ["a###"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let l = 0; return [arr(r(4, 9), () => { const q = r(0, 9), c = q < 5 || l === 0 && q < 8 ? "abcde"[r(0, 4)] : q < 7 ? "*" : q < 8 && l < 7 ? "#" : "%"; l = c === "*" ? Math.max(0, l - 1) : c === "#" ? l * 2 : c === "%" ? l : l + 1; return c; }).join("")];
  },
  code: [
    ["kết quả = danh sách rỗng", "result = empty list"],
    ["với mỗi ký tự c:", "for each character c:"],
    ["    c = *   →   xóa ký tự cuối, nếu có", "    c = *   →   remove the last character, if any"],
    ["    c = #   →   kết quả = kết quả + kết quả", "    c = #   →   result = result + result"],
    ["    c = %   →   đảo ngược kết quả", "    c = %   →   reverse the result"],
    ["    chữ cái   →   nối c vào cuối", "    a letter   →   append c"],
    ["return kết quả", "return result"],
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let a = []; const T = []; [...s].forEach((c, i) => { const o = [...a]; if (c === "*") a.pop(); else if (c === "#") a = [...a, ...a]; else if (c === "%") a.reverse(); else a.push(c); T.push({ i, c, o, a: [...a] }); }); const answer = a.join(""), sh = answer ? `"${answer.length > 24 ? answer.slice(0, 24) + "…" : answer}"` : null;
    push(0, ["Vừa đọc vừa dựng kết quả", "Build the result while reading"], ["Chữ cái thì <b>nối vào cuối</b>. <b>*</b> xóa ký tự cuối, <b>#</b> nhân đôi, <b>%</b> đảo ngược.", "Letters are <b>appended</b>. <b>*</b> removes the last one, <b>#</b> doubles everything, <b>%</b> reverses."], {});
    push(0, sh ? [`Kết quả: ${sh}`, `The result: ${sh}`] : ["Kết quả rỗng", "The result is empty"], [`Đọc hết ${s.length} ký tự theo đúng thứ tự.`, `Read all ${s.length} character${es(s.length)} in order.`], { a });
    push(1, ["Gặp * khi chưa có gì?", "A * on an empty result?"], ["Thì <b>không làm gì cả</b>, không phải lỗi.", "Then <b>nothing happens</b>; it is not an error."], {});
    push(1, ["Nhân đôi ngay trên danh sách đang duyệt?", "Double while looping over the list?"], ["Danh sách dài ra trong lúc duyệt thì <b>không bao giờ hết</b>. Hãy chép một bản trước.", "It grows as you walk it and <b>never ends</b>. Make a copy first."], {});
    push(2, ["Chuỗi rất ngắn, cứ làm đúng như đề", "The string is short, so act it out"], ["Nhiều nhất 20 ký tự, không cần mẹo gì.", "At most 20 characters, no trick needed."], { i: -1, a: [], lines: [0] });
    T.slice(0, 20).forEach((t) => push(2, t.c === "*" ? [t.o.length ? `*: xóa ${t.o.at(-1)} ở cuối` : "*: chưa có gì để xóa", t.o.length ? `*: remove the last ${t.o.at(-1)}` : "*: nothing to remove"] : t.c === "#" ? ["#: nhân đôi", "#: double it"] : t.c === "%" ? ["%: đảo ngược", "%: reverse it"] : [`${t.c}: nối vào cuối`, `${t.c}: append it`], t.a.length ? [`Kết quả giờ dài <b>${t.a.length}</b>.`, `The result now has length <b>${t.a.length}</b>.`] : ["Kết quả đang <b>rỗng</b>.", "The result is <b>empty</b>."], { i: t.i, a: t.a, o: t.o, op: t.c, lines: [1, t.c === "*" ? 2 : t.c === "#" ? 3 : t.c === "%" ? 4 : 5] }));
    end(sh ? [`Kết quả: <b>${sh}</b>.`, `The result: <b>${sh}</b>.`] : ["Kết quả là chuỗi <b>rỗng</b>.", "The result is the <b>empty</b> string."], ["Mỗi ký tự tốn nhiều nhất bằng độ dài kết quả.", "Each character costs at most the length of the result."], ["Nhân đôi liên tục thì <b>dài rất nhanh</b>. Bài II cho chuỗi dài, không dựng nổi nữa.", "Repeated doubling <b>explodes</b>. In part II the string is long and can no longer be built."], { a, i: s.length, lines: [6] });
    return { answer, steps, s };
  },

  draw(st, g, { s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const op = (c) => "*#%".includes(c), row = (key, L, f, h = 38) => { const m = 10; for (let i = 0; i < Math.min(L.length, 40); i += m) { cells(key + i, L.slice(i, i + m), (v, q) => f(v, i + q), { max: 44, h, size: 18, idx: false }); y -= 4; } y += 6; };
    note("n0", ["đầu vào", "input"], { size: 13 }); row("s", [...s].map((c) => (c === "*" ? "∗" : c)), (v, i) => (i === st.i ? "g1!" : st.i != null && i < st.i ? "-" : op(s[i]) ? "g3" : ""));
    if (st.o) { note("n1", ["trước", "before"], { size: 13 }); if (st.o.length) row("o", st.o, (v, i) => (st.op === "*" && i === st.o.length - 1 ? "red~" : ""), 34); else { chips("oe", [["rỗng", "empty"]], () => "-"); } }
    if (st.a) { note("n2", st.o ? ["sau", "after"] : ["kết quả", "result"], { size: 13 }); if (st.a.length) row("a", st.a, (v, i) => (st.op === "#" ? (i >= st.a.length / 2 ? "g2!" : "g0") : st.op === "%" ? "g3" : st.op && st.op !== "*" && i === st.a.length - 1 ? "g2!" : st.op ? "g0" : "g2")); else chips("ae", [["rỗng", "empty"]], () => "-"); }
    if (st.done) ans(answer ? (answer.length > 24 ? answer.slice(0, 24) + "…" : answer) : ["(rỗng)", "(empty)"]);
    g.text("floor", 0, y, "");
  },
};
