const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3365, Rearrange K Substrings to Form Target String. Rearranging changes the order of the pieces, never what is inside them. So cut the target the same way and check that both sides hold the same pieces, the same number of times. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbaabcd", "cdabbaab", 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aabbcc", "bbaacc", 2] },
    ex1: { name: ["Mảnh chỉ một chữ", "One-letter pieces"], input: ["abca", "caab", 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 3), k = r(2, m === 3 ? 3 : 4), P = arr(k, () => arr(m, () => "abc"[r(0, m > 1 ? 1 : 2)]).join("")), Q = [...P]; for (let i = k - 1; i; i--) { const j = r(0, i); [Q[i], Q[j]] = [Q[j], Q[i]]; } let t = Q.join(""); if (r(0, 2) === 0) t = t.slice(1) + t[0]; return [P.join(""), t, k];
  },
  code: [
    ["dài = độ dài s ÷ k", "length = size of s ÷ k"],
    ["với mỗi mảnh của s:", "for each piece of s:"],
    ["    đếm[mảnh] += 1", "    count[piece] += 1"],
    ["với mỗi mảnh của t:", "for each piece of t:"],
    ["    đếm[mảnh] = 0:   trả về sai", "    count[piece] = 0:   return false"],
    ["    đếm[mảnh] −= 1", "    count[piece] −= 1"],
    ["trả về đúng", "return true"],
  ],

  record([s, t, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = s.length / k, cut = (w) => Array.from({ length: k }, (_, i) => w.slice(i * m, i * m + m)), P = cut(s), Q = cut(t), C = new Map(), T = [], pr = [], sm = s.length <= 10 && k <= 8, id = [...new Set(P)], snap = () => id.map((c) => [c, C.get(c) || 0]), used = new Set(); let answer = true, bi = -1; if (sm) id.forEach((c) => C.set(c, 0));
    P.forEach((c, i) => { C.set(c, (C.get(c) || 0) + 1); if (sm) T.push({ a: i, C: snap(), c }); }); for (let i = 0; i < k; i++) { const c = Q[i], v = C.get(c) || 0; if (!v) { answer = false; bi = i; if (sm) T.push({ b: i, C: snap(), c, bad: true, pr: [...pr] }); break; } C.set(c, v - 1); if (sm) { const j = P.findIndex((e, z) => e === c && !used.has(z)); used.add(j); pr.push([j, i]); T.push({ b: i, C: snap(), c, pr: [...pr], left: v - 1 }); } }
    push(0, [`Cắt thành ${num(k)} mảnh, đổi chỗ, ra t?`, `Cut into ${numE(k)} piece${es(k)}, reorder, get t?`], [`Mỗi mảnh dài <b>${num(m)}</b> chữ. Chỉ được đổi thứ tự các mảnh, không sửa bên trong.`, `Each piece has <b>${numE(m)}</b> letter${es(m)}. Only their order may change, never their insides.`], {});
    push(0, answer ? ["Làm được", "It can be done"] : ["Không làm được", "It cannot be done"], answer ? ["Mỗi mảnh của s có chỗ trong t.", "Every piece of s has its place in t."] : [`t cần mảnh “${m > 12 ? Q[bi].slice(0, 11) + "…" : Q[bi]}” nhưng s không còn.`, `t needs a piece “${m > 12 ? Q[bi].slice(0, 11) + "…" : Q[bi]}” that s does not have.`], { pr: [...pr], bad: answer ? undefined : true, b: answer ? undefined : bi, full: true });
    push(1, ["Thử mọi thứ tự ghép?", "Try every order?"], ["Có <b>k!</b> thứ tự, quá nhiều.", "There are <b>k!</b> orders, far too many."], {});
    push(1, ["Chỉ đếm từng chữ cái?", "Just count letters?"], ["Không đủ: chữ cái luôn khớp, nhưng <b>các mảnh</b> có thể khác nhau.", "Not enough: the letters always match, but <b>the pieces</b> may differ."], {});
    push(2, ["Cắt cả t theo cùng độ dài", "Cut t the same way"], ["Đổi chỗ không đổi nội dung, nên hai bên phải có <b>cùng các mảnh, cùng số lần</b>.", "Reordering keeps the contents, so both sides must have <b>the same pieces, equally often</b>."], { full: true, lines: [0] });
    T.forEach((o) => push(2, o.a != null ? [`Mảnh của s: “${o.c}”`, `Piece of s: “${o.c}”`] : [`Mảnh của t: “${o.c}”`, `Piece of t: “${o.c}”`], o.a != null ? ["Đếm thêm một.", "Count one more."] : o.bad ? ["Trong kho <b>không còn</b> mảnh này. Dừng lại.", "The stock has <b>none left</b> of it. Stop."] : [`Lấy một mảnh trong kho, còn lại <b>${num(o.left)}</b>.`, `Take one from the stock, leaving <b>${numE(o.left)}</b>.`], { ...o, lines: o.a != null ? [1, 2] : o.bad ? [3, 4] : [3, 5] })); if (!sm) push(2, ["Đếm mảnh của s rồi trừ dần theo t", "Count the pieces of s, then use them up"], ["Thiếu mảnh nào là sai ngay.", "A missing piece means false at once."], { lines: [1, 2, 3, 4, 5] });
    end(answer ? ["Các mảnh khớp hết: <b>đúng</b>.", "All pieces match: <b>true</b>."] : ["Có mảnh không khớp: <b>sai</b>.", "Some piece does not match: <b>false</b>."], ["Mỗi chữ được đọc vài lần: <b>O(n)</b>.", "Each letter is read a few times: <b>O(n)</b>."], ["Được đổi thứ tự? So sánh <b>cái không đổi</b>: các mảnh và số lần xuất hiện.", "Order is free? Compare <b>what stays the same</b>: the pieces and how often they occur."], { pr: [...pr], bad: answer ? undefined : true, b: answer ? undefined : bi, full: true, lines: [answer ? 6 : 4] });
    return { answer, steps, s, t, k, m, id: sm ? id : [], sm };
  },

  draw(st, g, { s, t, k, m, id, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const co = ["g0", "g1", "g3", "g4"], lk = (w, i) => { const q = Math.floor(i / m), z = id.indexOf(w.slice(q * m, q * m + m)); return z < 0 ? "" : co[z % 4]; }, on = st.full || st.a != null || st.b != null, gap = 9, c = Math.min(32, (W - 60 - gap * (k - 1)) / s.length - 3), tot = s.length * (c + 3) + gap * (k - 1), X = (i) => W / 2 - tot / 2 + 12 + i * (c + 3) + Math.floor(i / m) * (on ? gap : gap / 9) + (on ? 0 : gap * (k - 1) / 2.25) + c / 2, y1 = y + 20, y2 = y + 112, ctr = (q) => (X(q * m) + X(q * m + m - 1)) / 2; g.text("ls", X(0) - c / 2 - 14, y1, "s", { size: 15, bold: true }); g.text("lt", X(0) - c / 2 - 14, y2, "t", { size: 15, bold: true });
    const row = (key, w, yy, cur, seen) => [...w].forEach((ch, i) => { const q = Math.floor(i / m), hit = q === cur; g.box(key + i, X(i), yy, c, 32, { t: ch, size: 16, bold: true, r: 5, ...look(!on ? "" : hit && key === "t" && st.bad ? "red!" : (st.full || q <= seen ? lk(w, i) : "") + (hit ? "!" : "")) }); }); (st.pr || []).forEach(([a, b]) => g.line("p" + b, ctr(a), y1 + 18, ctr(b), y2 - 18, { c: b === st.b ? "g2" : "soft", w: b === st.b ? 4 : 2.5 })); row("s", s, y1, st.a, st.a ?? k); row("t", t, y2, st.b, st.b ?? -1); y = y2 + 28;
    if (st.C) { note("n", ["kho mảnh, đếm số lần:", "stock of pieces, with counts:"], { size: 13 }); chips("z", st.C.map(([p, v]) => `${p}: ${v}`), (_, i) => (st.C[i][1] ? co[i % 4] : "-") + (st.C[i][0] === st.c ? "!" : ""), { size: 15 }); } }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
