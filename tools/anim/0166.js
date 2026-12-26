const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 166, Fraction to Recurring Decimal. Do long division and remember where each remainder appeared. When a remainder comes back, the digits from its first place repeat for ever, so brackets go there. Viewers play, pause, step or scrub, switch language, change speed and try random fractions with small denominators.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 44] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, 333] },
    ex1: { name: ["Chia hết, có dấu âm", "It ends, with a minus sign"], input: [-50, 8] },
    ex2: { name: ["Chu kỳ dài", "A long cycle"], input: [1, 7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const D = [3, 6, 7, 8, 9, 11, 12, 15, 18, 22, 24, 30, 33, 36, 40, 44, 45]; return [r(-40, 90), D[r(0, D.length - 1)]];
  },
  code: [
    "out, r = sign + str(n // d) + \".\", n % d",
    "seen = {}    # remainder -> its place in out",
    "while r:",
    "    if r in seen: put \"(\" at seen[r], add \")\", stop",
    "    seen[r] = len(out)",
    "    out += str(r * 10 // d)",
    "    r = r * 10 % d",
    "return out",
  ],

  record([N, D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = Math.abs(N), d = Math.abs(D), minus = N !== 0 && (N < 0) !== (D < 0) ? "-" : "", whole = minus + Math.floor(n / d), rs = [], ds = [], seen = new Map();
    let r = n % d, from = -1; while (r) { if (seen.has(r)) { from = seen.get(r); break; } seen.set(r, rs.length); rs.push(r); ds.push(Math.floor(r * 10 / d)); r = r * 10 % d; }
    const last = r, answer = whole + (ds.length ? "." + (from < 0 ? ds.join("") : ds.slice(0, from).join("") + "(" + ds.slice(from).join("") + ")") : "");
    // Independent check: turn the text back into an exact fraction.
    { const [, w, a = "", b = ""] = answer.match(/^-?(\d+)\.?(\d*)(?:\((\d+)\))?$/), ten = 10n ** BigInt(a.length); const top = b ? BigInt(w + a + b) - BigInt(w + a) : BigInt(w + a), low = b ? ten * (10n ** BigInt(b.length) - 1n) : ten; if (top * BigInt(d) !== low * BigInt(n)) throw new Error("the text is not equal to the fraction"); }
    const toy = ds.length <= 9 && d < 1000 && n < 100000, z = answer.replace("-", "−"), frac = `${num(N)}/${num(D)}`, neg = (s) => s.replace("-", "−");
    // The trap: taking the first repeated digit for the start of the cycle.
    let p = -1, q = -1; for (let j = 0; j < ds.length && q < 0; j++) { const i = ds.indexOf(ds[j]); if (i < j) { p = i; q = j; } }
    const wrong = q > 0 ? neg(whole) + "." + ds.slice(0, p).join("") + "(" + ds.slice(p, q).join("") + ")" : "", none = { k: 0, out: "" }, cyc = ds.slice(Math.max(from, 0)), long = neg(whole) + (ds.length ? "." + ds.join("") + (from >= 0 ? Array.from({ length: Math.max(cyc.length, 6) }, (_, i) => cyc[i % cyc.length]).join("") + "…" : "") : "");
    push(0, [`Viết ${frac} thành số thập phân`, `Write ${frac} as a decimal`], ["Phần <b>lặp mãi</b> thì đặt trong ngoặc: 1/3 là 0.(3).", "A part that <b>repeats for ever</b> goes in brackets: 1/3 is 0.(3)."], { ...none, out: toy ? `${N}/${D}`.replaceAll("-", "−") : "" });
    push(0, [`Kết quả: ${toy ? z : "xem bên dưới"}`, `The result: ${toy ? z : "see below"}`], from >= 0 ? (toy ? [`Khối <b>${ds.slice(from).join("")}</b> lặp lại mãi mãi.`, `The block <b>${ds.slice(from).join("")}</b> repeats for ever.`] : ["Có một khối lặp lại.", "There is a repeating block."]) : ["Phép chia này <b>dừng lại</b>, không có gì lặp.", "This division <b>ends</b>, nothing repeats."], { ...none, out: toy ? z : "", ok: true });
    push(1, ["Gặp lại một chữ số là bắt đầu lặp?", "Does a repeated digit start the cycle?"], wrong && toy ? [`Chữ số ${ds[p]} xuất hiện lần hai nên viết ${wrong}. <b>Sai</b>: cùng một chữ số mà phần còn lại phải chia có thể khác nhau.`, `The digit ${ds[p]} appears again, so write ${wrong}. <b>Wrong</b>: the same digit can come with a different amount left to divide.`] : ["Ở đây chưa lộ ra. Nhưng 5/44 = 0.11363636… có hai chữ số 1 liền nhau mà <b>1 không hề lặp</b>.", "It does not show here. But 5/44 = 0.11363636… has two 1s in a row, and <b>1 is not the cycle</b>."], { ...none, out: wrong && toy ? wrong : "", bad: true });
    push(1, ["Nhìn số dư, đừng nhìn chữ số", "Watch the remainder, not the digit"], ["Chia như trên giấy: số dư nhân 10 rồi chia tiếp. <b>Số dư quyết định mọi thứ phía sau</b>, nên số dư cũ quay lại là lặp y hệt.", "Divide as on paper: remainder times 10, divide again. <b>The remainder decides all that follows</b>, so an old remainder means an exact repeat."], { ...none, out: toy ? long : "" });
    const sofar = (k) => neg(whole) + (ds.length ? "." + ds.slice(0, k).join("") : "");
    push(2, [`Phần nguyên là ${neg(whole)}`, `The whole part is ${neg(whole)}`], ds.length ? [`${num(n)} = ${num(Math.floor(n / d))} × ${num(d)} + ${num(n % d)}, còn dư <b>${num(n % d)}</b>.${minus ? " Hai số trái dấu nên có dấu trừ." : ""}`, `${numE(n)} = ${numE(Math.floor(n / d))} × ${numE(d)} + ${numE(n % d)}, so <b>${numE(n % d)}</b> remains.${minus ? " The signs differ, so there is a minus." : ""}`] : ["Chia vừa hết nên không có phần thập phân.", "It divides exactly, so there is no decimal part."], { k: 0, head: true, out: sofar(0), lines: [0, 1] });
    if (toy) ds.forEach((x, i) => { const nx = i + 1 < rs.length ? rs[i + 1] : last; push(2, [`Dư ${num(rs[i])}: viết ${x}`, `Remainder ${numE(rs[i])}: write ${x}`], [`${num(rs[i] * 10)} = ${x} × ${num(d)} + ${num(nx)}. Số dư mới là <b>${num(nx)}</b>.`, `${numE(rs[i] * 10)} = ${x} × ${numE(d)} + ${numE(nx)}. The new remainder is <b>${numE(nx)}</b>.`], { k: i + 1, head: true, now: i, out: sofar(i + 1), lines: [2, 4, 5, 6] }); });
    else if (ds.length) push(2, ["Chia từng chữ số", "Divide digit by digit"], [`${num(ds.length)} chữ số.`, `${numE(ds.length)} digit${es(ds.length)}.`], { ...none, lines: [2, 4, 5, 6] });
    if (toy && ds.length) push(2, from >= 0 ? [`Số dư ${num(last)} đã gặp rồi`, `Remainder ${numE(last)} was seen before`] : ["Số dư 0: dừng", "Remainder 0: stop"], from >= 0 ? [`Từ chỗ nó xuất hiện lần đầu, các chữ số sẽ <b>lặp lại y hệt</b>. Mở ngoặc ở đó.`, `From where it first appeared, the digits <b>repeat exactly</b>. Open the bracket there.`] : ["Không còn gì để chia, nên không cần ngoặc.", "Nothing is left to divide, so no brackets are needed."], { k: ds.length, head: true, loop: from >= 0, out: z, ok: true, lines: from >= 0 ? [2, 3] : [2, 7] });
    end(toy ? [`${frac} = <b>${z}</b>.`, `${frac} = <b>${z}</b>.`] : ["Xem chuỗi bên dưới.", "See the text below."], ["Số dư nhỏ hơn mẫu số d, nên tối đa d − 1 bước: <b>O(d)</b> thời gian và bộ nhớ.", "A remainder is below the denominator d, so at most d − 1 steps: <b>O(d)</b> time and memory."], ["Trạng thái sau <b>chỉ phụ thuộc trạng thái trước</b>? Gặp lại trạng thái cũ là vào vòng lặp. Bài 202 cũng dò vòng lặp như vậy.", "Does each state <b>depend only on the one before</b>? An old state means a cycle. Problem 202 looks for a cycle the same way."], { k: toy ? ds.length : 0, head: toy && ds.length > 0, loop: from >= 0, out: toy ? z : "", ok: true });
    return { answer, steps, rs, ds, from, last, toy };
  },

  draw(st, g, { rs, ds, from, last, toy }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    if (!toy) note("b", ["(số quá dài, không vẽ)", "(too long to draw)"]); else {
      y += 34;
      if (st.head && ds.length) {
        const m = ds.length, rem = [...rs, last], C = Math.min(48, (W - 86) / (m + 1)), T = table("t", [rem.map((v, i) => (i <= st.k ? String(v) : "")), ds.map((v, i) => (i < st.k ? String(v) : ""))], (v, i, j) => { if (v === "") return "line-"; if (st.loop && j >= from && (i || j < m)) return "g2"; if (!i && j === m) return st.loop ? "g1#" : "g3"; if (i) return j === st.now ? "g1#" : "g0"; return j === st.now ? "g1" : "g3"; }, { side: [["số dư", "remainder"], ["chữ số", "digit"]].map((q) => g.t(q)), sw: 74, max: C, h: 38, size: 16 });
        if (st.loop) g.line("lp", T.X(m), T.Y(0) - 20, T.X(from), T.Y(0) - 20, { c: "g1", w: 2.6, bend: -22, arrow: true, layer: 2 });
      } else y += ds.length ? 20 : 0;
      y += 6;
      if (st.out) { const t = st.out, size = Math.min(24, (W - 40) / t.length * 1.7); g.box("out", W / 2, y + 20, Math.min(W - 10, t.length * size * .58 + 34), 42, { t, size, bold: true, r: 8, ...look(st.bad ? "red" : st.ok ? "g2#" : "g0") }); }
      y += st.head || !ds.length ? 48 : 112;
    }
    g.text("floor", 0, y, "");
  },
};
