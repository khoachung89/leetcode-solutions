const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2116, Check if a Parentheses String Can Be Valid. A locked closing bracket needs something before it that can open, a locked opening one needs something after it that can close. Check the first from left to right and the second from right to left. Viewers play, pause, step or scrub, switch language, change speed and try random short bracket strings with free cells.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [")()))(()", "00110100"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["))()))", "010100"] },
    ex1: { name: ["Chỉ lượt thứ hai mới lộ", "Only the second pass finds it"], input: ["()((", "0011"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(0, 4) ? 2 * r(1, 5) : 2 * r(1, 4) + 1; return [arr(n, () => "()"[r(0, 1)]).join(""), arr(n, () => (r(0, 1) ? "1" : "0")).join("")];
  },
  code: [
    ["độ dài lẻ:   trả về false", "odd length:   return false"],
    ["trái sang phải:     ô tự do hoặc “(”:  dư += 1;       “)” khoá:  dư −= 1;     dư < 0 thì false", "left to right:     free cell or “(”:  spare += 1;       locked “)”:  spare −= 1;     spare < 0: false"],
    ["phải sang trái:     ô tự do hoặc “)”:  dư += 1;       “(” khoá:  dư −= 1;     dư < 0 thì false", "right to left:     free cell or “)”:  spare += 1;       locked “(”:  spare −= 1;     spare < 0: false"],
    ["trả về true", "return true"],
  ],

  record([s, L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 10, fr = (i) => L[i] === "0", V1 = Array(n).fill(null), V2 = Array(n).fill(null), T1 = [], T2 = []; let ok = n % 2 === 0, f1 = null, f2 = null; if (ok) { let b = 0; for (let i = 0; i < n; i++) { b += fr(i) || s[i] === "(" ? 1 : -1; V1[i] = b; if (sm) T1.push({ i, b, V: [...V1] }); if (b < 0) { ok = false; f1 = i; break; } } } if (ok) { let b = 0; for (let i = n - 1; i >= 0; i--) { b += fr(i) || s[i] === ")" ? 1 : -1; V2[i] = b; if (sm) T2.push({ i, b, V: [...V2] }); if (b < 0) { ok = false; f2 = i; break; } } } const answer = ok, W1 = [...s]; if (ok) { let nd = n / 2 - [...s].filter((c, i) => !fr(i) && c === "(").length; for (let i = 0; i < n; i++) if (fr(i)) { W1[i] = nd > 0 ? "(" : ")"; nd--; } } const wt = ok && sm ? W1 : null, fc = [...L].filter((c) => c === "0").length;
    push(0, ["Chuỗi ngoặc này cứu được không?", "Can this bracket string be saved?"], ["Ô viền đứt được <b>tự do đổi</b> thành ( hoặc ). Ô đậm bị <b>khoá</b>. Cả chuỗi phải thành dãy ngoặc hợp lệ.", "Dashed cells may <b>freely become</b> ( or ). Solid ones are <b>locked</b>. The whole must become a valid bracket string."], {});
    push(0, ok ? ["Được", "Yes"] : ["Không", "No"], ok ? ["Một cách điền hợp lệ ở hàng dưới.", "The lower row shows a valid filling."] : n % 2 ? ["Độ dài lẻ thì không bao giờ ghép cặp hết.", "An odd length can never be paired up."] : ["Có một ngoặc bị khoá không thể có bạn ghép.", "Some locked bracket can never find a partner."], { W1: wt, bd: f1 ?? f2 });
    push(1, ["Thử mọi cách điền?", "Try every filling?"], [`${num(fc)} ô tự do là <b>${fc < 40 ? num(2 ** fc) : "2^" + fc}</b> cách. Với 100 nghìn ô thì không thể.`, `${numE(fc)} free cell${es(fc)} mean <b>${fc < 40 ? numE(2 ** fc) : "2^" + fc}</b> filling${es(2 ** Math.min(fc, 9))}. With 100 thousand it is hopeless.`], {});
    if (n % 2) push(2, ["Độ dài lẻ: dừng ngay", "Odd length: stop"], [`${num(n)} ký tự không chia thành cặp được.`, `${numE(n)} characters cannot form pairs.`], { lines: [0] }); else {
    push(2, ["Mỗi ngoặc khoá cần một người bạn", "Every locked bracket needs a partner"], ["“)” khoá cần một ( hoặc ô tự do <b>bên trái</b>. “(” khoá cần một ) hoặc ô tự do <b>bên phải</b>.", "A locked “)” needs a ( or a free cell <b>to its left</b>. A locked “(” needs a ) or a free cell <b>to its right</b>."], { lines: [0] });
    const say = (t, d) => push(2, [`${d ? "Phải sang trái" : "Trái sang phải"}, ô ${t.i}: dư ${String(t.b).replace("-", "−")}`, `${d ? "Right to left" : "Left to right"}, cell ${t.i}: spare ${String(t.b).replace("-", "−")}`], t.b < 0 ? ["Không còn gì để ghép với nó: <b>false</b>.", "Nothing is left to pair it with: <b>false</b>."] : fr(t.i) ? ["Ô tự do, có thể làm bạn ghép.", "A free cell, it can be a partner."] : s[t.i] === (d ? ")" : "(") ? ["Thêm một người có thể ghép.", "One more possible partner."] : ["Dùng mất một người ghép.", "It uses up one partner."], { V: t.V, i: t.i, d, neg: t.b < 0, lines: [d ? 2 : 1] });
    if (sm) { T1.forEach((t) => say(t, 0)); if (T2.length) (T2[T2.length - 1].b < 0 || T2.length <= 4 ? T2 : [T2[Math.floor(T2.length / 2)], T2[T2.length - 1]]).forEach((t) => say(t, 1)); } else push(2, ["Hai lượt quét", "Two passes"], ["Số dư không được âm ở cả hai chiều.", "The spare count must never go negative either way."], { lines: [1, 2] }); }
    end(ok ? ["Cả hai lượt đều ổn: <b>true</b>.", "Both passes are fine: <b>true</b>."] : ["Không cứu được: <b>false</b>.", "It cannot be saved: <b>false</b>."], ["Hai lượt quét: <b>O(n)</b>, bộ nhớ O(1).", "Two passes: <b>O(n)</b>, O(1) memory."], ["Ngoặc có ô tự do? Kiểm tra <b>từ cả hai phía</b>.", "Brackets with free cells? Check <b>from both sides</b>."], { W1: wt, bd: f1 ?? f2, lines: [ok ? 3 : n % 2 ? 0 : f1 !== null ? 1 : 2] });
    return { answer, steps, s0: sm ? s : "", L: sm ? L : "", sm, answer };
  },

  draw(st, g, { s0, L, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const n = s0.length, s = Math.min(42, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, ya = y + 24; [...s0].forEach((c, i) => { const f = L[i] === "0", cur = st.i === i, bd = st.bd === i || (cur && st.neg); g.box("a" + i, X(i), ya, s - 6, 38, { t: f ? "" : c, size: 20, bold: true, r: 6, c: bd ? "red" : f ? "g3" : c === "(" ? "g0" : "g1", fill: f ? "none" : bd ? "solid" : "tint", dash: f, on: cur || bd }); g.text("x" + i, X(i), ya + 29, String(i), { size: 12, c: "soft" }); }); y = ya + 42; if (st.V) { const yb = y + 22; if (st.d != null) { const a = X(0) - s / 2, b = X(n - 1) + s / 2; g.line("dr", st.d ? b : a, y + 0, st.d ? b - 46 : a + 46, y + 0, { c: "g2", w: 2.4, arrow: true }); } st.V.forEach((v, i) => { const on = v != null; g.box("v" + i, X(i), yb, s - 8, 30, { t: on ? String(v).replace("-", "−") : "", size: 15, bold: true, r: 5, c: !on ? "line" : v < 0 ? "red" : "g2", fill: on ? "tint" : "none", dash: !on, on: st.i === i }); }); y = yb + 22; note("vl", ["dư: số ô còn có thể làm bạn ghép", "spare: cells still able to be partners"], { size: 12.5, c: "soft" }); } if (st.W1) { const yb = y + 18; st.W1.forEach((c, i) => g.box("w" + i, X(i), yb, s - 6, 36, { t: c, size: 20, bold: true, r: 6, c: "g2", fill: L[i] === "0" ? "solid" : "tint" })); y = yb + 26; } }
    if (st.done) ans(answer ? ["true: được", "true"] : ["false: không", "false"]);
    g.text("floor", 0, y, "");
  },
};
