const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2269, Find the K-Beauty of a Number. Slide a window of k digits along the number, read each block as an integer, skip blocks worth 0, and count those that divide the number. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of 3 to 6 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [430043, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [240, 2] },
    ex1: { name: ["Nhiều chữ số 0", "Many zeros"], input: [1000, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(1, 3), s = String(r(1, 9)) + arr(r(k, 5), () => (r(0, 2) ? r(0, 4) : 0)).join(""); return [+s, k];
  },
  code: [
    "s = str(num);  count = 0",
    "for i in range(len(s) - k + 1):",
    "    part = int(s[i:i + k])",
    "    if part != 0 and num % part == 0:",
    "        count += 1",
    "return count",
  ],

  record([N, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = String(N), n = s.length, B = []; for (let i = 0; i + k <= n; i++) { const t = s.slice(i, i + k), v = +t; B.push({ t, v, ok: v !== 0 && N % v === 0 }); }
    const good = B.filter((b) => b.ok), answer = good.length, zeros = B.filter((b) => b.v === 0).length;
    { let c = 0, p = 10 ** k; for (let x = N, i = 0; i + k <= n; i++, x = Math.floor(x / 10)) { const v = x % p; if (v && Number.isInteger(N / v)) c++; } if (c !== answer) throw new Error("differs from the arithmetic count"); }
    const list = good.slice(0, 6).map((b) => b.t).join(", ") + (answer > 6 ? ", …" : ""), dup = new Set(good.map((b) => b.v)).size < answer, lead = B.find((b) => b.t[0] === "0" && b.v > 0 && k > 1);
    push(0, [`Bao nhiêu khối ${k} chữ số là ước của ${num(N)}?`, `How many ${k}-digit blocks divide ${numE(N)}?`], [`Mỗi khối gồm <b>${k} chữ số${k > 1 ? " liền nhau" : ""}</b>, đọc thành một số. Đếm những khối mà ${num(N)} chia hết cho nó.`, `A block is <b>${k === 1 ? "a single digit" : k + " digits in a row"}</b>, read as a number. Count the blocks that divide ${numE(N)} evenly.`], { i: -1, f: -1 });
    push(0, [`Có ${answer} khối như vậy`, `There ${answer === 1 ? "is" : "are"} ${answer} such block${es(answer)}`], [`Đó là <b>${list}</b>.${dup ? " Khối trùng giá trị vẫn đếm từng lần." : ""}`, `${answer === 1 ? "It is" : "They are"} <b>${list}</b>.${dup ? " Blocks with the same value still count one by one." : ""}`], { i: -1, f: B.length });
    push(1, zeros ? ["Chia thử hết mọi khối?", "Just divide by every block?"] : ["Chỗ dễ vấp: khối toàn số 0", "Easy to trip on: a block of zeros"], zeros ? [`Ở đây có khối <b>${"0".repeat(k)}</b>${k > 1 ? ", tức là 0" : ""}. Lấy ${num(N)} chia cho 0 là chương trình <b>báo lỗi</b> ngay.`, `Here a block reads <b>${"0".repeat(k)}</b>${k > 1 ? ", which is 0" : ""}. Dividing ${numE(N)} by 0 <b>crashes</b> the program.`] : ["Số này không có, nhưng 1.000 thì có. Khối bằng 0 mà đem chia là chương trình <b>báo lỗi</b>.", "This number has none, but 1,000 does. Dividing by a block worth 0 <b>crashes</b> the program."], { i: -1, f: 0, zero: 1 });
    push(1, ["Trượt một khung rộng cố định", "Slide a frame of fixed width"], [`Khung luôn rộng ${k}, mỗi lần nhích một ô. Khối bằng 0 thì <b>bỏ qua</b>${lead ? `, còn ${lead.t} vẫn hợp lệ và có giá trị ${lead.v}` : ""}.`, `The frame stays ${k} wide and moves one cell at a time. A block worth 0 is <b>skipped</b>${lead ? `, while ${lead.t} is fine and is worth ${lead.v}` : ""}.`], { i: 0, f: 0, lines: [0] });
    let c = 0; B.forEach((b, i) => { if (b.ok) c++; const q = Math.floor(N / (b.v || 1)), m = N % (b.v || 1), same = b.t === String(b.v);
    push(2, b.v === 0 ? [`${b.t} bằng 0: bỏ qua`, `${b.t} is worth 0: skip it`] : b.ok ? [`${b.t}: chia hết, đếm được ${c}`, `${b.t}: divides evenly, count ${c}`] : [`${b.t}: không chia hết`, `${b.t}: does not divide evenly`], b.v === 0 ? ["Không được chia cho 0.", "Dividing by 0 is not allowed."] : [`${same ? "" : `Đọc là ${b.v}. `}${num(N)} : ${num(b.v)} = ${num(q)}, dư <b>${num(m)}</b>.`, `${same ? "" : `It reads as ${b.v}. `}${numE(N)} ÷ ${numE(b.v)} = ${numE(q)}, remainder <b>${numE(m)}</b>.`], { i, f: i + 1, c, lines: b.ok ? [1, 2, 3, 4] : [1, 2, 3] }); });
    end([`<b>${answer}</b> khối: ${list}.`, `<b>${answer}</b> block${es(answer)}: ${list}.`], ["Số có n chữ số thì có n − k + 1 khối, mỗi khối đọc k chữ số: <b>O(n · k)</b>. Ở đây n không quá 10.", "A number with n digits has n − k + 1 blocks of k digits each: <b>O(n · k)</b>. Here n is at most 10."], ["Thấy “mọi đoạn k phần tử liền nhau” là nghĩ tới <b>cửa sổ trượt</b> rộng cố định. Trước khi chia, hãy hỏi: số chia có thể bằng 0 không?", "“Every k elements in a row” means a <b>sliding window</b> of fixed width. Before dividing, ask: can the divisor be 0?"], { i: -1, f: B.length, c: answer, lines: [5] });
    return { answer, steps, s, k, B };
  },

  draw(st, g, { s, k, B, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const R = cells("d", [...s], (v, i) => (st.i >= 0 && i >= st.i && i < st.i + k ? "g1#" : "g0"), { idx: false, max: 46, h: 40 });
    if (st.i >= 0) g.box("fr", (R.X(st.i) + R.X(st.i + k - 1)) / 2, R.y, k * R.c + 3, 50, { t: "", r: 9, c: "g1", fill: "none", on: true, layer: 0 });
    y += 14;
    if (st.f >= 0) { note("h", ["các khối, từ trái sang phải", "the blocks, from left to right"], { size: 13.5 }); chips("b", B.map((b) => b.t), (v, i) => (st.zero ? (B[i].v ? "line" : "red#") : i >= st.f ? "line" : B[i].ok ? "g2#" : "red"), { size: 16, min: 38 }); note("lg", st.zero ? ["đỏ: khối bằng 0", "red: worth 0"] : ["xanh: chia hết · đỏ: bị loại", "green: divides evenly · red: does not count"], { size: 13 }); }
    if (st.c !== undefined && !st.done) note("c", [`đếm được: ${st.c}`, `count: ${st.c}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
