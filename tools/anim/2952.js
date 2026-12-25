const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2952, Minimum Number of Coins to be Added. Remember one number: every amount from 1 to reach can be paid. A coin up to reach + 1 extends it without a hole; otherwise reach + 1 is missing, and the best coin to add is exactly that one. Viewers play, pause, step or scrub, switch language, change speed and try random a few coins and a small target.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 2, 3], 20] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 10], 19] },
    ex1: { name: ["Đủ sẵn rồi", "Already enough"], input: [[1, 2, 4, 8], 15] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const t = r(5, 24); return [arr(r(1, 5), () => r(1, Math.min(t, 12))), t];
  },
  code: [
    ["xếp các đồng xu tăng dần,     tới = 0          (trả được mọi số từ 1 đến \"tới\")", "sort the coins,     reach = 0          (every amount from 1 to reach can be paid)"],
    ["chừng nào tới < đích:", "while reach < target:"],
    ["    có đồng c kế tiếp ≤ tới + 1:   tới += c", "    the next coin c is ≤ reach + 1:   reach += c"],
    ["    không có:   thêm đồng mệnh giá tới + 1,   thêm += 1,   tới = 2 × tới + 1", "    otherwise:   add a coin of value reach + 1,   added += 1,   reach = 2 × reach + 1"],
    ["trả về thêm", "return added"],
  ],

  record([C, G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...C].sort((a, b) => a - b), n = S.length, sm = G <= 26 && n <= 10, T = []; let q = 0, i = 0, answer = 0; const U = []; while (q < G) { const f = q; if (i < n && S[i] <= q + 1) { q += S[i]; U.push([S[i], false]); if (T.length < 14) T.push({ c: S[i], f, q, U: U.map((z) => [...z]), a: answer, i }); i++; } else { const c = q + 1; answer++; q += c; U.push([c, true]); if (T.length < 14) T.push({ c, add: true, nx: i < n ? S[i] : null, f, q, U: U.map((z) => [...z]), a: answer, i }); } }
    const AD = U.filter((z) => z[1]).map((z) => z[0]);
    push(0, [`Trả được mọi số từ 1 đến ${num(G)}`, `Pay every amount from 1 to ${numE(G)}`], ["Dùng một nhóm đồng xu trong túi. Thêm <b>ít đồng xu nhất</b>, mệnh giá tùy chọn.", "Use some of the coins in the bag. Add <b>as few coins</b> as possible, of any value."], {});
    push(0, [`Thêm ít nhất ${num(answer)} đồng`, `Add at least ${numE(answer)} coin${es(answer)}`], answer ? [`Mệnh giá <b>${AD.length > 8 ? AD.slice(0, 8).map((v) => num(v)).join(", ") + ", …" : AD.map((v) => num(v)).join(", ")}</b>.`, `Of value <b>${AD.length > 8 ? AD.slice(0, 8).map((v) => numE(v)).join(", ") + ", …" : AD.map((v) => numE(v)).join(", ")}</b>.`] : ["Các đồng xu có sẵn đã đủ.", "The coins at hand are enough."], { U: U.length <= 14 ? U : null });
    push(1, ["Ghi lại mọi tổng trả được?", "Track every payable sum?"], ["Rồi thử thêm từng mệnh giá: <b>quá nhiều</b> khả năng.", "Then try each added value: <b>far too many</b> options."], {});
    push(2, ["Chỉ nhớ một số: tới đâu", "Keep one number: how far"], [`Mọi số từ 1 đến <b>tới</b> đều trả được. Đồng c ≤ tới + 1 nối dài đoạn ấy mà <b>không để lỗ</b>.`, `Every amount from 1 to <b>reach</b> is payable. A coin c ≤ reach + 1 extends that range <b>without a hole</b>.`], { q: 0, f: 0, lines: [0] });
    T.forEach((t) => push(2, t.add ? [`Thiếu số ${num(t.f + 1)}: thêm đồng ${num(t.c)}`, `${numE(t.f + 1)} is missing: add a ${numE(t.c)}`] : [`Dùng đồng ${num(t.c)}: tới ${num(t.q)}`, `Use the ${numE(t.c)}: reach ${numE(t.q)}`], t.add ? [`${t.nx == null ? "Hết xu có sẵn." : `Đồng kế tiếp ${num(t.nx)} lớn quá.`} Đồng ${num(t.c)} kéo xa nhất: <b>tới ${num(t.q)}</b>.`, `${t.nx == null ? "No coins are left." : `The next coin, ${numE(t.nx)}, is too large.`} A ${numE(t.c)} stretches the farthest: <b>reach ${numE(t.q)}</b>.`] : [`${num(t.c)} ≤ ${num(t.f)} + 1, nên các tổng mới <b>nối liền</b> đoạn cũ.`, `${numE(t.c)} ≤ ${numE(t.f)} + 1, so the new sums <b>join on</b> without a gap.`], { ...t, on: true, lines: t.add ? [1, 3] : [1, 2] }));
    end([`Thêm ít nhất <b>${num(answer)}</b> đồng xu.`, `Add at least <b>${numE(answer)}</b> coin${es(answer)}.`], ["Sắp xếp, rồi mỗi lần thêm gấp đôi tầm với: <b>O(n log n)</b>.", "Sort; each added coin doubles the reach: <b>O(n log n)</b>."], ["Thay cả <b>tập tổng</b> bằng một con số: đoạn liền từ 1 đến đâu.", "Replace a whole <b>set of sums</b> by one number: how far the unbroken range goes."], { U: U.length <= 14 ? U : null, q, f: q, lines: [4] });
    return { answer, steps, C, G, S, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { C, G, S, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const hv = C.length <= 10; if (hv) { note("cn", st.part >= 2 ? ["đồng xu có sẵn, đã xếp:", "coins at hand, sorted:"] : ["đồng xu có sẵn:", "coins at hand:"], { size: 13 }); chips("c", st.part >= 2 ? S : C, (_, i) => (st.on ? (i < st.i ? "g0" : i === st.i && !st.add ? "g1!" : "") : ""), { size: 15, min: 34 }); }
    if (st.U && st.U.length) { note("un", ["đã dùng (xanh lá: đồng thêm vào):", "used (green: added coins):"], { size: 13 }); chips("u", st.U.map((z) => z[0]), (_, i) => (st.U[i][1] ? "g2!" : "g0"), { size: 14, min: 32 }); }
    if (st.q != null && sm) { note("rn", ["các số trả được:", "payable amounts:"], { size: 13 }); const per = G > 13 ? Math.ceil(G / 2) : G; table("r", Array.from({ length: Math.ceil(G / per) }, (_, q) => Array.from({ length: per }, (_, j) => (q * per + j < G ? q * per + j + 1 : null))), (v) => (v === null ? "" : v <= st.f ? "g2" : v <= st.q ? "g4!" : v === st.f + 1 && st.add ? "red!" : ""), { max: 38, h: 28, size: 14 }); }
    chips("z", [[`đích: ${G}`, `target: ${G}`], ...(st.q != null ? [[`tới: ${st.q}`, `reach: ${st.q}`]] : []), ...(st.a != null ? [[`thêm: ${st.a}`, `added: ${st.a}`]] : [])], (_, i) => ["soft", "g4", "g2"][i], { size: 13 });
    if (st.done) ans([`thêm ${out} đồng`, `add ${outE} ${one ? "coin" : "coins"}`]);
    g.text("floor", 0, y, "");
  },
};
