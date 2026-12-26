const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 394, Decode String. Opening a bracket interrupts the work, so put aside the text so far and the number in front. Closing it repeats the inside and joins it to what was put aside last. Viewers play, pause, step or scrub, switch language, change speed and try random encoded strings with up to two nested brackets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["x2[a3[bc]]d"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["3[a2[c]]"] },
    ex1: { name: ["Số có hai chữ số", "A two-digit number"], input: ["10[a]b"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = () => arr(r(1, 2), () => "abcde"[r(0, 4)]).join(""), f = (d) => { let o = r(0, 1) ? L() : ""; const m = r(1, 2); for (let i = 0; i < m; i++) o += `${r(2, 3)}[${d && r(0, 1) ? f(d - 1) : L()}]`; return o + (r(0, 1) ? L() : ""); }; let s; do s = f(1); while (s.length > 16); return [s];
  },
  code: [
    ["chồng = rỗng,     chữ = rỗng,     số = 0", "stack = empty,     text = empty,     number = 0"],
    ["với mỗi ký tự:", "for each character:"],
    ["    chữ số:     số = số × 10 + chữ số đó", "    a digit:     number = number × 10 + that digit"],
    ["    “[”:     cất (chữ, số) lên chồng,     bắt đầu lại với chữ rỗng", "    “[”:     push (text, number) on the stack,     start again with empty text"],
    ["    “]”:     lấy (trước, k) ra,     chữ = trước + chữ × k", "    “]”:     pop (before, k),     text = before + text × k"],
    ["    chữ cái:     thêm vào cuối “chữ”", "    a letter:     add it to the end of text"],
    ["trả về chữ", "return text"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = [], sk = []; let cur = "", i = 0; const qt = (t) => (t ? `“${t.length > 22 ? t.slice(0, 20) + "…" : t}”` : null), sn = () => sk.map((x) => [...x]); while (i < n) { const a = i; if (/\d/.test(s[i])) { while (/\d/.test(s[i])) i++; const k = +s.slice(a, i); i++; sk.push([cur, k]); S.push({ t: "open", a, b: i, k, pv: cur, cur: "", sk: sn() }); cur = ""; } else if (s[i] === "]") { const [p, k] = sk.pop(), ins = cur; cur = p + cur.repeat(k); i++; S.push({ t: "close", a, b: i, k, pv: p, ins, cur, sk: sn() }); } else { while (i < n && /[a-z]/.test(s[i])) i++; const ad = s.slice(a, i); cur += ad; S.push({ t: "add", a, b: i, ad, cur, sk: sn() }); } } const answer = cur, sm = n <= 18 && Math.max(...S.map((t) => t.cur.length)) <= 40, D = Math.max(1, ...S.map((t) => t.sk.length)), nst = S.some((t) => t.sk.length > 1);
    push(0, ["Bung chuỗi mã hóa", "Unfold an encoded string"], [`<b>k[đoạn]</b> nghĩa là đoạn đó lặp lại k lần, và các ngoặc có thể <b>lồng nhau</b>.${sm ? ` Cho “${s}”.` : ""}`, `<b>k[part]</b> means the part is repeated k times, and brackets may be <b>nested</b>.${sm ? ` Given “${s}”.` : ""}`], { k: 0 });
    push(0, ["Kết quả", "The result"], [answer.length <= 40 ? `<b>${answer}</b>` : `Dài ${num(answer.length)} chữ.`, answer.length <= 40 ? `<b>${answer}</b>` : `${numE(answer.length)} letters.`], { k: 0, fi: 1 });
    push(1, ["Gặp “]” nào thì ghép với “[” đầu tiên?", "Match a “]” with the first “[”?"], nst ? ["Ngoặc lồng nhau thì sai ngay: dấu “]” đầu tiên đóng cái ngoặc <b>mở gần nhất</b>, không phải cái mở đầu tiên.", "With nesting that is wrong at once: the first “]” closes the bracket that was <b>opened last</b>, not the first one."] : ["Ở đây không lồng nhau nên vẫn ổn. Nhưng với 2[a3[b]], dấu “]” đầu tiên đóng cái ngoặc <b>mở gần nhất</b>.", "Nothing is nested here, so it works. But in 2[a3[b]] the first “]” closes the bracket that was <b>opened last</b>."], { k: 0 });
    push(2, ["Mở ngoặc: tạm gác việc đang làm", "An opening bracket: put the work aside"], ["Cần cất đúng hai thứ: <b>chữ đã có</b> và <b>số lần lặp</b>. Cái cất sau cùng được lấy ra trước tiên, nên dùng <b>ngăn xếp</b>.", "Just two things must be kept: <b>the text so far</b> and <b>the number of repeats</b>. What was put aside last comes back first, so use <b>a stack</b>."], { k: 0, st1: 1, lines: [0] });
    if (sm) S.forEach((t, q) => push(2, t.t === "open" ? [`${s.slice(t.a, t.b)}: cất ${t.pv ? qt(t.pv) : "chữ rỗng"} và ×${t.k}`, `${s.slice(t.a, t.b)}: put aside ${t.pv ? qt(t.pv) : "empty text"} and ×${t.k}`] : t.t === "close" ? [`“]”: lặp ${qt(t.ins)} ${t.k} lần`, `“]”: repeat ${qt(t.ins)} ${t.k === 1 ? "once" : t.k + " times"}`] : [`Thêm ${qt(t.ad)}`, `Add ${qt(t.ad)}`], t.t === "open" ? ["Bên trong ngoặc bắt đầu lại từ chữ rỗng.", "Inside the bracket we start again with empty text."] : t.t === "close" ? [t.pv ? `Rồi nối vào sau ${qt(t.pv)} vừa lấy ra khỏi chồng.` : "Phía trước không có chữ nào để nối.", t.pv ? `Then join it to ${qt(t.pv)}, just popped off the stack.` : "There is no earlier text to join."] : [`Chữ đang có: <b>${t.cur}</b>.`, `The text so far: <b>${t.cur}</b>.`], { k: q + 1, st1: 1, lines: t.t === "open" ? [2, 3] : t.t === "close" ? [4] : [5] })); else push(2, ["Đi hết chuỗi", "Go through the string"], [`${num(n)} ký tự.`, `${numE(n)} characters.`], { k: 0, lines: [1, 2, 3, 4, 5] });
    end([answer.length <= 40 ? `<b>${answer}</b>` : `Chuỗi dài <b>${num(answer.length)}</b> chữ.`, answer.length <= 40 ? `<b>${answer}</b>` : `A string of <b>${numE(answer.length)}</b> letters.`], ["Gần bằng độ dài kết quả, nhân với số tầng ngoặc.", "About the length of the result times the nesting depth."], ["Có <b>lồng nhau</b> thì nghĩ tới <b>ngăn xếp</b>: mở thì cất, đóng thì lấy ra.", "<b>Nesting</b> calls for <b>a stack</b>: push when opening, pop when closing."], { k: S.length, fi: 1 });
    return { answer, steps, s: sm ? s : "", S: sm ? S.map((t) => ({ a: t.a, b: t.b, cur: t.cur, sk: t.sk, t: t.t })) : [], D, sm, answer };
  },

  draw(st, g, { s, S, D, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const n = s.length, cw = Math.min(32, (W - 4) / n), x0 = (W - n * cw) / 2, t = S[st.k - 1]; [...s].forEach((c, i) => { const on = t && i >= t.a && i < t.b && !st.fi, old = t && i < t.a, br = "[]".includes(c), dg = /\d/.test(c); g.box("c" + i, x0 + (i + 0.5) * cw, y + 20, cw - 3, 32, { t: c, size: Math.max(12, Math.min(17, cw * 0.62)), bold: true, r: 5, c: on ? "g1" : old || st.fi ? "soft" : br ? "g3" : dg ? "red" : "g0", fill: on ? "solid" : old || st.fi ? "pane" : "tint" }); }); y += 46; const fs = (x) => Math.max(11, Math.min(16, (W - 60) / Math.max(1, x.length) * 1.75)), tw = (x, f) => Math.max(34, x.length * f * 0.62 + 18); if (st.st1 || st.k) { if (!st.fi) { g.text("sl", W / 2, y + 6, g.t(["ngăn xếp, đỉnh ở trên", "the stack, top above"]), { size: 13, c: "soft" }); const sk = t ? t.sk : []; for (let d = 0; d < D; d++) { const yy = y + 28 + (D - 1 - d) * 34; if (sk[d]) { const [p, k] = sk[d], f = fs(p); const w1 = tw(p, f), nw = t.t === "open" && d === sk.length - 1; g.box("p" + d, W / 2 - 24, yy, w1, 28, { t: p, size: f, bold: true, r: 6, c: nw ? "g1" : "g3", fill: "tint" }); g.box("k" + d, W / 2 - 24 + w1 / 2 + 28, yy, 44, 28, { t: "×" + k, size: 15, bold: true, r: 6, c: nw ? "g1" : "red", fill: "tint" }); } } } g.line("bl", W / 2 - 90, y + 28 + D * 34 - 17, W / 2 + 90, y + 28 + D * 34 - 17, { c: "soft", w: 1.6 }); } y += 28 + D * 34 + 4; const cu = st.fi ? answer : t ? t.cur : ""; if (st.st1 || st.fi) { g.text("cl", W / 2, y, st.fi ? g.t(["kết quả", "the result"]) : g.t(["chữ đang có", "the text so far"]), { size: 13, c: "soft" }); const f = fs(cu); g.box("cur", W / 2, y + 26, tw(cu, f), 32, { t: cu, size: f, bold: true, r: 7, c: st.fi || (t && t.t === "close") ? "g2" : "g0", fill: "tint" }); } y += 48; }
    g.text("floor", 0, y, "");
  },
};
