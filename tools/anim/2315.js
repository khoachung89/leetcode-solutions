const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2315, Count Asterisks. Each bar flips one switch: outside a pair, inside a pair. Count a star only while the switch says outside. Viewers play, pause, step or scrub, switch language, change speed and try random short strings with 0, 2 or 4 bars.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["l|*e*et|c**o|*de|"] },
    ex1: { name: ["Không có vạch nào", "No bars at all"], input: ["**a*"] },
    ex2: { name: ["Hai cặp rỗng", "Two empty pairs"], input: ["||**||"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const f = () => arr(r(0, 3), () => "ab**"[r(0, 3)]).join(""); return [arr(1 + 2 * r(0, 2), f).join("|") + "*"];
  },
  code: [
    "inside = False",
    "count = 0",
    "for ch in s:",
    "    if ch == \"|\":",
    "        inside = not inside",
    "    elif ch == \"*\" and not inside:",
    "        count += 1",
    "return count",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, stars = [...s].filter((c) => c === "*").length, plain = (s.replace(/\|[^|]*\|/g, "").match(/\*/g) || []).length, seg = s.split("|"), out = []; let inside = false, cnt = 0, at = 0;
    [...s].forEach((c, i) => { let k = 0; for (let j = 0; j < i; j++) k += s[j] === "|"; out.push(c !== "|" && k % 2 === 0); });
    const bars = [...s].map((c, i) => (c === "|" ? i : -1)).filter((i) => i >= 0), between = seg.slice(1, -1).join("").split("*").length - 1, wrong = stars - between;
    push(0, ["Đếm sao nằm ngoài các cặp vạch", "Count the stars outside the pairs of bars"], ["Vạch 1 đi với vạch 2, vạch 3 với vạch 4, cứ thế. Chỉ đếm dấu * <b>không</b> nằm trong cặp nào.", "Bar 1 goes with bar 2, bar 3 with bar 4, and so on. Count only the * that are <b>not</b> inside any pair."], { i: 0 });
    push(0, [`Có ${plain} sao ở ngoài`, `${plain} star${es(plain)} outside`], stars === plain ? ["Không sao nào nằm trong một cặp nên đếm hết.", "No star is inside a pair, so all of them count."] : [`Tổng cộng ${stars} sao, nhưng ${stars - plain} sao nằm trong cặp nên không tính.`, `There ${stars === 1 ? "is" : "are"} ${stars} star${es(stars)} in all, but ${stars - plain} of them ${stars - plain === 1 ? "is" : "are"} inside a pair and do${stars - plain === 1 ? "es" : ""} not count.`], { i: 0, show: true, pairs: bars.length / 2 });
    push(1, ["Có vạch ở hai bên là nằm trong?", "A bar on both sides means inside?"], !bars.length ? ["Chuỗi này không có vạch nào nên sao nào cũng ở ngoài. Hãy xem ví dụ chính.", "This string has no bars, so every star is outside. See the main example."] : wrong !== plain ? [`Theo cách đó chỉ đếm được <b>${wrong}</b>. Nhưng đoạn giữa vạch 2 và vạch 3 thuộc về <b>hai cặp khác nhau</b>, nên nó ở ngoài.`, `That way counts only <b>${wrong}</b>. But bars 2 and 3 belong to <b>two different pairs</b>, so what lies between them is outside.`] : ["Lần này không sai, nhưng đoạn giữa vạch 2 và vạch 3 (nếu có) thật ra ở <b>ngoài</b>.", "It does no harm this time, but the part between bar 2 and bar 3 (if any) is really <b>outside</b>."], { i: 0, trap: bars.length > 2 ? [bars[1], bars[2]] : null });
    push(1, ["Mỗi vạch lật một công tắc", "Each bar flips a switch"], ["Vạch lẻ mở cặp, vạch chẵn đóng cặp. Vậy chỉ cần nhớ một điều: đang ở <b>trong</b> hay ở <b>ngoài</b>.", "Odd bars open a pair, even bars close it. So we remember only one thing: are we <b>inside</b> or <b>outside</b>?"], { i: 0 });
    push(2, ["Bắt đầu ở ngoài, đếm được 0", "Start outside, with a count of 0"], ["Chưa gặp vạch nào.", "No bar has been met yet."], { i: 0, fl: false, cnt: 0, lines: [0, 1] });
    seg.forEach((w, k) => { if (k) { at++; inside = !inside; } const k0 = (w.match(/\*/g) || []).length, a = at; at += w.length; if (!inside) cnt += k0; push(2, [k ? `Vạch ${k}: giờ ở ${inside ? "trong" : "ngoài"}` : `Đoạn đầu: ở ngoài`, k ? `Bar ${k}: now ${inside ? "inside" : "outside"}` : "The first part: outside"], !w ? ["Sau đó không có ký tự nào.", "No characters follow."].map((t, j) => (k ? t : ["Chuỗi bắt đầu ngay bằng một vạch.", "The string starts right with a bar."][j])) : !k0 ? [`“${w}” không có sao nào.`, `“${w}” has no star.`] : inside ? [`“${w}” có ${k0} sao, <b>không đếm</b>.`, `“${w}” has ${k0} star${es(k0)}, <b>not counted</b>.`] : [`“${w}” có ${k0} sao, <b>đếm hết</b>: tổng là ${cnt}.`, `“${w}” has ${k0} star${es(k0)}, <b>counted</b>: the total is ${cnt}.`], { i: at, a: k ? a - 1 : a, fl: inside, cnt, pairs: Math.floor(k / 2), lines: [2, ...(k ? [3, 4] : []), ...(k0 && !inside ? [5, 6] : [])] }); });
    const answer = cnt; if (answer !== plain) throw new Error("recorded run differs from deleting the pairs");
    end([`Có <b>${answer}</b> sao nằm ngoài các cặp.`, `<b>${answer}</b> star${es(answer)} ${answer === 1 ? "lies" : "lie"} outside the pairs.`], ["Đọc chuỗi một lượt: <b>O(n)</b>. Chỉ nhớ một công tắc và một số đếm.", "One pass over the string: <b>O(n)</b>. Only a switch and a counter are remembered."], ["Dấu mở và dấu đóng <b>giống hệt nhau</b>, không lồng nhau? Một biến <b>đúng/sai</b> lật qua lại là đủ.", "Opening and closing marks <b>look the same</b> and never nest? One <b>true/false</b> flag that flips is enough."], { i: n, cnt: answer, pairs: bars.length / 2 });
    return { answer, steps, s, out, bars };
  },

  draw(st, g, { s, out, bars, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; const R = cells("s", [...s], (v, i) => { const seen = st.show || i < st.i, now = st.a !== undefined && i >= st.a && i < st.i; if (st.trap && i > st.trap[0] && i < st.trap[1]) return "g1"; if (v === "|") return (seen ? "g3#" : "g3"); if (!seen) return v === "*" ? "g0" : "line"; if (v === "*") return (out[i] ? "g2#" : "red") + (now ? "!" : ""); return (now ? "soft!" : "soft-"); }, { max: 44, h: 38, idx: false, size: 20 });
    for (let k = 0; k < (st.pairs || 0); k++) { const a = R.X(bars[2 * k]), b = R.X(bars[2 * k + 1]), yy = R.y + 28; g.line("p" + k, a, yy, b, yy, { c: "g3", w: 3 }); g.line("pa" + k, a, yy - 6, a, yy, { c: "g3", w: 3 }); g.line("pb" + k, b, yy - 6, b, yy, { c: "g3", w: 3 }); g.text("pt" + k, (a + b) / 2, yy + 13, g.t(["cặp ", "pair "]) + (k + 1), { size: 13, c: "g3", bold: true }); }
    y += 40;
    if (st.fl !== undefined) chips("f", [st.fl ? ["đang ở trong", "inside"] : ["đang ở ngoài", "outside"], [`đã đếm: ${st.cnt}`, `count: ${st.cnt}`]], (v, i) => (i ? "g2" : st.fl ? "red" : "g0"), { size: 16, h: 34 });
    if (st.done) ans([`${answer} sao`, `${answer} star${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
