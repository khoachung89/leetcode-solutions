const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1832, Check if the Sentence Is Pangram. Only whether each letter occurs matters, not how often, so one pass switches on one of 26 lights per letter and the sentence is a pangram when all are lit. Viewers play, pause, step or scrub, switch language, change speed and try random sentences of 24 to 36 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["thequickbrownfoxjumpsoverthelazycat"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["thequickbrownfoxjumpsoverthelazydog"] },
    ex1: { name: ["Quá ngắn", "Far too short"], input: ["leetcode"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const A = [..."abcdefghijklmnopqrstuvwxyz"], drop = r(0, 2); for (let i = 25; i > 0; i--) { const j = r(0, i); [A[i], A[j]] = [A[j], A[i]]; } const B = A.slice(drop), k = r(0, 8); for (let i = 0; i < k; i++) B.splice(r(0, B.length), 0, B[r(0, B.length - 1)]); return [B.join("")];
  },
  code: [
    "seen = 0",
    "for ch in sentence:",
    "    seen |= 1 << (ord(ch) - 97)",
    "return seen == (1 << 26) - 1",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, ABC = "abcdefghijklmnopqrstuvwxyz", S = []; let seen = 0, cnt = 0;
    for (let a = 0; a < n; a += 5) { const w = s.slice(a, a + 5), fresh = []; for (const ch of w) { const b = 1 << ABC.indexOf(ch); if (!(seen & b)) { fresh.push(ch); cnt++; } seen |= b; } S.push({ a, b: a + w.length, w, fresh, cnt, seen }); }
    const answer = seen === (1 << 26) - 1, miss = [...ABC].filter((c) => !s.includes(c)); if (answer !== (miss.length === 0)) throw new Error("recorded run differs from looking for each letter");
    const ms = miss.slice(0, 6).join(", ") + (miss.length > 6 ? ", …" : ""), last = { upto: n, seen, miss: 1 };
    push(0, ["Có đủ 26 chữ cái không?", "Are all 26 letters there?"], ["Câu nào chứa <b>mỗi chữ cái</b> từ a tới z ít nhất một lần thì gọi là pangram.", "A sentence that uses <b>every letter</b> from a to z at least once is called a pangram."], { upto: 0, seen: 0 });
    push(0, answer ? ["Đủ cả 26 chữ cái", "All 26 letters are there"] : [`Còn thiếu ${miss.length} chữ cái`, `${miss.length} letter${es(miss.length)} missing`], answer ? ["Đáp án là <b>true</b>.", "The answer is <b>true</b>."] : [`Không thấy <b>${ms}</b> ở đâu cả, nên đáp án là <b>false</b>.`, `<b>${ms}</b> ${miss.length === 1 ? "is" : "are"} nowhere to be found, so the answer is <b>false</b>.`], { ...last, show: 1 });
    push(1, ["Câu đủ dài là được?", "Is a long sentence enough?"], n >= 26 ? [`Câu này có ${num(n)} ký tự, đủ chỗ cho 26 chữ cái. ` + (answer ? "Nhưng độ dài không chứng minh được gì: 26 chữ a cũng dài 26." : `Vậy mà vẫn <b>thiếu ${ms}</b>, vì nhiều chữ lặp lại. Đếm độ dài là <b>sai</b>.`), `This one has ${numE(n)} characters, room enough for all 26. ` + (answer ? "But length proves nothing: 26 copies of a also have length 26." : `Yet <b>${ms} ${miss.length === 1 ? "is" : "are"} missing</b>, because other letters repeat. Going by length is <b>wrong</b>.`)] : [`Câu này chỉ có ${n} ký tự nên chắc chắn thiếu. Nhưng <b>dài hơn 26 cũng chưa chắc đủ</b>: chữ có thể lặp lại.`, `This one has only ${n} character${es(n)}, so letters must be missing. But <b>even more than 26 may not be enough</b>: letters can repeat.`], { upto: 0, seen: 0, rep: 1 });
    push(1, ["26 bóng đèn, mỗi chữ một bóng", "26 lights, one per letter"], [`Tìm từng chữ từ a tới z là quét câu tới 26 lần. Thay vào đó đọc câu <b>một lần</b>, gặp chữ nào thì <b>bật đèn</b> chữ đó. Đèn đã sáng thì bật nữa cũng vậy.`, `Searching for a, then b, up to z scans the sentence up to 26 times. Instead read it <b>once</b> and <b>switch on</b> the light of each letter. Switching on a lit one changes nothing.`], { upto: 0, seen: 0 });
    push(2, ["Tất cả đèn còn tắt", "All lights are off"], ["26 đèn là 26 bit của một số nguyên, lúc đầu bằng 0. Mỗi bước dưới đây đọc tối đa 5 ký tự.", "The 26 lights are 26 bits of one integer, which starts at 0. Each step below reads up to 5 characters."], { upto: 0, seen: 0, cnt: 0, lines: [0] });
    S.forEach((q) => push(2, q.fresh.length ? [`Đọc “${q.w}”: thêm ${q.fresh.length} đèn sáng`, `Read “${q.w}”: ${q.fresh.length} new light${es(q.fresh.length)}`] : [`Đọc “${q.w}”: không có gì mới`, `Read “${q.w}”: nothing new`], q.fresh.length ? [`Chữ mới: <b>${q.fresh.join(", ")}</b>. Đang sáng ${q.cnt} trên 26 đèn.`, `New: <b>${q.fresh.join(", ")}</b>. Now ${q.cnt} of 26 lights ${q.cnt === 1 ? "is" : "are"} on.`] : [`Các chữ này đều gặp rồi. Vẫn ${q.cnt} trên 26 đèn sáng.`, `All of these were seen before. Still ${q.cnt} of 26 lights on.`], { from: q.a, upto: q.b, seen: q.seen, fresh: q.fresh, cnt: q.cnt, lines: [1, 2] }));
    end(answer ? ["Cả 26 đèn đều sáng: <b>true</b>.", "All 26 lights are on: <b>true</b>."] : [`Còn đèn tắt (${ms}): <b>false</b>.`, `Still dark (${ms}): <b>false</b>.`], [`Đọc câu một lần: <b>O(n)</b>, ở đây ${num(n)} ký tự. Bộ nhớ là <b>một số nguyên</b>.`, `One reading of the sentence: <b>O(n)</b>, here ${numE(n)} characters. Memory is <b>one integer</b>.`], ["Chỉ hỏi <b>có hay không</b> thì đừng đếm. Tập nhỏ và cố định như 26 chữ cái vừa khít trong các bit của một số.", "If the question is only <b>present or not</b>, do not count. A small fixed set such as 26 letters fits in the bits of one number."], { ...last, cnt, lines: [3] });
    return { answer, steps, s };
  },

  draw(st, g, { s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const rows = []; for (let i = 0; i < s.length; i += 12) rows.push([...s.slice(i, i + 12)]);
    const firstAt = (i) => s.indexOf(s[i]) === i;
    table("s", rows, (v, i, j) => { const at = i * 12 + j; return st.rep ? (firstAt(at) ? "g0" : "red") : at >= st.upto ? "line" : st.from !== undefined && at >= st.from ? "g1#" : "g0"; }, { max: 32, h: 30 });
    if (st.rep) note("rl", ["đỏ: chữ đã có ở phía trước", "red: a letter that came earlier"], { size: 13, c: "red" });
    y += 8; const ABC = "abcdefghijklmnopqrstuvwxyz";
    table("z", [[...ABC.slice(0, 13)], [...ABC.slice(13)]], (v) => { const on = st.seen >> ABC.indexOf(v) & 1; return on ? (st.fresh && st.fresh.includes(v) ? "g2#" : "g2") : st.miss ? "red!" : "line"; }, { max: 34, h: 32 });
    if (st.cnt !== undefined) note("c", [`đèn sáng: ${st.cnt} / 26`, `lights on: ${st.cnt} / 26`], { size: 15, bold: true, c: "g2" });
    if (st.done || st.show) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
