const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3950, Exactly One Consecutive Set Bits Pair. Put every bit beside its left neighbour by shifting, AND the two rows, and check that exactly one bit is left. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 0 to 127.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [28] },
    ex1: { name: ["Đúng một cặp", "Exactly one pair"], input: [13] },
    ex2: { name: ["Hai bit 1 rời nhau", "Two separate ones"], input: [5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 127)];
  },
  code: [
    "pairs = n & (n >> 1)",
    "if pairs == 0: return False",
    "return pairs & (pairs - 1) == 0",
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const B = Math.max(4, N.toString(2).length), P = N & (N >> 1), at = (v, i) => (v >> i) & 1, two = N.toString(2), pr = [];
    for (let i = 0; i + 1 < B; i++) if (at(N, i) && at(N, i + 1)) pr.push(i);
    const answer = P !== 0 && (P & (P - 1)) === 0, c = pr.length, blocks = two.split("0").filter(Boolean).length, Q = P ? P - 1 : 0;
    if (answer !== (c === 1)) throw new Error("bit trick differs from counting");
    push(0, ["Có đúng một cặp bit 1 đứng kề nhau?", "Exactly one pair of neighbouring 1 bits?"], [`${num(N)} viết ở hệ nhị phân là <b>${two}</b>. Hai cặp được phép chung một bit.`, `${numE(N)} in binary is <b>${two}</b>. Two pairs may share a bit.`]);
    push(0, [`Có ${c} cặp: ${answer ? "đúng" : "sai"}`, `${c} pair${es(c)}: ${answer ? "true" : "false"}`], [c ? "Mỗi vạch dưới hàng bit là một cặp." : "Không có hai bit 1 nào đứng cạnh nhau.", c ? "Each bar under the bits is one pair." : "No two 1 bits stand side by side."], { br: 1 });
    push(1, ["Đếm cụm bit 1 thì sao?", "What about counting groups of 1s?"], [`Ở đây có ${blocks} cụm${blocks === c ? " và" : ", nhưng"} có ${c} cặp. Cụm <b>111</b> chứa tới 2 cặp, còn cụm <b>1</b> không có cặp nào.`, `Here there ${blocks === 1 ? "is 1 group" : "are " + blocks + " groups"}${blocks === c ? " and" : ", but"} ${c} pair${es(c)}. A group <b>111</b> holds 2 pairs, and a lone <b>1</b> holds none.`], { br: 1, bad: 1 });
    push(1, ["Ý chính: xếp mỗi bit cạnh hàng xóm trái", "Key idea: put each bit over its left neighbour"], ["Dịch cả số sang phải một bậc, rồi AND hai hàng. Cột nào ra 1 là <b>một cặp</b>.", "Shift the number right by one, then AND the two rows. A column that gives 1 is <b>one pair</b>."], { sh: 1 });
    push(2, ["Dịch phải một bậc: n >> 1", "Shift right by one: n >> 1"], ["Bây giờ dưới bit i là bit i + 1 của n.", "Now bit i has bit i + 1 of n right below it."], { sh: 1, k: -1, lines: [0] });
    for (let i = 0; i + 1 < B; i++) { const a = at(N, i), b = at(N, i + 1); push(2, [`Cột ${i}: ${a} & ${b} = ${a & b}`, `Column ${i}: ${a} & ${b} = ${a & b}`], a & b ? [`Bit ${i} và bit ${i + 1} đều là 1: <b>một cặp</b>.`, `Bits ${i} and ${i + 1} are both 1: <b>one pair</b>.`] : [`Bit ${i} và bit ${i + 1} không cùng là 1.`, `Bits ${i} and ${i + 1} are not both 1.`], { sh: 1, k: i, now: i, lines: [0] }); }
    if (!P) push(2, ["pairs = 0: không có cặp nào", "pairs = 0: no pair at all"], ["Trả về sai ngay.", "Return false at once."], { sh: 1, k: B, lines: [1] });
    else {
      push(2, ["pairs có đúng một bit 1 không?", "Does pairs have exactly one 1 bit?"], ["Trừ đi 1: bit 1 thấp nhất thành 0, các bit bên phải nó thành 1.", "Subtract 1: the lowest 1 becomes 0 and the bits to its right become 1."], { sh: 1, k: B, m: 1, lines: [2] });
      push(2, answer ? ["AND ra 0: chỉ có một bit 1", "The AND is 0: only one 1 bit"] : ["AND vẫn còn bit 1: nhiều hơn một cặp", "The AND still has a 1: more than one pair"], answer ? ["Bỏ một bit là hết, nên có <b>đúng một cặp</b>.", "Removing one bit leaves nothing, so there is <b>exactly one pair</b>."] : ["Bỏ một bit rồi mà vẫn còn, nên có <b>từ hai cặp trở lên</b>.", "One bit was removed and some remain, so there are <b>two pairs or more</b>."], { sh: 1, k: B, m: 2, lines: [2] });
    }
    end([`Có ${c} cặp, nên kết quả là <b>${answer ? "đúng" : "sai"}</b>.`, `There ${c === 1 ? "is 1 pair" : "are " + c + " pairs"}, so the result is <b>${answer}</b>.`], ["Vài phép tính trên bit, không cần vòng lặp: <b>O(1)</b>.", "A few bit operations and no loop: <b>O(1)</b>."], ["<b>n &amp; (n >> 1)</b> tìm các bit 1 kề nhau. <b>x &amp; (x − 1)</b> xóa bit 1 thấp nhất, dùng để kiểm tra lũy thừa của 2.", "<b>n &amp; (n >> 1)</b> finds neighbouring 1s. <b>x &amp; (x − 1)</b> clears the lowest 1, which tests for a power of 2."], { sh: 1, k: B, m: P ? 2 : 0, br: 0, lines: [2] });
    return { answer, steps, N, B, P, Q, pr };
  },

  draw(st, g, { N, B, P, Q, pr, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const bits = (v) => Array.from({ length: B }, (_, j) => (v >> (B - 1 - j)) & 1), rows = [bits(N)], side = ["n"];
    y += 4;
    if (st.sh) { rows.push(bits(N >> 1)); side.push("n >> 1"); }
    if (st.k !== undefined) { rows.push(bits(P).map((v, j) => (B - 1 - j <= st.k ? v : ""))); side.push("pairs"); }
    if (st.m) { rows.push(bits(Q)); side.push("pairs − 1"); }
    if (st.m > 1) { rows.push(bits(P & Q)); side.push("AND"); }
    const T = table("t", rows, (v, i, j) => { const b = B - 1 - j, one = v === 1; if (i < 2) return (one ? "g0" : "line") + (st.now === b ? "!" : ""); if (i === 2) return v === "" ? "line~" : one ? "g2#" : "line"; if (i === 3) return one ? "g3" : "line"; return one ? "red#" : "line"; }, { top: bits(0).map((_, j) => B - 1 - j), side, sw: 68, max: 44 });
    if (st.br) { pr.forEach((i, q) => { const j = B - 1 - i, yy = y + 6 + (q % 2) * 10; g.line("p" + i, T.X(j - 1) - T.c * .35, yy, T.X(j) + T.c * .35, yy, { c: st.bad ? "red" : "g2", w: 4 }); }); y += 28; }
    note("cap", st.br ? [pr.length ? "mỗi vạch là một cặp 1 kề nhau" : "không có cặp nào", pr.length ? "each bar is a pair of neighbouring 1s" : "no pair"] : ["số trên cột là vị trí bit", "the number above a column is its bit position"], { size: 13 });
    if (st.done) ans(answer ? ["Đúng (true)", "True"] : ["Sai (false)", "False"]);
    g.text("floor", 0, y, "");
  },
};
