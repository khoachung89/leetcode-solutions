const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 385, Mini Parser. The bracket opened last is closed first, so the open lists form a stack. Numbers go into the list on top, and a finished list joins the one below it. Viewers play, pause, step or scrub, switch language, change speed and try random nested lists up to three brackets deep.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["[5,[-3,[8]],12]"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["[123,[456,[789]]]"] },
    ex1: { name: ["Chỉ là một số", "Just a number"], input: ["-7"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const f = (d) => { const m = r(0, 3), o = []; for (let i = 0; i < m; i++) o.push(d < 2 && !r(0, 2) ? f(d + 1) : String(r(-9, 20))); return `[${o.join(",")}]`; }; let s; do s = f(0); while (s.length > 18); return [s];
  },
  code: [
    ["không bắt đầu bằng “[”:     cả chuỗi là một số", "does not start with “[”:     the whole string is one number"],
    ["“[”:     mở danh sách rỗng, đặt lên chồng", "“[”:     open an empty list, push it on the stack"],
    ["số (kể cả dấu −):     đọc trọn số, thêm vào danh sách ở đỉnh", "a number (minus sign too):     read all of it, add it to the list on top"],
    ["“]”:     lấy danh sách ở đỉnh ra,", "“]”:     pop the list on top,"],
    ["        thêm nó vào danh sách ngay dưới,     không còn gì ở dưới thì đó là kết quả", "        add it to the list just below,     if nothing is below it is the result"],
    ["“,”:     không làm gì", "“,”:     do nothing"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = [], sk = []; let answer = null, i = 0; const mi = (v) => JSON.stringify(v).replace(/-/g, "−").replace(/,/g, ", "), sh = (t) => (t.length > 34 ? t.slice(0, 32) + "…" : t), sn = () => sk.map((x) => mi(x).slice(0, -1)); if (s[0] !== "[") answer = Number(s); else while (i < n) { const a = i, c = s[i]; if (c === "[") { sk.push([]); i++; S.push({ t: "open", a, b: i, sk: sn(), d: sk.length }); } else if (c === "]") { const q = sk.pop(); i++; if (sk.length) sk.at(-1).push(q); else answer = q; S.push({ t: "close", a, b: i, q: sh(mi(q)), sk: sn(), res: sk.length ? null : mi(q) }); } else if (c === ",") i++; else { i++; while (i < n && /\d/.test(s[i])) i++; const v = Number(s.slice(a, i)); sk.at(-1).push(v); S.push({ t: "num", a, b: i, v, sk: sn() }); } } const one = s[0] !== "[", D = Math.max(1, ...S.map((t) => t.sk.length)), sm = n <= 20 && D <= 5, fin = mi(answer);
    push(0, ["Đọc một danh sách lồng nhau từ chuỗi", "Read a nested list from a string"], ["Chuỗi là <b>một số</b>, hoặc một danh sách trong ngoặc vuông mà mỗi phần tử lại là số hoặc <b>danh sách khác</b>. Hãy dựng đúng cấu trúc ấy.", "The string is <b>one number</b>, or a list in square brackets whose elements are numbers or <b>other lists</b>. Build that structure."], { k: 0 });
    push(0, one ? ["Chỉ là một số", "It is just a number"] : ["Cấu trúc dựng được", "The structure"], [`<b>${sh(fin)}</b>`, `<b>${sh(fin)}</b>`], { k: 0, fi: 1 });
    push(1, ["Cắt chuỗi tại các dấu phẩy?", "Split the string at the commas?"], ["Dấu phẩy bên trong ngoặc con cũng bị cắt, nên các danh sách con <b>vỡ vụn</b>. Phải biết mình đang ở <b>trong ngoặc nào</b>.", "Commas inside inner brackets would be cut too, and inner lists <b>fall apart</b>. We must know <b>which bracket</b> we are in."], { k: 0 });
    push(2, ["Các danh sách đang mở xếp thành chồng", "The open lists form a stack"], ["Ngoặc mở sau cùng thì đóng trước tiên. Phần tử mới luôn vào danh sách <b>ở đỉnh chồng</b>, tức là danh sách trong cùng đang mở.", "The bracket opened last closes first. A new element always goes to the list <b>on top</b>, the innermost open one."], { k: 0, st1: 1, lines: [1] });
    if (one) push(2, ["Không có ngoặc nào", "There is no bracket"], [`Cả chuỗi là số <b>${fin}</b>.`, `The whole string is the number <b>${fin}</b>.`], { k: 0, fi: 1, lines: [0] }); else if (sm) S.forEach((t, k) => push(2, t.t === "open" ? [t.d === 1 ? "“[”: mở danh sách ngoài cùng" : "“[”: mở danh sách mới trên đỉnh", t.d === 1 ? "“[”: open the outer list" : "“[”: open a new list on top"] : t.t === "num" ? [`Số ${mi(t.v)}: thêm vào danh sách ở đỉnh`, `The number ${mi(t.v)}: add to the top list`] : t.res ? ["“]”: đóng danh sách ngoài cùng", "“]”: close the outer list"] : [`“]”: ${t.q} xong, về với danh sách dưới`, `“]”: ${t.q} is done and joins the one below`], t.t === "open" ? [`Đang mở <b>${t.d}</b> danh sách.`, `<b>${t.d}</b> list${es(t.d)} open.`] : t.t === "num" ? [String(t.v).length > 1 ? "Đọc trọn mọi chữ số (và dấu trừ) rồi mới thêm." : "Danh sách trong cùng nhận số này.", String(t.v).length > 1 ? "Read all its digits (and the minus) before adding." : "The innermost list takes this number."] : t.res ? ["Bên dưới không còn gì: đây là <b>kết quả</b>.", "Nothing is left below: this is <b>the result</b>."] : ["Cả danh sách trở thành <b>một phần tử</b> của danh sách chứa nó.", "The whole list becomes <b>one element</b> of the list around it."], { k: k + 1, st1: 1, lines: t.t === "open" ? [1] : t.t === "num" ? [2] : [3, 4] })); else push(2, ["Đọc từng ký tự", "Read character by character"], [`Sâu nhất ${num(D)} tầng.`, `At most ${numE(D)} level${es(D)} deep.`], { k: 0, lines: [1, 2, 3, 4, 5] });
    end([`<b>${sh(fin)}</b>`, `<b>${sh(fin)}</b>`], ["Mỗi ký tự đọc một lần: <b>O(n)</b>.", "Each character is read once: <b>O(n)</b>."], ["Định nghĩa tự nhắc lại chính nó, có mở có đóng: dùng <b>ngăn xếp</b> hoặc đệ quy.", "A definition that repeats itself, with opening and closing: use <b>a stack</b> or recursion."], { k: S.length, fi: 1 });
    return { answer, steps, s: n <= 20 ? s : "", S: sm ? S : [], D, sm, fin, answer };
  },

  draw(st, g, { s, S, D, sm, fin }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const n = s.length, cw = Math.min(30, (W - 4) / n), x0 = (W - n * cw) / 2, t = S[st.k - 1]; [...s].forEach((c, i) => { const on = t && i >= t.a && i < t.b && !st.fi, old = (t && i < t.a) || st.fi, br = "[]".includes(c); g.box("c" + i, x0 + (i + 0.5) * cw, y + 20, cw - 2.5, 32, { t: c === "-" ? "−" : c, size: Math.max(12, Math.min(17, cw * 0.62)), bold: true, r: 5, c: on ? "g1" : old || c === "," ? "soft" : br ? "g3" : "g0", fill: on ? "solid" : old || c === "," ? "pane" : "tint" }); }); y += 46; const fs = (x) => Math.max(11, Math.min(16, ((W - 40) / (x.length + 3)) * 1.7)), tw = (x, f) => Math.max(44, (x.length + 3) * f * 0.55 + 18); const hh = D * 36; if (st.st1 && !st.fi) { g.text("sl", W / 2, y + 6, g.t(["các danh sách đang mở, đỉnh ở trên", "the open lists, top above"]), { size: 13, c: "soft" }); const sk = t ? t.sk : []; sk.forEach((x, d) => { const yy = y + 32 + (D - 1 - d) * 36, f = fs(x), tp = d === sk.length - 1; g.box("p" + d, W / 2, yy, tw(x, f), 30, { t: x + (x.length > 1 ? ", …" : " …"), size: f, bold: true, r: 6, c: tp ? "g1" : "g3", fill: "tint", on: tp }); }); } if (st.st1 && !st.fi) g.line("bl", W / 2 - 100, y + 32 + hh - 17, W / 2 + 100, y + 32 + hh - 17, { c: "soft", w: 1.6 }); y += 32 + hh; const rs = st.fi ? fin : t && t.res ? t.res : ""; if (rs) { const f = fs(rs); g.text("rl", W / 2, y, g.t(["kết quả", "the result"]), { size: 13, c: "soft" }); g.box("res", W / 2, y + 26, tw(rs, f), 32, { t: rs, size: f, bold: true, r: 7, c: "g2", fill: "solid" }); } y += 48; }
    g.text("floor", 0, y, "");
  },
};
