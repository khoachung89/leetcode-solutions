const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1003, Check If Word Is Valid After Substitutions. Think of brackets in three parts: a opens, b is the middle, c closes. Each c must find a and b waiting on top of the stack, and then all three vanish. Viewers play, pause, step or scrub, switch language, change speed and try random words made of a, b and c.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabcabcbc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aabcbc"] },
    ex1: { name: ["Không tạo ra được", "Cannot be made"], input: ["abccba"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const f = (d) => { let o = ""; for (let q = r(0, 2); q-- > 0;) o += "a" + (d ? f(d - 1) : "") + "b" + (d ? f(d - 1) : "") + "c"; return o; }; let s = f(1); while (!s || s.length > 12) s = f(1); if (r(0, 1)) return [s]; const c = [...s], i = r(0, c.length - 1); c[i] = "abc"[r(0, 2)]; return [c.join("")];
  },
  code: [
    ["chồng = rỗng", "stack = empty"],
    ["với mỗi chữ:", "for each letter:"],
    ["    a hoặc b:     đặt lên chồng", "    a or b:     put it on the stack"],
    ["    c:     trên cùng phải là a, b,     nếu không thì trả về sai", "    c:     a, b must be on top,     otherwise return false"],
    ["        bỏ a và b ra          (một khối abc xong)", "        take a and b off          (one abc block is done)"],
    ["đúng khi chồng rỗng", "true when the stack is empty"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, st = [], S = [], T = []; let bad = -1; for (let i = 0; i < n; i++) { const c = s[i]; if (c !== "c") { st.push(i); if (n <= 14) S.push({ i, st: [...st], t: T.length }); continue; } if (st.length < 2 || s[st.at(-1)] !== "b" || s[st.at(-2)] !== "a") { bad = i; if (n <= 14) S.push({ i, st: [...st], t: T.length, bad: 1 }); break; } const b = st.pop(), a = st.pop(); T.push([a, b, i]); if (n <= 14) S.push({ i, st: [...st], t: T.length, cl: 1 }); } const answer = bad < 0 && !st.length, sm = n <= 14, ct = ["a", "b", "c"].map((x) => s.split(x).length - 1), eq = ct[0] === ct[1] && ct[1] === ct[2], q = (x) => x.map((i) => s[i]).join("");
    push(0, ["Xây được chuỗi này từ các khối abc không?", "Can this be built from abc blocks?"], ["Bắt đầu từ chuỗi rỗng, mỗi lần <b>chèn abc</b> vào bất kỳ chỗ nào, kể cả giữa một khối khác.", "Start from nothing and keep <b>inserting abc</b> anywhere, even inside another block."], { k: 0 });
    push(0, answer ? [`Được, bằng ${num(T.length)} khối`, `Yes, with ${numE(T.length)} block${es(T.length)}`] : ["Không được", "No"], answer ? ["Mỗi màu là một khối abc.", "Each colour is one abc block."] : ["Còn chữ không ghép được vào khối nào.", "Some letters fit into no block."], { k: n, t: T.length, f: 1 });
    push(1, ["Chỉ cần số chữ a, b, c bằng nhau?", "Are equal counts of a, b, c enough?"], eq ? (answer ? [`Ở đây đều là ${num(ct[0])}. Nhưng <b>cba</b> cũng bằng nhau mà không xây được: thứ tự mới quan trọng.`, `Here each is ${numE(ct[0])}. But <b>cba</b> has equal counts too and cannot be built: the order matters.`] : [`Ở đây đều là ${num(ct[0])}, vậy mà <b>vẫn không xây được</b>: thứ tự mới quan trọng.`, `Here each is ${numE(ct[0])}, and <b>still it cannot be built</b>: the order matters.`]) : [`Ở đây là ${ct.join(", ")}, không bằng nhau, nên chắc chắn không được. Nhưng khi bằng nhau thì vẫn chưa biết: <b>cba</b> cũng bằng nhau.`, `Here they are ${ct.join(", ")}, not equal, so it surely fails. But equal counts prove nothing: <b>cba</b> has them too.`], { k: 0 });
    push(2, ["Như dấu ngoặc, nhưng có ba phần", "Like brackets, but in three parts"], ["<b>a mở, b ở giữa, c đóng.</b> Khi gặp c, hai chữ đang chờ gần nhất phải là a rồi b. Khối vừa xong thì biến mất.", "<b>a opens, b is the middle, c closes.</b> At a c, the two letters waiting last must be a and then b. A finished block vanishes."], { k: 0, st: [], t: 0, lines: [0] });
    if (sm) S.forEach((x) => push(2, x.bad ? [`c ở ${x.i}: không có a, b chờ sẵn`, `c at ${x.i}: no a, b waiting`] : x.cl ? [`c ở ${x.i}: xong một khối abc`, `c at ${x.i}: one abc block is done`] : [`${s[x.i]} ở ${x.i}: đặt lên chồng`, `${s[x.i]} at ${x.i}: put it on the stack`], x.bad ? [`Trên chồng là ${x.st.length ? `<b>${q(x.st.slice(-2))}</b>` : "chỗ trống"}. Trả về sai ngay.`, `On top there is ${x.st.length ? `<b>${q(x.st.slice(-2))}</b>` : "nothing"}. Return false at once.`] : x.cl ? ["Bỏ a và b ra khỏi chồng.", "Take a and b off the stack."] : ["Nó chờ phần còn lại của khối.", "It waits for the rest of its block."], { k: x.i + 1, u: x.i, st: x.st, t: x.t, bad: x.bad, lines: x.bad ? [1, 3] : x.cl ? [1, 3, 4] : [1, 2] })); else push(2, ["Đi qua từng chữ", "Go through the letters"], [`${num(n)} chữ.`, `${numE(n)} letters.`], { k: 0, lines: [1, 2, 3, 4] });
    if (bad < 0) push(2, answer ? ["Chồng rỗng: được", "The stack is empty: yes"] : [`Còn ${num(st.length)} chữ chờ mãi: không được`, `${numE(st.length)} letter${es(st.length)} left waiting: no`], answer ? ["Mọi chữ đều thuộc một khối.", "Every letter belongs to a block."] : ["Khối của chúng không bao giờ xong.", "Their blocks are never finished."], { k: n, st: sm ? st : [], t: T.length, lines: [5] });
    end([answer ? "<b>true</b>: xây được." : "<b>false</b>: không xây được.", answer ? "<b>true</b>: it can be built." : "<b>false</b>: it cannot be built."], ["Mỗi chữ vào và ra chồng một lần: <b>O(n)</b>.", "Each letter goes on and off once: <b>O(n)</b>."], ["Các khối lồng vào nhau? <b>Chồng</b> luôn cho biết khối đang dở gần nhất.", "Blocks inside blocks? A <b>stack</b> always knows the latest unfinished one."], { k: bad < 0 ? n : bad + 1, t: T.length, f: 1 });
    return { answer, steps, ch: sm ? [...s] : [], T, bd: bad, n, sm, answer };
  },

  draw(st, g, { ch, T, bd, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const C = ["g0", "g1", "g3", "g4"], u = Math.min(42, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, cy = y + 20, own = Array(n).fill(-1); T.slice(0, st.t || 0).forEach((t, q) => t.forEach((i) => { own[i] = q; })); const w = new Set(st.st || []); T.slice(0, st.t || 0).forEach(([a, b, c], q) => { g.line("p" + q, X(a), cy + 19, X(b), cy + 19, { c: C[q % 4], w: 2.4, bend: -Math.min(26, 6 + (b - a) * 5) }); g.line("r" + q, X(b), cy + 19, X(c), cy + 19, { c: C[q % 4], w: 2.4, bend: -Math.min(26, 6 + (c - b) * 5) }); }); ch.forEach((c, i) => { const o = own[i], er = bd === i && i < st.k, lone = st.f && !answer && o < 0; g.box("c" + i, X(i), cy, u - 5, 34, { t: c, size: Math.max(11, Math.min(18, u * 0.55)), bold: true, r: 7, c: er || lone ? "red" : o >= 0 ? C[o % 4] : w.has(i) ? "ink" : "line", fill: er || o >= 0 || lone ? "tint" : "pane", on: st.u === i }); }); y = cy + 52; if (st.st) { note("sl", ["chồng (đáy ở bên trái)", "stack (bottom on the left)"], { size: 12.5, bold: true, c: "soft" }); chips("sk", st.st.length ? st.st.map((i) => ch[i]) : ["–"], (v, i) => (st.st.length ? (st.bad ? "red" : "g2") + (st.st[i] === st.u ? "!" : "") : "line"), { size: 16, h: 30, min: 34 }); } }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
