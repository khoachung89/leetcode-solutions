const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3921, Score Validator. Follow the rules event by event, and stop right after the tenth W, so that nothing behind it counts. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 6 to 15 events.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["4", "W", "W", "W", "WD", "W", "W", "W", "6", "W", "W", "W", "W", "6", "3"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["1", "4", "W", "6", "WD"]] },
    ex1: { name: ["Mới 9 chữ W", "Only nine W"], input: [["W", "W", "W", "W", "W", "W", "W", "W", "W", "6"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = r(1, 4), o = ["0", "1", "2", "3", "4", "6", "WD", "NB"]; return [arr(r(6, 15), () => (r(0, 4) < w ? "W" : o[r(0, 7)]))];
  },
  code: [
    "for e in events:",
    "    if e == \"W\":",
    "        counter += 1",
    "        if counter == 10: break",
    "    elif e == \"WD\" or e == \"NB\": score += 1",
    "    else: score += int(e)",
    "return [score, counter]",
  ],

  record([E]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = E.length, val = (e) => (e === "W" ? 0 : e === "WD" || e === "NB" ? 1 : +e), S = []; let s = 0, c = 0, i = 0;
    while (i < n && c < 10) { const a = i; if (E[i] === "W") { while (i < n && E[i] === "W" && c < 10) { c++; i++; } } else s += val(E[i++]); S.push({ a, b: i - 1, s, c }); }
    const cut = i, answer = [s, c]; let tenth = -1, q = 0; E.forEach((e, j) => { if (e === "W" && ++q === 10) tenth = j; });
    const kept = tenth < 0 ? E : E.slice(0, tenth + 1), plain = [kept.reduce((t, e) => t + val(e), 0), kept.filter((e) => e === "W").length], all = [E.reduce((t, e) => t + val(e), 0), q];
    if (String(plain) !== String(answer)) throw new Error("the early stop differs");
    push(0, ["Tính điểm theo từng sự kiện", "Score the events one by one"], ["Số: cộng số đó. <b>WD</b>, <b>NB</b>: cộng 1. <b>W</b>: bộ đếm tăng 1, và <b>dừng khi đủ 10</b>.", "A number adds itself. <b>WD</b> and <b>NB</b> add 1. <b>W</b> raises the counter, and we <b>stop at 10</b>."], { b: -1 });
    push(0, [`Điểm ${s}, bộ đếm ${c}`, `Score ${s}, counter ${c}`], [cut < n ? `Dừng ở chữ W thứ mười, bỏ qua ${n - cut} sự kiện cuối.` : "Chưa đủ 10 chữ W nên đọc hết danh sách.", cut < n ? `We stop at the tenth W and ignore the last ${n - cut} event${es(n - cut)}.` : "There are fewer than 10 W, so the whole list is read."], { b: cut - 1, s, c, fin: 1 });
    push(1, ["Cứ cộng hết danh sách?", "Just add up the whole list?"], cut < n ? [`Sẽ ra điểm ${all[0]} và bộ đếm ${all[1]}, trong khi đúng phải là ${s} và ${c}. Các sự kiện tô đỏ <b>không được tính</b>.`, `That gives score ${all[0]} and counter ${all[1]}, but the right answer is ${s} and ${c}. The red events <b>must not count</b>.`] : ["Ở ví dụ này thì đúng, nhưng khi đủ 10 chữ W thì những gì phía sau <b>không được tính</b>.", "It works in this example, but once there are 10 W, whatever follows <b>must not count</b>."], { b: -1, bad: 1 });
    push(1, ["Ý chính: kiểm tra ngay khi vừa đếm W", "Key idea: check right after counting a W"], ["Mỗi sự kiện rơi vào đúng <b>một trong ba nhóm</b>. Chỉ nhóm W mới có thể làm dừng.", "Each event belongs to exactly <b>one of three groups</b>. Only a W can stop us."], { b: -1 });
    push(2, ["Bắt đầu: điểm 0, bộ đếm 0", "Start: score 0, counter 0"], ["Đọc từ trái sang phải.", "Read from left to right."], { b: -1, s: 0, c: 0 });
    S.forEach((t) => { const k = t.b - t.a + 1, e = E[t.a], v = val(e); push(2, e === "W" ? [k > 1 ? `${k} chữ W liền: bộ đếm ${t.c}` : `W: bộ đếm ${t.c}`, k > 1 ? `${k} W in a row: counter ${t.c}` : `W: counter ${t.c}`] : [`${e}: cộng ${v}, điểm ${t.s}`, `${e}: add ${v}, score ${t.s}`], e === "W" ? [t.c === 10 ? "Đủ 10: <b>dừng ngay</b>, không đọc nữa." : `Chưa tới 10, đọc tiếp. Điểm vẫn là ${t.s}.`, t.c === 10 ? "That makes 10: <b>stop now</b> and read no more." : `Not 10 yet, keep reading. The score stays ${t.s}.`] : [e === "WD" || e === "NB" ? `${e} luôn cộng 1 điểm.` : "Cộng đúng giá trị của số.", e === "WD" || e === "NB" ? `${e} always adds 1.` : "Add the number itself."], { a: t.a, b: t.b, s: t.s, c: t.c, lines: e === "W" ? (t.c === 10 ? [0, 1, 2, 3] : [0, 1, 2]) : e === "WD" || e === "NB" ? [0, 4] : [0, 5] }); });
    end([`Trả về <b>[${s}, ${c}]</b>: điểm rồi tới bộ đếm.`, `Return <b>[${s}, ${c}]</b>: the score, then the counter.`], ["Mỗi sự kiện đọc nhiều nhất một lần: <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Each event is read at most once: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Bài mô phỏng: chia các <b>trường hợp</b> cho rõ, và đặt điều kiện dừng <b>ngay sau</b> chỗ làm nó thay đổi.", "In a simulation, separate the <b>cases</b> clearly and put the stop test <b>right after</b> the change that can trigger it."], { b: cut - 1, s, c, fin: 1, lines: [6] });
    return { answer, steps, E, n, cut };
  },

  draw(st, g, { E, n, cut, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    chips("e", E.slice(0, 40), (e, i) => (st.bad ? (i >= cut ? "red#" : "g0") : st.fin ? (i < cut ? (e === "W" ? "g3" : "g2") : "line~") : st.a !== undefined && i >= st.a && i <= st.b ? "g1#" : i <= st.b ? (e === "W" ? "g3" : "g2") : "g0"), { min: 38 });
    y += 4;
    if (st.s !== undefined) {
      note("sl", ["điểm", "score"], { size: 13.5 });
      cells("s", [st.s], () => "g2", { idx: false, max: 70 });
      note("cl", [`bộ đếm W: ${st.c} / 10`, `W counter: ${st.c} / 10`], { size: 13.5 });
      cells("c", Array(10).fill(""), (v, i) => (i < st.c ? (st.c === 10 ? "red#" : "g3#") : "line"), { idx: false, max: 32, h: 20 });
    }
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
