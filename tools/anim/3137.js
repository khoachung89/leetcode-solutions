const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3137, Minimum Number of Operations to Make Word K-Periodic. An operation replaces one whole block by another, so every block that differs from the target costs exactly one. Keep the block that appears most often and overwrite the rest. Viewers play, pause, step or scrub, switch language, change speed and try random words cut into blocks of two or three letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcaabbcab", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leetcodeleet", 4] },
    ex1: { name: ["Mọi khối đã giống nhau", "All blocks already equal"], input: ["abcabcabc", 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(1, 3), P = arr(r(2, 3), () => arr(k, () => "abc"[r(0, 2)]).join("")); return [arr(r(2, k === 1 ? 9 : k === 2 ? 6 : 4), () => P[r(0, P.length - 1)]).join(""), k];
  },
  code: [
    ["cắt chuỗi thành các khối dài k", "cut the word into blocks of length k"],
    ["với mỗi khối b:   đếm[b] += 1", "for each block b:   count[b] += 1"],
    ["trả về số khối − số đếm lớn nhất", "return number of blocks − the largest count"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, m = n / k, sm = n <= 14, C = new Map(), T = []; let bs = null; for (let i = 0; i < m; i++) { const b = s.slice(i * k, i * k + k), c = (C.get(b) || 0) + 1; C.set(b, c); if (sm) T.push({ i, b, c, C: [...C] }); } let mx = 0; for (const [b, c] of C) if (c > mx) { mx = c; bs = b; } const answer = m - mx;
    push(0, [`Làm cho mọi khối ${num(k)} chữ giống nhau`, `Make all blocks of ${numE(k)} equal`], ["Mỗi thao tác <b>chép đè cả một khối</b> bằng một khối khác.", "An operation <b>overwrites one whole block</b> with a copy of another."], { ct: true });
    push(0, [`Ít nhất ${num(answer)} thao tác`, `At least ${numE(answer)} operation${es(answer)}`], answer ? [sm ? `Chép “${bs}” đè lên các khối đỏ.` : "Chép khối phổ biến nhất đè lên các khối khác.", sm ? `Copy “${bs}” over the red blocks.` : "Copy the most common block over the others."] : ["Mọi khối đã giống nhau.", "All blocks are equal already."], { ct: true, bs });
    push(1, ["Thử từng khối làm mẫu?", "Try each block as the target?"], ["So mọi khối với nhau tốn <b>O(m² · k)</b>.", "Comparing all blocks with each other costs <b>O(m² · k)</b>."], { ct: true });
    push(2, ["Khối nào khác mẫu thì tốn đúng 1", "A block that differs costs exactly 1"], ["Muốn sửa ít nhất thì <b>giữ lại nhiều nhất</b>: chọn khối xuất hiện nhiều lần nhất làm mẫu.", "To change the fewest, <b>keep the most</b>: the target is the most frequent block."], { ct: true, C: [], lines: [0] });
    T.forEach((t) => push(2, [`Khối ${t.i + 1} là “${t.b}”: ${num(t.c)} lần`, `Block ${t.i + 1} is “${t.b}”: ${numE(t.c)} time${es(t.c)}`], t.c > 1 ? ["Đã gặp rồi, <b>cộng 1</b>.", "Seen before, <b>plus 1</b>."] : ["Khối <b>mới</b>, bắt đầu từ 1.", "A <b>new</b> block, starting at 1."], { ...t, ct: true, lines: [1] })); if (!sm) push(2, ["Đếm các khối bằng bảng băm", "Count the blocks in a map"], ["Mỗi chữ được đọc một lần.", "Each letter is read once."], { lines: [0, 1] });
    push(2, [sm ? `“${bs}” nhiều nhất: ${num(mx)} lần` : `Nhiều nhất: ${num(mx)} lần`, sm ? `“${bs}” leads with ${numE(mx)}` : `The leader has ${numE(mx)}`], [`Các khối còn lại phải sửa: ${num(m)} − ${num(mx)} = <b>${num(answer)}</b>.`, `All others must change: ${numE(m)} − ${numE(mx)} = <b>${numE(answer)}</b>.`], { ct: true, bs, C: sm ? [...C] : null, lines: [2] });
    end([`Ít nhất <b>${num(answer)}</b> thao tác.`, `At least <b>${numE(answer)}</b> operation${es(answer)}.`], ["Mỗi chữ được đọc một lần: <b>O(n)</b>.", "Each letter is read once: <b>O(n)</b>."], ["Sửa ít nhất cũng là <b>giữ nhiều nhất</b>. Hãy đếm thứ phổ biến nhất.", "Changing the fewest means <b>keeping the most</b>. Count the most common one."], { ct: true, bs, C: sm ? [...C] : null, lines: [2] });
    return { answer, steps, s, k, n, m, sm };
  },

  draw(st, g, { s, k, n, m, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { const gg = 8, w = Math.min(38, (W - 6 - (m - 1) * gg) / n), tot = n * w + (m - 1) * gg, bl = (i) => Math.floor(i / k), wd = (b) => s.slice(b * k, b * k + k), kd = (b) => (st.bs ? (wd(b) === st.bs ? "g2!" : "red!") : st.i != null ? (b === st.i ? "g1!" : b < st.i ? (wd(b) === st.b ? "g1" : "g0") : "-") : "g0"); for (let i = 0; i < n; i++) g.box("s" + i, W / 2 - tot / 2 + (i + 0.5) * w + bl(i) * gg, y + 18, w - 1, 34, { t: s[i], size: w < 22 ? 14 : 17, bold: true, r: 5, ...look(kd(bl(i))) }); y += 44; if (st.C) { note("cn", ["số lần mỗi khối xuất hiện:", "how often each block appears:"], { size: 13 }); if (st.C.length) chips("c", st.C.map(([b, c]) => `${b}: ${c}`), (_, i) => (st.bs ? (st.C[i][0] === st.bs ? "g2!" : "") : st.C[i][0] === st.b ? "g1!" : "g0"), { size: 15 }); else y += 30; } }
    if (st.done) ans([`${answer} thao tác`, `${answer} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
