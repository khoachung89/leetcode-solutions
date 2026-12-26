const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1598, Crawler Log Folder. Only the depth matters, not the folder names. Going up at the main folder does nothing, so the depth never drops below 0. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 7 moves.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["../", "a/", "b/", "./", "../", "c/"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["d1/", "d2/", "../", "d21/", "./"]] },
    ex1: { name: ["Lên mãi vẫn ở gốc", "Always at the top"], input: [["d1/", "../", "../", "../"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), (i) => ["../", "../", "./", "a" + i + "/", "b" + i + "/", "c" + i + "/"][r(0, 5)])];
  },
  code: [
    "depth = 0",
    "for op in logs:",
    "    if op == \"../\":",
    "        depth = max(0, depth - 1)",
    "    elif op != \"./\":",
    "        depth += 1",
    "return depth",
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = L.length, toy = n <= 9, S = [], P = []; let raw = 0; L.forEach((o, i) => { const b = P.length; if (o === "../") { P.pop(); raw--; } else if (o !== "./") { P.push(o.slice(0, -1)); raw++; } S.push({ i, o, b, d: P.length, P: [...P] }); }); const answer = P.length, bad = raw !== answer, deep = Math.max(1, ...S.map((e) => e.d)), up = S.find((e) => e.o === "../" && !e.b);
    { let d = 0; for (const o of L) d = o === "../" ? (d ? d - 1 : 0) : o === "./" ? d : d + 1; if (d !== answer) throw new Error("differs from a plain counter"); }
    push(0, ["Phải lùi mấy bước để về gốc?", "How many steps back to the main folder?"], ["<b>x/</b> là vào thư mục x, <b>../</b> là lên thư mục cha, <b>./</b> là đứng yên. Đang ở gốc mà lên nữa thì vẫn ở gốc.", "<b>x/</b> enters folder x, <b>../</b> goes to the parent, <b>./</b> stays put. Going up from the main folder stays there."], { P: [] });
    push(0, [`Cần ${num(answer)} bước`, `${numE(answer)} step${es(answer)}`], [answer ? `Cuối cùng đang ở sâu ${num(answer)} tầng.` : "Cuối cùng đang ở ngay thư mục gốc.", answer ? `We end up ${numE(answer)} level${es(answer)} deep.` : "We end up in the main folder."], { P: [...P], all: true });
    push(1, ["Vào thì cộng 1, lên thì trừ 1?", "Plus 1 going in, minus 1 going up?"], bad ? [`Ra <b>${String(raw).replace("-", "−")}</b> thay vì ${num(answer)}. Lệnh ../ ở bước ${num(up.i + 1)} làm độ sâu thành <b>−1</b>, một nơi không tồn tại.`, `That gives <b>${String(raw).replace("-", "−")}</b>, not ${numE(answer)}. The ../ at move ${numE(up.i + 1)} makes the depth <b>−1</b>, a place that does not exist.`] : ["Ở đây không sao, nhưng đang ở gốc mà gặp ../ thì độ sâu sẽ thành <b>−1</b>, một nơi không tồn tại.", "It does no harm here, but a ../ at the main folder would make the depth <b>−1</b>, a place that does not exist."], bad ? { P: [], bad: up.i } : { P: [] });
    push(1, ["Chỉ cần nhớ độ sâu, chặn ở 0", "Just track the depth, never below 0"], ["Đề không hỏi <b>tên</b> thư mục nào, nên một con số là đủ thay cho cả ngăn xếp.", "Nobody asks for the folder <b>names</b>, so one number replaces the whole stack."], { P: [] });
    if (toy) S.forEach((e) => push(2, e.o === "../" ? (e.b ? [`../ lên một tầng: sâu ${num(e.d)}`, `../ goes up: depth ${numE(e.d)}`] : ["../ ở gốc: vẫn là 0", "../ at the top: still 0"]) : e.o === "./" ? [`./ đứng yên: sâu ${num(e.d)}`, `./ stays: depth ${numE(e.d)}`] : [`Vào ${e.o}, sâu ${num(e.d)}`, `Enter ${e.o}, depth ${numE(e.d)}`], e.o === "../" ? (e.b ? ["Rời thư mục trong cùng.", "Leave the innermost folder."] : ["max(0, −1) là 0: <b>không có gì để rời</b>.", "max(0, −1) is 0: <b>nothing to leave</b>."]) : e.o === "./" ? ["Không có gì thay đổi.", "Nothing changes."] : ["Thêm một tầng.", "One more level."], { i: e.i, P: e.P, lines: e.o === "../" ? (e.i ? [1, 2, 3] : [0, 1, 2, 3]) : e.o === "./" ? [1, 4] : e.i ? [1, 4, 5] : [0, 1, 4, 5] }));
    else push(2, ["Đi qua từng thao tác", "Go through the moves"], [`${num(n)} thao tác.`, `${numE(n)} moves.`], { P: [], lines: [1, 2, 3, 4, 5] });
    end([`<b>${num(answer)}</b> bước.`, `<b>${numE(answer)}</b> step${es(answer)}.`], ["Mỗi thao tác xem một lần: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ.", "Each move is read once: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Chỉ hỏi <b>chiều cao</b> ngăn xếp? Một biến đếm là đủ. Cần cả tên thư mục thì phải giữ ngăn xếp, như bài 71.", "Only the <b>height</b> of a stack is asked? A counter will do. If the names matter, keep the stack, as in problem 71."], { P: [...P], all: true });
    return { answer, steps, L, toy, deep };
  },

  draw(st, g, { L, toy, deep, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(nhiều thao tác quá, không vẽ)", "(too many moves to draw)"]); else {
      chips("o", L, (v, i) => (i === st.bad ? "red#" : i === st.i ? "g1#" : st.i !== undefined && i < st.i ? "line" : "g0"), { size: 14.5, h: 28, min: 38 });
      y += 12; const h = 34; const path = ["gốc", ...st.P];
      for (let d = 0; d <= deep; d++) { const Y = y + 16 + d * h, x = W / 2 - 60 + d * Math.min(26, 110 / deep), on = d < path.length, cur = d === path.length - 1; g.text("d" + d, W / 2 - 118, Y, d, { size: 14, bold: true, c: cur ? (st.all ? "g2" : "g1") : "soft" }); if (on) { g.box("f" + d, x + 30, Y, 84, h - 8, { t: d ? path[d] + "/" : ["gốc", "main"], size: 14.5, bold: true, r: 6, ...look(cur ? (st.all ? "g2#" : "g1#") : d ? "g3" : "ink") }); if (d) g.line("e" + d, x - 26, Y - h / 2 + 2, x - 14, Y, { c: "soft", w: 2 }); } }
      y += (deep + 1) * h + 4; note("k", ["số bên trái: độ sâu", "numbers on the left: depth"], { size: 13 });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
