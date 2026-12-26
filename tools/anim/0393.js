const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 393, UTF-8 Validation. The leading ones of a first byte announce how many more bytes belong to the character. Remember just one number, how many bytes are still owed, and it must be zero at the end. Viewers play, pause, step or scrub, switch language, change speed and try random three to seven bytes, some of them broken.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[72, 195, 169, 226, 130, 172]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[197, 130, 1]] },
    ex1: { name: ["Byte thứ ba sai", "A bad third byte"], input: [[235, 140, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = [], c = () => r(128, 191); while (o.length < 3) { const t = r(0, 3); if (t === 0) o.push(r(1, 127)); else if (t === 1) o.push(r(192, 223), c()); else if (t === 2) o.push(r(224, 239), c(), c()); else o.push(r(240, 247), c(), c(), c()); } const m = r(0, 3); if (m === 0) o[r(0, o.length - 1)] = r(0, 255); if (m === 1) o.pop(); return [o];
  },
  code: [
    ["nợ = 0", "owed = 0"],
    ["với mỗi byte b:", "for each byte b:"],
    ["    đang nợ:     b phải bắt đầu bằng 10,     nợ −= 1", "    something is owed:     b must start with 10,     owed −= 1"],
    ["    không nợ:     0… → nợ 0,     110… → 1,     1110… → 2,     11110… → 3", "    nothing owed:     0… → owe 0,     110… → 1,     1110… → 2,     11110… → 3"],
    ["    không khớp mẫu nào:     trả về false", "    no pattern fits:     return false"],
    ["trả về (nợ = 0)", "return (owed = 0)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let p = 0, bad = -1, ch = 0; for (let i = 0; i < n; i++) { const b = A[i] & 255, s = b.toString(2).padStart(8, "0"), was = p, h = s.indexOf("0") < 0 ? 8 : s.indexOf("0"); if (p) { if (h !== 1) { S.push({ i, s, h, was, p, t: "bad1" }); bad = i; break; } p--; S.push({ i, s, h, was, p, t: "cont" }); } else if (h === 0) { ch++; S.push({ i, s, h, was, p, t: "one" }); } else if (h >= 2 && h <= 4) { p = h - 1; ch++; S.push({ i, s, h, was, p, t: "head" }); } else { S.push({ i, s, h, was, p, t: h === 1 ? "bad2" : "bad3" }); bad = i; break; } } const answer = bad < 0 && p === 0, sm = n <= 9, pt = (s, h) => s.slice(0, Math.min(8, h + 1));
    push(0, ["Dãy byte này có phải UTF-8 không?", "Are these bytes valid UTF-8?"], ["Mỗi ký tự dài <b>1 tới 4 byte</b>. Byte đầu cho biết độ dài; các byte nối tiếp đều phải bắt đầu bằng <b>10</b>.", "Each character takes <b>1 to 4 bytes</b>. Its first byte tells the length; every following byte must start with <b>10</b>."], { k: 0 });
    push(0, answer ? ["Hợp lệ", "Valid"] : ["Không hợp lệ", "Not valid"], answer ? [`Gồm ${num(ch)} ký tự.`, `It holds ${numE(ch)} character${es(ch)}.`] : [bad >= 0 ? `Sai ở byte thứ ${num(bad + 1)}: ${num(A[bad])}.` : "Ký tự cuối bị cụt.", bad >= 0 ? `Byte number ${numE(bad + 1)}, ${numE(A[bad])}, is wrong.` : "The last character is cut short."], { k: S.length });
    push(1, ["Xét riêng từng byte thôi?", "Judge each byte on its own?"], ["Byte <b>10xxxxxx</b> đúng hay sai còn tùy <b>đứng ở đâu</b>: sau byte đầu thì đúng, đứng một mình thì sai. Và ký tự cuối có thể <b>bị cụt</b>.", "Whether a byte <b>10xxxxxx</b> is right depends on <b>where it stands</b>: fine after a first byte, wrong on its own. And the last character may be <b>cut short</b>."], { k: 0 });
    push(2, ["Chỉ cần nhớ: còn nợ mấy byte", "Remember one thing: bytes still owed"], ["Byte đầu có mấy số <b>1 liền nhau</b> thì ký tự dài bấy nhiêu byte. Ghi nợ số byte còn thiếu, rồi trả dần.", "The number of <b>leading 1s</b> in the first byte is the length of the character. Owe the missing bytes, then pay them off."], { k: 0, lines: [0] });
    if (sm) S.forEach((t, k) => { const a = num(A[t.i]), b = numE(A[t.i]), x = pt(t.s, t.h); push(2, { one: [`${a}: ${x}…, ký tự 1 byte`, `${b}: ${x}…, a 1-byte character`], head: [`${a}: ${x}…, ký tự ${t.h} byte`, `${b}: ${x}…, a ${t.h}-byte character`], cont: [`${a}: 10…, đúng là byte nối tiếp`, `${b}: 10…, a proper following byte`], bad1: [`${a}: ${x}…, phải là 10… mới đúng`, `${b}: ${x}…, but 10… was expected`], bad2: [`${a}: 10… mà không nợ byte nào`, `${b}: 10… but nothing is owed`], bad3: [`${a}: có ${t.h} số 1 đầu, không hề có mẫu này`, `${b}: ${t.h} leading 1s, no such pattern`] }[t.t], t.t.startsWith("bad") ? ["Sai mẫu: trả về <b>false</b> ngay.", "The pattern is broken: return <b>false</b> at once."] : t.t === "head" ? [`Còn nợ <b>${t.p}</b> byte.`, `<b>${t.p}</b> more byte${es(t.p)} owed.`] : t.t === "cont" ? [t.p ? `Trả một, còn nợ <b>${t.p}</b>.` : "Trả hết nợ, <b>xong một ký tự</b>.", t.p ? `One paid, <b>${t.p}</b> still owed.` : "All paid, <b>one character done</b>."] : ["Không nợ gì.", "Nothing is owed."], { k: k + 1, lines: t.t === "cont" ? [2] : t.t === "bad1" ? [2, 4] : t.t.startsWith("bad") ? [3, 4] : [3] }); }); else push(2, ["Đọc hết các byte", "Read all bytes"], [`${num(n)} byte.`, `${numE(n)} bytes.`], { k: 0, lines: [1, 2, 3, 4] });
    if (bad < 0) push(2, p ? [`Hết dãy mà còn nợ ${p}`, `The end, but ${p} still owed`] : ["Hết dãy và không nợ gì", "The end, and nothing is owed"], p ? ["Ký tự cuối bị cụt: <b>false</b>.", "The last character is cut short: <b>false</b>."] : ["Trả về <b>true</b>.", "Return <b>true</b>."], { k: S.length, fin: 1, lines: [5] });
    end(answer ? ["Hợp lệ: <b>true</b>.", "Valid: <b>true</b>."] : ["Không hợp lệ: <b>false</b>.", "Not valid: <b>false</b>."], ["Mỗi byte xem một lần: <b>O(n)</b>, nhớ một số.", "Each byte is seen once: <b>O(n)</b>, with one number kept."], ["Hỏi <b>“cần nhớ gì khi đọc từng phần?”</b>. Thường chỉ là một trạng thái nhỏ.", "Ask <b>“what must I remember while reading?”</b>. Often it is one small state."], { k: S.length, fin: 1 });
    return { answer, steps, A: sm ? A : [], S: sm ? S : [], sm, owe: p, bad, answer };
  },

  draw(st, g, { A, S, sm, owe, bad, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(too many bytes to draw)"]); else { const cw = Math.min(28, (W - 100) / 8), rh = 33, x0 = (W - 8 * cw) / 2 - 2, X = (j) => x0 + (j + 0.5) * cw; g.text("ow", x0 + 8 * cw + 24, y + 8, g.t(["nợ", "owed"]), { size: 13, c: "soft" }); y += 14; A.forEach((v, i) => { const s = (v & 255).toString(2).padStart(8, "0"), yy = y + 20 + i * rh, t = S[i], on = t && i < st.k, cur = i === st.k - 1 && !st.fin && !st.done, bd = on && t.t.startsWith("bad"), c = bd ? "red" : on && t.t === "cont" ? "g3" : "g1"; g.text("n" + i, x0 - 10, yy, String(v), { size: 14.5, bold: true, a: "end", c: bd ? "red" : cur ? "g1" : "ink" }); [...s].forEach((d, j) => { const hd = on && j <= t.h; g.box("b" + i + "_" + j, X(j), yy, cw - 3, rh - 7, { t: d, size: 14, bold: hd, r: 4, c: hd ? c : "g0", fill: hd ? (cur || bd ? "solid" : "tint") : on ? "pane" : "tint" }); }); if (on) g.box("p" + i, x0 + 8 * cw + 24, yy, 26, 26, { t: bd ? "✗" : String(t.p), size: 14.5, bold: true, r: 13, c: bd ? "red" : t.p ? "g1" : "g2", fill: "tint" }); }); y += 20 + A.length * rh - 6; note("lg", ["cam: byte đầu, tím: byte nối tiếp", "orange: first byte, purple: following byte"], { size: 13 }); }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
