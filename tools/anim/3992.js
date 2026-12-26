const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3992, Rearrange String to Avoid Character Pair. Only the order between the two special letters matters. Put every y first, then the other letters, then every x, and no x can stand before a y. Viewers play, pause, step or scrub, switch language, change speed and try random short strings with two chosen letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcac", "a", "c"] },
    ex1: { name: ["Xen kẽ hết", "All mixed up"], input: ["xyxyxy", "x", "y"] },
    ex2: { name: ["Thiếu một chữ", "One letter is missing"], input: ["axe", "o", "x"] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const s = arr(r(4, 8), () => "abcde"[r(0, 4)]).join(""), x = r(0, 4), y = (x + r(1, 4)) % 5; return [s, "abcde"[x], "abcde"[y]];
  },
  code: [
    "ys = y * s.count(y)",
    "xs = x * s.count(x)",
    "middle = \"\".join(c for c in s if c not in (x, y))",
    "return ys + middle + xs",
  ],

  record([s, x, y]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, kind = [...s].map((c) => (c === y ? 0 : c === x ? 2 : 1)), ord = [0, 1, 2].flatMap((k) => kind.map((v, i) => (v === k ? i : -1)).filter((i) => i >= 0)), answer = ord.map((i) => s[i]).join(""), cnt = [0, 1, 2].map((k) => kind.filter((v) => v === k).length);
    const bads = (t) => { let c = 0; for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) if (t[i] === x && t[j] === y) c++; return c; };
    if (bads(answer) || [...answer].sort().join("") !== [...s].sort().join("")) throw new Error("the answer breaks the rule or loses a letter");
    let nb = ""; for (let i = 0; i < n; i++) if (s[i] === x && s[i + 1] === y) { nb += y + x; i++; } else nb += s[i];
    const w0 = bads(s), w1 = bads(nb), bi = nb.indexOf(x), bj = nb.lastIndexOf(y);
    push(0, [`Mọi chữ ${y} phải đứng trước mọi chữ ${x}`, `Every ${y} must come before every ${x}`], [`Xếp lại các chữ của <b>${s}</b>. Cách nào thỏa điều kiện cũng được nhận.`, `Rearrange the letters of <b>${s}</b>. Any arrangement that keeps the rule is accepted.`], { k: 0 });
    push(0, [`Một đáp án: ${answer}`, `One answer: ${answer}`], [`Không còn chữ ${x} nào đứng trước chữ ${y}.`, `No ${x} stands before any ${y} now.`], { k: 0, show: 1 });
    push(1, [`Chỉ đổi chỗ những cặp "${x}${y}" liền nhau?`, `Just swap neighbouring "${x}${y}" pairs?`], w1 ? [`Được <b>${nb}</b>, vẫn còn ${x} đứng trước ${y}. Điều kiện nói về <b>mọi cặp</b>, kể cả cách xa nhau.`, `That gives <b>${nb}</b>, still with ${x} before ${y}. The rule is about <b>every pair</b>, even far apart.`] : w0 ? [`Lần này đủ: <b>${nb}</b>. Nhưng ${x} và ${y} đứng cách nhau thì cách này bỏ sót.`, `Enough this time: <b>${nb}</b>. But it misses an ${x} and a ${y} that stand apart.`] : [`Chuỗi này vốn không có ${x} nào trước ${y}, nên không cần làm gì. Khi hai chữ đứng cách nhau thì cách này bỏ sót.`, `This string has no ${x} before ${y} at all, so there is nothing to do. When the two stand apart, this misses them.`], { k: 0, trap: 1 });
    push(1, [`Dồn ${y} lên đầu, ${x} xuống cuối`, `All ${y} to the front, all ${x} to the back`], ["Các chữ khác không bị ràng buộc, để ở giữa. Chia chữ vào <b>ba khay</b> rồi nối lại.", "The other letters are free, so they go in the middle. Sort the letters into <b>three trays</b>, then join them."], { k: 0, bins: 1 });
    [...s].forEach((c, i) => push(2, [`Chữ ${c}: vào khay ${["đầu", "giữa", "cuối"][kind[i]]}`, `Letter ${c}: into the ${["front", "middle", "back"][kind[i]]} tray`], [kind[i] === 1 ? `Không phải ${y}, cũng không phải ${x}.` : `Đây là chữ ${c}, phải đứng ${kind[i] ? "sau" : "trước"} mọi chữ ${kind[i] ? y : x}.`, kind[i] === 1 ? `It is neither ${y} nor ${x}.` : `This is ${c}, which must come ${kind[i] ? "after" : "before"} every ${kind[i] ? y : x}.`], { k: i + 1, bins: 1, now: 1, lines: [[0], [2], [1]][kind[i]] }));
    push(2, ["Nối ba khay lại", "Join the three trays"], [`${cnt[0]} chữ ${y}, rồi ${cnt[1]} chữ khác, rồi ${cnt[2]} chữ ${x}: <b>${answer}</b>.`, `${cnt[0]} × ${y}, then ${cnt[1]} other${es(cnt[1])}, then ${cnt[2]} × ${x}: <b>${answer}</b>.`], { k: n, join: 1, lines: [3] });
    end([`Một cách xếp hợp lệ: <b>${answer}</b>.`, `One valid arrangement: <b>${answer}</b>.`], ["Đi qua chuỗi vài lần: <b>O(n)</b>. Không thử hoán vị nào.", "A few passes over the string: <b>O(n)</b>. No arrangements are tried."], ["Xem điều kiện <b>ràng buộc những gì</b>. Chỉ hai chữ bị ràng buộc thì đẩy chúng ra hai đầu, phần còn lại để đâu cũng được.", "See <b>what the rule really ties down</b>. If only two letters are tied, push them to the two ends; the rest can go anywhere."], { k: n, join: 1, lines: [3] });
    return { answer, steps, s, x, y0: y, n, kind, ord, nb, bi, bj, w1 };
  },

  draw(st, g, { s, x, y0, n, kind, ord, nb, bi, bj, w1, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const col = (k) => ["g2", "g0", "g1"][k];
    const R = cells("a", [...s], (v, i) => (i < st.k && !st.join ? "line-" : col(kind[i]) + (st.now && 0 ? "#" : "")), { idx: false, h: 40, max: 48 });
    if (st.show || st.trap) {
      g.line("ar", W / 2, y + 2, W / 2, y + 26, { c: st.trap && w1 ? "red" : "g2", w: 3, arrow: true }); y += 34;
      const t = st.show ? answer : nb, Q = cells("z", [...t], (v, i) => (st.trap ? (w1 && (i === bi || i === bj) ? "red#" : col(v === y0 ? 0 : v === x ? 2 : 1)) : col(v === y0 ? 0 : v === x ? 2 : 1) + "#"), { idx: false, h: 40, max: 48 });
    }
    if (st.bins) {
      const tw = (W - 16) / 3, tx = (k) => 8 + tw * (k + .5), ty = y + 62; y += 8;
      [y0, ["chữ khác", "others"], x].forEach((v, k) => { g.text("h" + k, tx(k), y + 6, k === 1 ? v : [`mọi chữ ${v}`, `every ${v}`], { size: 14, bold: true, c: col(k) }); g.box("tray" + k, tx(k), ty, tw - 8, 64, { c: col(k), fill: "pane", r: 9, layer: 0 }); });
      for (let k = 0; k < 3; k++) { const all = kind.map((v, i) => (v === k ? i : -1)).filter((i) => i >= 0), per = 3, p = Math.min(30, (tw - 14) / per), two = all.length > 3; all.forEach((i, t) => { if (i >= st.k) return; const row = Math.floor(t / per), inRow = Math.min(per, all.length - row * per), rows = Math.ceil(all.length / per), h = rows > 2 ? 18 : 27; g.box("m" + i, tx(k) + (t % per - (inRow - 1) / 2) * p, ty + (row - (rows - 1) / 2) * (h + 2), p - 3, h, { t: s[i], size: Math.min(17, h * .8), bold: true, r: 5, c: col(k), fill: "solid", from: [R.X(i), R.y], on: st.now && i === st.k - 1 }); }); }
      y = ty + 42;
    }
    if (st.join) { g.line("ar", W / 2, y + 2, W / 2, y + 26, { c: "g2", w: 3, arrow: true }); y += 34; const p = Math.min(48, (W - 14) / n); ord.forEach((i, t) => g.box("m" + i, W / 2 + (t - (n - 1) / 2) * p, y + 22, p - 5, 40, { t: s[i], size: 18, bold: true, r: 7, c: col(kind[i]), fill: "solid" })); y += 54; }
    if (!st.bins) chips("lg", [[`chữ ${y0}`, `letter ${y0}`], ["chữ khác", "others"], [`chữ ${x}`, `letter ${x}`]], (v, i) => col(i), { h: 24, size: 13.5 });
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
