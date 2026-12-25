const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2961, Double Modular Exponentiation. Taking the remainder after every multiplication keeps numbers small, and squaring reaches x, x², x⁴, x⁸ in a few steps. The binary digits of the exponent say which of them to multiply. Do that twice per row. Viewers play, pause, step or scrub, switch language, change speed and try random a few rows of four numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 13, 5, 7], [7, 6, 3, 9], [5, 9, 1, 10]], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 3, 3, 10], [3, 3, 3, 1], [6, 1, 1, 4]], 2] },
    ex1: { name: ["Không bộ nào khớp", "No row matches"], input: [[[39, 3, 1000, 1000]], 17] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 3), () => [r(1, 20), r(1, 20), r(1, 12), r(1, 12)]), r(0, 5)];
  },
  code: [
    ["mũ(x, e, m):   kq = 1 mod m", "power(x, e, m):   res = 1 mod m"],
    ["    với mỗi chữ số nhị phân của e, từ phải sang:", "    for each binary digit of e, from the right:"],
    ["        chữ số là 1:   kq = kq × x mod m", "        the digit is 1:   res = res × x mod m"],
    ["        x = x × x mod m          (x¹, x², x⁴, x⁸, ...)", "        x = x × x mod m          (x¹, x², x⁴, x⁸, ...)"],
    ["với mỗi bộ [a, b, c, m]:", "for each row [a, b, c, m]:"],
    ["    mũ(mũ(a, b, 10), c, m) = đích:   nhận chỉ số của bộ", "    power(power(a, b, 10), c, m) = target:   keep its index"],
  ],

  record([V, G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = [], T = [], pw = (x, e, m) => { const C = []; let k = 1 % m, q = x % m, u = e, p = 1; while (u) { const b = u % 2; if (b) k = k * q % m; C.push([p, b, q]); q = q * q % m; u = (u - b) / 2; p *= 2; } return [k, C]; }, sm = V.length <= 5; V.forEach(([a, b, c, m], i) => { const [p, C1] = pw(a, b, 10), [q, C2] = pw(p, c, m), ok = q === G; if (ok) answer.push(i); if (i < 5) { T.push({ i, s: 1, x: a, e: b, m: 10, C: C1, v: p, R: answer.slice(0, ok ? -1 : undefined) }); T.push({ i, s: 2, x: p, e: c, m, C: C2, v: q, ok, R: [...answer] }); } });
    push(0, ["Tính ((aᵇ mod 10)ᶜ) mod m", "Compute ((aᵇ mod 10)ᶜ) mod m"], [`Với mỗi bộ [a, b, c, m]. Nhận những bộ cho ra đúng <b>${num(G)}</b>.`, `For each row [a, b, c, m]. Keep the rows that give exactly <b>${numE(G)}</b>.`], {});
    push(0, answer.length ? [`Có ${num(answer.length)} bộ khớp`, `${numE(answer.length)} row${answer.length === 1 ? " matches" : "s match"}`] : ["Không bộ nào khớp", "No row matches"], answer.length ? [`Chỉ số <b>${answer.length > 8 ? answer.slice(0, 8).join(", ") + ", …" : answer.join(", ")}</b>.`, `Index <b>${answer.length > 8 ? answer.slice(0, 8).join(", ") + ", …" : answer.join(", ")}</b>.`] : ["Đáp án rỗng.", "The answer is empty."], { R: answer, fin: true });
    push(1, ["Tính thẳng aᵇ rồi lấy dư?", "Compute aᵇ, then the remainder?"], ["1000 mũ 1000 có <b>3.001 chữ số</b>: tràn số ngay.", "1000 to the 1000 has <b>3,001 digits</b>: it overflows at once."], {});
    push(2, ["Lấy dư sau mỗi phép nhân", "Take the remainder after each product"], ["Kết quả không đổi, mà số luôn nhỏ. Bình phương liên tiếp cho x¹, x², x⁴, x⁸, ...", "The result is the same but numbers stay small. Repeated squaring gives x¹, x², x⁴, x⁸, ..."], { R: [], lines: [0, 1, 3] });
    T.forEach((t) => { const U = t.C.filter((q) => q[1]); push(2, [`Bộ ${t.i}: ${t.x} mũ ${t.e} mod ${t.m} = ${t.v}`, `Row ${t.i}: ${t.x} to the ${t.e} mod ${t.m} = ${t.v}`], [`${t.e} = ${U.map((q) => q[0]).join(" + ")}, nhân ${U.length > 1 ? "các cột" : "cột"} ấy${t.s === 2 ? (t.ok ? `. Đúng ${G}: <b>nhận</b>.` : `. Khác ${G}: <b>bỏ</b>.`) : "."}`, `${t.e} = ${U.map((q) => q[0]).join(" + ")}, so multiply ${U.length > 1 ? "those columns" : "that column"}${t.s === 2 ? (t.ok ? `. It is ${G}: <b>keep</b>.` : `. Not ${G}: <b>skip</b>.`) : "."}`], { ...t, on: true, lines: t.s === 1 ? [0, 1, 2, 3, 4] : [0, 1, 2, 3, 5] }); });
    end(answer.length ? [`Các chỉ số: <b>${answer.length > 8 ? answer.slice(0, 8).join(", ") + ", …" : answer.join(", ")}</b>.`, `The indices: <b>${answer.length > 8 ? answer.slice(0, 8).join(", ") + ", …" : answer.join(", ")}</b>.`] : ["Danh sách <b>rỗng</b>.", "An <b>empty</b> list."], ["Mỗi lũy thừa chỉ vài phép nhân: <b>O(log b + log c)</b> một bộ.", "Each power takes few products: <b>O(log b + log c)</b> per row."], ["Lũy thừa lớn có lấy dư? <b>Bình phương và nhân</b>, lấy dư từng bước.", "A huge power under a modulus? <b>Square and multiply</b>, reducing each time."], { R: answer, fin: true, lines: [5] });
    return { answer, steps, V, G, sm, answer };
  },

  draw(st, g, { V, G, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", [`(${V.length} bộ, chỉ vẽ vài bộ đầu)`, `(${V.length} rows, only the first are drawn)`], { size: 13 }); const Q = V.slice(0, 5); table("v", Q, (_, i, j) => (st.on ? (i === st.i ? ((st.s === 1 ? j < 2 : j > 1) ? "g1!" : "g1") : i < st.i ? (st.R.includes(i) ? "g2" : "-") : "") : st.fin ? (answer.includes(i) ? "g2!" : "-") : ""), { top: ["a", "b", "c", "m"], side: Q.map((_, i) => i), sw: 20, max: 58, h: 30, size: 15 });
    if (st.on) { note("en", [`${st.x} mũ ${st.e}, lấy dư cho ${st.m} (cột: số mũ 1, 2, 4, ...)`, `${st.x} to the ${st.e}, modulo ${st.m} (columns: exponents 1, 2, 4, ...)`], { size: 13 }); table("p", [st.C.map((q) => q[1]), st.C.map((q) => q[2])], (_, i, j) => (st.C[j][1] ? (i ? "g0!" : "g0") : "-"), { top: st.C.map((q) => q[0]), side: [["chữ số", "digit"], ["lũy thừa", "power"]], sw: 60, max: 42, h: 29, size: 14 }); chips("k", [[`tích = ${st.v}`, `product = ${st.v}`]], () => (st.s === 1 ? "g3" : st.ok ? "g2!" : "red"), { size: 15 }); }
    chips("z", [[`đích: ${G}`, `target: ${G}`], ...(st.R && (st.on || st.fin) ? [[`nhận: ${st.R.length ? st.R.slice(0, 6).join(", ") : "chưa có"}`, `kept: ${st.R.length ? st.R.slice(0, 6).join(", ") : "none"}`]] : [])], (_, i) => (i ? "g4" : "soft"), { size: 13 });
    if (st.done) ans(answer.length > 6 ? [`${answer.length} bộ`, `${answer.length} rows`] : `[${answer.join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
