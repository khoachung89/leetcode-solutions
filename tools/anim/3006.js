const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3006, Find Beautiful Indices in the Given Array I. First list where a and b start, both in order. As the place of a moves right, starts of b that fell behind the window never return, so one pointer on the second list only moves forward. Viewers play, pause, step or scrub, switch language, change speed and try random short strings with two patterns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abxcabxxxabcxx", "ab", "c", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaaa", "aa", "a", 1] },
    ex1: { name: ["Không có b ở đâu cả", "Pattern b never appears"], input: ["abcab", "ab", "d", 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const f = (n) => arr(n, () => "ab"[r(0, 1)]).join(""); const s = arr(r(6, 13), () => "aabx"[r(0, 3)]).join(""); return [s, f(r(1, 2)), f(r(1, 2)), r(1, 3)];
  },
  code: [
    ["A = các chỗ a bắt đầu,     B = các chỗ b bắt đầu          (đều tăng dần)", "A = starts of a,     B = starts of b          (both increasing)"],
    ["p = 0", "p = 0"],
    ["với mỗi i trong A:", "for each i in A:"],
    ["    chừng nào B[p] < i − k:   p += 1          (quá xa bên trái, mãi mãi)", "    while B[p] < i − k:   p += 1          (too far left, forever)"],
    ["    B[p] ≤ i + k:   nhận i", "    B[p] ≤ i + k:   keep i"],
    ["trả về các i đã nhận", "return the kept i"],
  ],

  record([s, a, b, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const oc = (p) => { const L = []; for (let i = s.indexOf(p); i >= 0; i = s.indexOf(p, i + 1)) L.push(i); return L; }, n = s.length, sm = n <= 16, X = oc(a), Z = oc(b), answer = [], T = []; let p = 0; for (const i of X) { const f = p; while (p < Z.length && Z[p] < i - k) p++; const ok = p < Z.length && Z[p] <= i + k; if (ok) answer.push(i); if (sm) T.push({ i, p, f, ok, R: [...answer] }); }
    push(0, [`"${a}" có "${b}" ở gần`, `"${a}" with "${b}" nearby`], [`Tìm mọi chỗ <b>${a}</b> bắt đầu mà có chỗ <b>${b}</b> bắt đầu cách không quá <b>${num(k)}</b>.`, `Find each start of <b>${a}</b> with a start of <b>${b}</b> at most <b>${numE(k)}</b> away.`], {});
    push(0, [`Có ${num(answer.length)} vị trí`, `There ${answer.length === 1 ? "is" : "are"} ${numE(answer.length)}`], answer.length ? [`Đó là <b>${answer.length > 8 ? answer.slice(0, 8).join(", ") + ", …" : answer.join(", ")}</b>.`, `Namely <b>${answer.length > 8 ? answer.slice(0, 8).join(", ") + ", …" : answer.join(", ")}</b>.`] : ["Đáp án rỗng.", "The answer is empty."], { R: answer, fin: true });
    push(1, ["Ở mỗi chỗ, dò cả khoảng quanh nó?", "Scan the window around each start?"], [`Mỗi chỗ dò <b>2k + 1</b> vị trí: k lớn thì quá chậm.`, "Each one scans <b>2k + 1</b> places: too slow for a large k."], {});
    push(2, ["Liệt kê hai danh sách trước", "List both kinds of starts first"], [`"${a}" có <b>${num(X.length)}</b> chỗ, "${b}" có <b>${num(Z.length)}</b> chỗ, cả hai đã tăng dần.`, `"${a}" starts at <b>${numE(X.length)}</b> place${es(X.length)}, "${b}" at <b>${numE(Z.length)}</b>, both in order.`], { AB: true, lines: [0, 1] });
    T.forEach((t) => { const mv = t.p - t.f, q = Z[t.p]; push(2, [`a ở ${t.i}: cần b trong ${Math.max(0, t.i - k)}..${Math.min(n - 1, t.i + k)}`, `a at ${t.i}: need b in ${Math.max(0, t.i - k)}..${Math.min(n - 1, t.i + k)}`], [`${mv ? `Bỏ ${mv} chỗ đã quá xa bên trái. ` : ""}${t.ok ? `b ở <b>${q}</b> đủ gần: <b>nhận</b>.` : q == null ? "Không còn b nào." : `b kế tiếp ở <b>${q}</b>, quá xa.`}`, `${mv ? `Drop ${mv} start${es(mv)} too far left. ` : ""}${t.ok ? `b at <b>${q}</b> is near: <b>keep</b>.` : q == null ? "No b is left." : `The next b is at <b>${q}</b>, too far.`}`], { AB: true, ...t, on: true, lines: t.ok ? [2, 3, 4] : [2, 3] }); }); if (!sm) push(2, ["Hai con trỏ đi một chiều", "Two pointers, one direction"], ["Con trỏ ở danh sách b không bao giờ lùi.", "The pointer on the b list never goes back."], { lines: [2, 3, 4] });
    end([`Có <b>${num(answer.length)}</b> vị trí.`, `There ${answer.length === 1 ? "is" : "are"} <b>${numE(answer.length)}</b> place${es(answer.length)}.`], ["Tìm mẫu bằng KMP, rồi hai con trỏ: <b>O(n)</b>.", "KMP for the patterns, then two pointers: <b>O(n)</b>."], ["Hai danh sách <b>đã xếp</b>, cửa sổ chỉ đi tới: dùng hai con trỏ.", "Two <b>sorted</b> lists and a window that only advances: two pointers."], { R: answer, fin: true, lines: [5] });
    return { answer, steps, s, a, b, k, sm, n, X, Z, answer };
  },

  draw(st, g, { s, a, b, k, sm, n, X, Z, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const f = (i) => (st.on ? (i >= st.i && i < st.i + a.length ? "g0!" : i >= st.i - k && i <= st.i + k ? "g4" : "-") : st.fin ? (answer.some((x) => i >= x && i < x + a.length) ? "g2!" : "") : ""); cells("a", [...s], (_, i) => f(i), { max: 40 }); if (st.AB) { const row = (key, L, look1) => { table(key, [Array.from({ length: n }, (_, i) => (L.includes(i) ? "●" : ""))], (v, _, i) => (v ? look1(i) : "-"), { max: Math.min(40, (W - 14) / n), h: 24, size: 12 }); }; note("an", [`"${a}" bắt đầu ở:`, `"${a}" starts at:`], { size: 13 }); row("x", X, (i) => (st.on ? (i === st.i ? "g0!" : i < st.i ? "g0-" : "g0") : "g0")); note("qn", [`"${b}" bắt đầu ở:`, `"${b}" starts at:`], { size: 13 }); row("q", Z, (i) => (st.on ? (i < st.i - k ? "red-" : i <= st.i + k ? "g2!" : "g1") : "g1")); } if (st.on) { note("rn", ["đã nhận:", "kept:"], { size: 13 }); chips("r", st.R.length ? st.R : [["chưa có", "none"]], (v) => (st.R.length ? (st.ok && v === st.i ? "g2!" : "g2") : "soft"), { size: 14 }); } chips("z", [`a = ${a}`, `b = ${b}`, `k = ${k}`], () => "soft", { size: 13 }); }
    if (st.done) ans(answer.length > 7 ? [`${answer.length} vị trí`, `${answer.length} places`] : `[${answer.join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
