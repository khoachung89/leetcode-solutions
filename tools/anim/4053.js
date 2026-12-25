const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4053, Minimum Operations to Make Every Element Palindromic. Adding or subtracting 2 never changes parity, so each number can only reach palindromes of its own parity. Palindromes are rare: list them once, and look up the nearest one on each side. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 16, 27, 95, 130]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[9, 10, 11, 10]] },
    ex1: { name: ["Phải đi xa", "A long way"], input: [[100, 999, 20]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 5), () => r(1, 250))];
  },
  code: [
    ["liệt kê mọi số đối xứng, chia thành danh sách chẵn và lẻ", "list all palindromes, split into even and odd"],
    ["với mỗi số x:", "for each number x:"],
    ["    P = danh sách cùng chẵn lẻ với x", "    P = the list with x's parity"],
    ["    dưới, trên = hai số trong P sát x nhất         # tìm nhị phân", "    below, above = the two members of P next to x         # binary search"],
    ["    tổng += min(x − dưới, trên − x) / 2", "    total += min(x − below, above − x) / 2"],
    ["return tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const dg = String(Math.max(...A)).length + 1, box = (PROBLEM.pals ||= {}); if (!box[dg]) { const e = [], o = []; for (let L = 1; L <= dg; L++) { const h = (L + 1) >> 1; for (let v = 10 ** (h - 1); v < 10 ** h; v++) { const s = String(v), p = +(s + [...s].reverse().join("").slice(L % 2)); (p % 2 ? o : e).push(p); } } box[dg] = [e, o]; }
    let answer = 0; const log = A.map((x) => { const P = box[dg][x % 2]; let a = 0, b = P.length; while (a < b) { const m = (a + b) >> 1; if (P[m] >= x) b = m; else a = m + 1; } const up = P[a], dn = a ? P[a - 1] : null, to = dn !== null && x - dn < up - x ? dn : up, c = Math.abs(x - to) / 2; answer += c; return { x, up, dn, to, c, tot: answer, near: P.slice(Math.max(0, a - 3), a + 3) }; });
    const all = [...box[dg][0], ...box[dg][1]], q = log.find((l) => all.some((p) => Math.abs(p - l.x) < Math.abs(l.to - l.x))), qp = q && all.reduce((a, b) => (Math.abs(b - q.x) < Math.abs(a - q.x) ? b : a));
    push(0, ["Cộng 2 hoặc trừ 2", "Add 2 or subtract 2"], ["Mỗi thao tác cộng hoặc trừ <b>2</b> vào một số. Muốn mọi số đều <b>đọc xuôi ngược như nhau</b>, như 7, 22, 131.", "Each operation adds or subtracts <b>2</b>. Every number must become a <b>palindrome</b>, such as 7, 22, 131."], {});
    push(0, ["Tốn ít nhất bao nhiêu?", "What is the least number?"], [`Tổng cộng <b>${num(answer)}</b> thao tác.`, `<b>${numE(answer)}</b> operation${es(answer)} in total.`], { all: true });
    push(1, ["Chọn số đối xứng gần nhất?", "Take the nearest palindrome?"], q ? [`Gần ${num(q.x)} nhất là ${num(qp)}, nhưng một số chẵn, một số lẻ: cộng trừ 2 <b>không bao giờ tới</b>. Phải đi tới ${num(q.to)}.`, `The nearest to ${numE(q.x)} is ${numE(qp)}, but one is even and one odd: steps of 2 <b>never get there</b>. It must go to ${numE(q.to)}.`] : ["Chưa chắc tới được: cộng trừ 2 <b>không đổi tính chẵn lẻ</b>.", "It may be out of reach: steps of 2 <b>never change parity</b>."], {});
    push(1, ["Dò từng bước 2?", "Walk in steps of 2?"], ["Từ một tỉ, số đối xứng chẵn gần nhất cách hơn <b>100 triệu</b>. Dò như vậy quá lâu.", "From one billion the nearest even palindrome is over <b>100 million</b> away. Walking takes too long."], {});
    push(2, ["Số đối xứng rất hiếm", "Palindromes are rare"], ["Chỉ cần viết nửa đầu rồi lật lại. Tới 10 chữ số chỉ có khoảng <b>200.000</b> số, chia sẵn thành chẵn và lẻ.", "Write the first half and mirror it. Up to 10 digits there are only about <b>200,000</b>, split into even and odd."], { lines: [0] });
    log.slice(0, 12).forEach((l, i) => push(2, l.c ? [`${num(l.x)} → ${num(l.to)}: ${num(l.c)} thao tác`, `${numE(l.x)} → ${numE(l.to)}: ${numE(l.c)} operation${es(l.c)}`] : [`${num(l.x)} đã đối xứng`, `${numE(l.x)} is a palindrome already`], l.c ? [`Số ${l.x % 2 ? "lẻ" : "chẵn"} gần nhất: ${l.dn === null ? "không có ở dưới" : `${num(l.dn)} (cách ${num(l.x - l.dn)})`}, ${num(l.up)} (cách ${num(l.up - l.x)}). Tổng ${num(l.tot)}.`, `Nearest ${l.x % 2 ? "odd" : "even"} ones: ${l.dn === null ? "none below" : `${numE(l.dn)} (${numE(l.x - l.dn)} away)`}, ${numE(l.up)} (${numE(l.up - l.x)} away). Total ${numE(l.tot)}.`] : [`Không tốn gì. Tổng ${num(l.tot)}.`, `Nothing to pay. Total ${numE(l.tot)}.`], { i, lines: [1, 2, 3, 4] }));
    end([`${log.length < 12 ? log.map((l) => num(l.c)).join(" + ") + " = " : ""}<b>${num(answer)}</b>.`, `${log.length < 12 ? log.map((l) => numE(l.c)).join(" + ") + " = " : ""}<b>${numE(answer)}</b>.`], ["Liệt kê một lần 200.000 số, rồi mỗi phần tử một lần tìm nhị phân.", "List 200,000 numbers once, then one binary search per element."], ["Tìm <b>điều không đổi</b> (chẵn lẻ) trước. Và nếu các đích đến hiếm, cứ liệt kê hết.", "Look for <b>what cannot change</b> (parity) first. And when targets are rare, list them all."], { all: true, lines: [5] });
    return { answer, steps, A, log };
  },

  draw(st, g, { A, log, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const l = st.i !== undefined && log[st.i], k = st.all ? A.length : l ? st.i + 1 : 0; note("cap", ["các số ban đầu", "the numbers"]); cells("a", A, (v, i) => (i === st.i ? "g0!" : i < k ? "" : k ? "-" : ""), { idx: false, max: 62 });
    note("bn", ["thành số đối xứng", "become palindromes"]); cells("b", log.map((q, i) => (i < k ? q.to : "")), (v, i) => (i < k ? "g2" + (i === st.i ? "!" : "") : "-"), { idx: false, max: 62 }); cells("c", log.map((q, i) => (i < k ? `${q.c}` : "")), (v, i) => (i < k ? "g1" : "-"), { idx: false, max: 62, h: 28, size: 15 }); note("cn", ["số thao tác", "operations"]);
    if (l) { note("ln", [l.x % 2 ? "các số đối xứng lẻ quanh đó" : "các số đối xứng chẵn quanh đó", l.x % 2 ? "odd palindromes nearby" : "even palindromes nearby"]); chips("l", l.near, (v) => (v === l.to ? "g2!" : v === l.up || v === l.dn ? "g0" : ""), { size: 14 }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
