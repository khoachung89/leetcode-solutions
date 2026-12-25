const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2023, Number of Pairs of Strings With Concatenation Equal to Target. Once the first string is fixed as a beginning of the target, its partner must equal the rest exactly. A table of counts answers how many there are, minus one if that partner would be the string itself. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of digit strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["12", "1", "12", "212", "5", "121", "2"], "1212"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["777", "7", "77", "77"], "7777"] },
    ex1: { name: ["Ba chuỗi giống nhau", "Three equal strings"], input: [["1", "1", "1"], "11"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const t = arr(r(2, 5), () => r(1, 2)).join(""), c = r(1, t.length - 1); const N = arr(r(1, 5), () => { const q = r(1, t.length - 1); return r(0, 4) === 0 ? String(r(1, 99)) : r(0, 1) ? t.slice(0, q) : t.slice(q); }); return [[t.slice(0, c), ...N], t];
  },
  code: [
    ["đếm[s] = số lần chuỗi s có trong nums", "count[s] = how often string s is in nums"],
    ["với mỗi chuỗi s trong nums:", "for each string s in nums:"],
    ["    nếu target bắt đầu bằng s:     cần = phần còn lại của target", "    if target starts with s:     need = the rest of target"],
    ["        cặp += đếm[cần],     trừ 1 nếu cần = s          (không tự ghép với mình)", "        pairs += count[need],     minus 1 if need = s          (never pair with itself)"],
    ["trả về cặp", "return pairs"],
  ],

  record([N, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = N.length, C = new Map(); N.forEach((s) => C.set(s, (C.get(s) || 0) + 1)); let answer = 0, nv = 0; const L = N.map((s, i) => { if (!T.startsWith(s)) return { i, s, no: true, c: answer }; const q = T.slice(s.length), k = C.get(q) || 0, a = k - (q === s ? 1 : 0); answer += a; nv += k; return { i, s, q, k, a, self: q === s, P: N.map((x, j) => j).filter((j) => j !== i && N[j] === q), c: answer }; }); const sm = n <= 9 && T.length <= 9 && N.every((s) => s.length <= 9), good = L.find((l) => l.a > 0);
    push(0, ["Ghép hai chuỗi thành chuỗi đích", "Join two strings into the target"], ["Đếm số cặp <b>có thứ tự</b> (i, j), i khác j, mà nums[i] viết liền nums[j] ra đúng chuỗi đích.", "Count the <b>ordered</b> pairs (i, j), i different from j, where nums[i] followed by nums[j] gives the target."], {});
    push(0, [`Có ${num(answer)} cặp`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], good && sm ? [`Ví dụ “${good.s}” + “${good.q}”.`, `For example “${good.s}” + “${good.q}”.`] : ["Chuỗi giống nhau ở chỗ khác nhau tính là khác nhau.", "Equal strings at different places count separately."], good && sm ? { i: good.i, P: good.P, cut: good.s.length } : {});
    push(1, nv !== answer ? ["Chỉ đếm chuỗi bằng phần còn lại?", "Just count strings equal to the rest?"] : ["Nối thử mọi cặp?", "Join every pair?"], nv !== answer ? [`Ra <b>${num(nv)}</b>, thừa ${num(nv - answer)}: có chuỗi bị <b>ghép với chính nó</b>.`, `That gives <b>${numE(nv)}</b>, ${numE(nv - answer)} too many: some string was <b>paired with itself</b>.`] : ["n² lần nối chuỗi. Mà biết chuỗi đầu rồi thì chuỗi sau <b>đã bị xác định</b>.", "That is n² joins. But once the first string is known, the second <b>is determined</b>."], {});
    push(2, ["Đếm trước mỗi chuỗi có mấy cái", "Count the strings first"], ["Chuỗi đứng trước là phần đầu của đích thì chuỗi đứng sau phải <b>đúng bằng phần còn lại</b>.", "If the first is a beginning of the target, the second must be <b>exactly the rest</b>."], { c: 0, lines: [0] });
    if (sm) L.forEach((l) => push(2, l.no ? [`“${l.s}”: không phải phần đầu`, `“${l.s}”: not a beginning`] : [`“${l.s}” cần “${l.q}”: + ${l.a}`, `“${l.s}” needs “${l.q}”: + ${l.a}`], l.no ? ["Bỏ qua.", "Skip it."] : l.q === "" ? ["Đã bằng cả chuỗi đích, không còn gì để ghép.", "It is the whole target already, nothing is left to join."] : l.self ? [`Có ${l.k} chuỗi “${l.q}”, <b>trừ chính nó</b> còn ${l.a}.`, `There ${l.k === 1 ? "is" : "are"} ${l.k} “${l.q}”, <b>minus itself</b> leaves ${l.a}.`] : [`Có ${l.k} chuỗi “${l.q}”.`, `There ${l.k === 1 ? "is" : "are"} ${l.k} “${l.q}”.`], { i: l.i, P: l.P || [], cut: l.no ? null : l.s.length, no: l.no, c: l.c, up: l.a > 0, lines: l.no ? [1, 2] : [1, 2, 3] })); else push(2, ["Mỗi chuỗi một lần tra", "One lookup per string"], ["Tra phần còn lại trong bảng đếm.", "Look up the rest in the table."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> cặp.`, `<b>${numE(answer)}</b> pair${es(answer)}.`], ["n chuỗi, đích dài L: <b>O(n × L)</b>.", "n strings, target of length L: <b>O(n × L)</b>."], ["Giống Two Sum: biết một nửa thì <b>tra nửa kia trong bảng</b>. Nhớ trừ chính mình.", "Like Two Sum: know one half, <b>look up the other</b>. Remember to leave out itself."], { lines: [4] });
    return { answer, steps, N: sm ? N : [], T0: sm ? T : "", sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { N, T0, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { note("tn", ["chuỗi đích", "the target"], { size: 13 }); const n = T0.length, s = Math.min(38, (W - 20) / n), gap = 14, cut = st.cut, off = (i) => (cut != null && cut < n ? (i < cut ? -gap / 2 : gap / 2) : 0); [...T0].forEach((c, i) => g.box("t" + i, W / 2 + (i - (n - 1) / 2) * s + off(i), y + 20, s - 4, 36, { t: c, size: 18, bold: true, r: 6, c: cut == null ? "line" : i < cut ? "g0" : "g1", fill: cut == null ? "pane" : "tint" })); y += 52; note("nn", ["các chuỗi (nums)", "the strings (nums)"], { size: 13 }); chips("a", N.map((v) => v), (_, i) => st.i === i ? (st.no ? "red!" : "g0!") : st.P && st.P.includes(i) ? "g1!" : "line", { size: 15, h: 32, min: 36 }); y += 4; if (st.i != null && !st.no) note("lg", ["xanh: đứng trước, cam: đứng sau", "blue: first, orange: second"], { size: 12.5 }); else y += 20; if (st.c != null) chips("c", [[`số cặp: ${st.c}`, `pairs: ${st.c}`]], () => "g2" + (st.up ? "!" : ""), { size: 14, h: 27 }); }
    if (st.done) ans([`${out} cặp`, `${outE} pair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
