const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2734, Lexicographically Smallest String After Substring Operation. The first changed place decides. Leave the leading a's alone, start at the first other letter, and go on lowering until the next a, which would turn into z. Viewers play, pause, step or scrub, switch language, change speed and try random short strings over a, b, c, d.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aadbcacb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cbabc"] },
    ex1: { name: ["Toàn chữ a", "Only the letter a"], input: ["aaaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 10), () => "aabcd"[r(0, 4)]).join("")];
  },
  code: [
    ["i = 0,     chừng nào s[i] = a:   i += 1          (để yên các chữ a đứng đầu)", "i = 0,     while s[i] = a:   i += 1          (leave the leading a's alone)"],
    ["hết chuỗi (toàn a):   đổi chữ cuối thành z,   trả về", "end reached (all a):   turn the last letter into z,   return"],
    ["chừng nào i còn trong chuỗi   và   s[i] khác a:", "while i is inside   and   s[i] is not a:"],
    ["    s[i] lùi một bậc,     i += 1", "    lower s[i] by one,     i += 1"],
    ["trả về s", "return s"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 12, C = [...s], dn = (c) => (c === "a" ? "z" : String.fromCharCode(c.charCodeAt(0) - 1)), T = []; let i = 0; while (i < n && s[i] === "a") i++; const st0 = i, all = i === n; if (all) C[n - 1] = "z"; else while (i < n && s[i] !== "a") { C[i] = dn(s[i]); if (sm) T.push({ i, c: C.join("") }); i++; } const answer = C.join(""), en = i, wh = [...s.slice(0, 40)].map(dn).join(""), sh = (x) => (x.length > 16 ? x.slice(0, 14) + "…" : x);
    push(0, ["Lùi các chữ trong một đoạn", "Lower the letters of one stretch"], ["<b>Bắt buộc</b> chọn đúng một đoạn khác rỗng, mỗi chữ lùi một bậc (a thành z). Tìm chuỗi nhỏ nhất theo từ điển.", "You <b>must</b> choose exactly one non-empty stretch; each letter drops by one (a becomes z). Find the smallest string."], {});
    push(0, [`Kết quả: ${sh(answer)}`, `The result: ${sh(answer)}`], all ? ["Chỉ chữ <b>cuối cùng</b> bị đổi.", "Only the <b>last</b> letter changes."] : [`Lùi đoạn dài <b>${num(en - st0)}</b> bắt đầu ở vị trí ${num(st0)}.`, `It lowers <b>${numE(en - st0)}</b> letter${es(en - st0)} from place ${numE(st0)}.`], { c: answer, a: all ? n - 1 : st0, z: all ? n - 1 : en - 1 });
    push(1, ["Lùi cả chuỗi?", "Lower the whole string?"], s.includes("a") ? ["Mọi chữ <b>a thành z</b>: chuỗi lớn lên rất nhiều.", "Every <b>a becomes z</b>: the string gets much larger."] : ["Ở đây thì được, vì không có chữ a nào.", "Fine here, since there is no a."], sm ? { c: wh, bad: true } : {});
    push(2, ["Vị trí thay đổi đầu tiên quyết định", "The first changed place decides"], ["Chạm vào chữ a chỉ làm tệ đi. Chữ khác a thì <b>lùi luôn nhỏ hơn</b>.", "Touching an a only makes it worse. Any other letter <b>gets smaller</b>."], { lines: [0] });
    push(2, st0 ? [`Bỏ qua ${st0} chữ a ở đầu`, `Skip ${st0} leading a${es(st0)}`] : ["Đầu chuỗi không phải chữ a", "The first letter is not a"], all ? ["Cả chuỗi toàn chữ a.", "The whole string is a's."] : [`Bắt đầu đoạn ở vị trí <b>${st0}</b>, chữ ${s[st0]}.`, `Start the stretch at place <b>${st0}</b>, letter ${s[st0]}.`], sm ? { sk: st0, at: all ? null : st0, lines: [0] } : { lines: [0] });
    if (all) push(2, ["Vẫn phải đổi: chọn chữ cuối", "A change is forced: take the last"], ["Thành <b>z</b> càng muộn càng ít hại.", "The later the <b>z</b>, the less it hurts."], { c: answer, a: n - 1, z: n - 1, lines: [1] }); else { (T.length > 7 ? [...T.slice(0, 5), T.at(-1)] : T).forEach((t) => push(2, [`${s[t.i]} lùi thành ${C[t.i]}`, `${s[t.i]} drops to ${C[t.i]}`], ["Chữ khác a: lùi thêm chỉ <b>có lợi</b>.", "Not an a: lowering it only <b>helps</b>."], { c: t.c, a: st0, z: t.i, now: t.i, lines: [2, 3] })); push(2, en < n ? [`Gặp chữ a ở vị trí ${num(en)}: dừng`, `An a at place ${numE(en)}: stop`] : ["Hết chuỗi: dừng", "End of the string: stop"], en < n ? ["Kéo dài thêm sẽ biến nó thành <b>z</b>.", "Going further would turn it into <b>z</b>."] : ["Mọi chữ từ chỗ bắt đầu đều đã lùi.", "Every letter from the start was lowered."], sm ? { c: answer, a: st0, z: en - 1, stop: en < n ? en : null, lines: [2] } : { lines: [2, 3] }); }
    end([`Kết quả <b>${sh(answer)}</b>.`, `The result is <b>${sh(answer)}</b>.`], ["Mỗi chữ xem một lần: <b>O(n)</b>.", "Each letter once: <b>O(n)</b>."], ["\"Nhỏ nhất theo từ điển\": <b>vị trí sớm nhất</b> cải thiện được là quan trọng nhất.", "\"Alphabetically smallest\": the <b>earliest place</b> to improve matters most."], { c: answer, a: all ? n - 1 : st0, z: all ? n - 1 : en - 1, lines: [all ? 1 : 4] });
    return { answer, steps, s, sm, out: sh(answer) };
  },

  draw(st, g, { s, sm, out }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const C = cells("a", [...s], (v, i) => (st.sk != null ? (i < st.sk ? "g0" : i === st.at ? "g1!" : "") : st.a != null ? (i >= st.a && i <= st.z ? "g1" + (st.now === i ? "!" : "") : i === st.stop ? "red!" : v === "a" ? "g0" : "") : v === "a" ? "g0" : ""), { max: 42, idx: !st.c }); if (st.c) { y -= 2; cells("c", [...st.c], (v, i) => (st.bad ? (s[i] === "a" ? "red!" : "g2") : st.a != null && i >= st.a && i <= st.z ? "g2!" : ""), { max: 42 }); note("nn", ["trên: ban đầu; dưới: sau khi lùi", "top: before; bottom: after"], { size: 12.5 }); } else note("nn", ["xanh: chữ a, không nên chạm", "blue: the letter a, better left alone"], { size: 12.5 }); }
    if (st.done) ans(out);
    g.text("floor", 0, y, "");
  },
};
