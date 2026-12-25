const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3566, Partition Array into Two Equal Product Subsets. At most 12 numbers means at most 4,096 ways to choose one group, so try them all. Products only grow, so stop multiplying as soon as the target is passed, which also avoids overflow. Viewers play, pause, step or scrub, switch language, change speed and try random small arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 6, 8, 4], 24] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 5, 3, 7], 15] },
    ex1: { name: ["Một nhóm đúng, nhóm kia sai", "One group right, the other wrong"], input: [[2, 3, 4, 12], 12] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const p = [1, 2, 3, 4, 5, 6, 8, 10, 12], n = r(3, 5); for (let i = p.length - 1; i > 0; i--) { const j = r(0, i), t = p[i]; p[i] = p[j]; p[j] = t; } const a = p.slice(0, n), k = r(1, n - 1); return [a, r(0, 2) ? a.slice(0, k).reduce((x, z) => x * z, 1) : r(6, 60)];
  },
  code: [
    ["với mỗi cách chọn nhóm A khác rỗng, chừa lại ít nhất một số:", "for each non-empty group A that leaves at least one number:"],
    ["    nhân các số của A,   dừng ngay khi vượt đích", "    multiply the numbers of A,   stopping once above the target"],
    ["    nếu tích A = đích:", "    if the product of A = target:"],
    ["        nhóm B = các số còn lại,   nếu tích B = đích:   return đúng", "        group B = the rest,   if its product = target:   return true"],
    ["return sai", "return false"],
  ],

  record([A, g]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, full = (1 << n) - 1, pr = (mk) => { let p = 1; for (let i = 0; i < n; i++) if (mk >> i & 1) { p *= A[i]; if (p > g) return { v: p, over: true }; } return { v: p, over: false }; }, T = [], S = Array(1 << n).fill(0); let answer = false, w = 0; for (let mk = 1; mk < full && !answer; mk++) { const a = pr(mk), hit = !a.over && a.v === g, b = hit ? pr(full ^ mk) : null, ok = hit && !b.over && b.v === g; S[mk] = ok ? 3 : hit ? 2 : 1; if (n <= 6 && (T.length < 5 || hit) && T.length < 12) T.push({ mk, a, b, hit, ok, S: [...S] }); if (ok) { answer = true; w = mk; } } const it = (mk) => A.filter((_, i) => mk >> i & 1), nw = 2 ** n - 2, cnt = S.filter((x) => x).length;
    push(0, ["Chia thành hai nhóm có tích bằng nhau", "Split into two groups with equal products"], [`Mỗi số vào đúng một nhóm, và tích <b>mỗi nhóm</b> phải bằng <b>${num(g)}</b>.`, `Each number joins one group, and <b>each group</b> must multiply to <b>${numE(g)}</b>.`], {});
    push(0, answer ? ["Ở đây chia được", "Here it works"] : ["Ở đây không chia được", "Here it is impossible"], answer ? [`${it(w).join(" · ")} = ${it(full ^ w).join(" · ")} = ${num(g)}.`, `${it(w).join(" · ")} = ${it(full ^ w).join(" · ")} = ${numE(g)}.`] : ["Không cách chia nào cho cả hai nhóm cùng đúng.", "No split makes both groups right."], answer ? { mk: w } : {});
    push(1, ["Chỉ cần tích cả mảng bằng đích bình phương?", "Is total = target squared enough?"], ["Cần, nhưng <b>chưa đủ</b>: vẫn phải có một nhóm nhân ra đúng đích.", "Necessary but <b>not enough</b>: some group must still hit the target exactly."], {});
    push(1, ["Coi chừng tích quá lớn", "Beware of huge products"], ["12 số tới 100 nhân lại vượt <b>mọi kiểu số 64 bit</b>. Hễ vượt đích là dừng nhân.", "Twelve numbers up to 100 overflow <b>any 64-bit type</b>. Stop as soon as the target is passed."], {});
    push(2, ["Thử hết mọi cách chọn nhóm A", "Try every choice of group A"], [`Mỗi số chọn hoặc không: ở đây chỉ có <b>${num(nw)}</b> cách. Nhiều nhất là 4.094.`, `Each number is in or out: only <b>${numE(nw)}</b> ways here, and never more than 4,094.`], { mk: 0, S: Array(1 << Math.min(n, 6)).fill(0), lines: [0] });
    T.forEach((t, h) => { const sk = h && t.mk > T[h - 1].mk + 1, a = it(t.mk); push(2, [`${sk ? "… rồi " : ""}A = {${a.join(", ")}}`, `${sk ? "… then " : ""}A = {${a.join(", ")}}`], t.ok ? ["Cả hai nhóm đều đúng: <b>xong</b>.", "Both groups match: <b>done</b>."] : t.hit ? [`Tích A đúng, nhưng tích B ${t.b.over ? "vượt đích" : `chỉ là ${num(t.b.v)}`}: <b>không được</b>.`, `A matches, but B ${t.b.over ? "is above the target" : `is only ${numE(t.b.v)}`}: <b>no</b>.`] : t.a.over ? ["Tích <b>vượt đích</b>, dừng nhân.", "The product <b>passes the target</b>, so stop."] : [`Tích A = ${num(t.a.v)}, <b>khác ${num(g)}</b>.`, `The product of A is ${numE(t.a.v)}, <b>not ${numE(g)}</b>.`], { mk: t.mk, a: t.a, b: t.b, S: t.S, lines: t.hit ? [0, 1, 2, 3] : [0, 1] }); });
    if (!answer) push(2, ["Đã thử hết", "Everything has been tried"], [`Cả ${num(cnt)} cách đều không được.`, `None of the ${numE(cnt)} ways works.`], { mk: 0, S: S.slice(0, 64), lines: [4] });
    end([answer ? "<b>Chia được</b>." : "<b>Không chia được</b>.", answer ? "<b>Possible</b>." : "<b>Impossible</b>."], ["Nhiều nhất 4.096 cách, mỗi cách nhân 12 số.", "At most 4,096 choices of 12 numbers each."], ["Giới hạn chỉ <b>khoảng 12 đến 20</b>? Thử mọi tập con là ổn.", "Limits of <b>around 12 to 20</b>? Trying all subsets is fine."], answer ? { mk: w, lines: [3] } : { lines: [4] });
    return { answer, steps, A, g0: g, n };
  },

  draw(st, g, { A, g0, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const inA = (i) => st.mk && st.mk >> i & 1; cells("a", A, (v, i) => (!st.mk ? "" : inA(i) ? "g0!" : "g1"), { max: 52, h: 42, size: 18, idx: false }); if (st.mk) { note("n", ["xanh: nhóm A; cam: nhóm B", "blue: group A; orange: group B"], { size: 13 }); const P = (f) => A.filter((_, i) => f(i)).join(" · "), a = st.a, b = st.b, row = (key, nm, ls, q, c) => { const ok = q ? (q.over ? " > " : q.v === g0 ? " = " : " ≠ ") : " = "; chips(key, [`${nm}: ${ls}${q === null ? "" : ok + g0}`], () => (q && (q.over || q.v !== g0) ? "red" : c), { size: 14 }); y -= 2; }; row("pa", "A", P((i) => inA(i)), a, "g0"); if (b || !a) row("pb", "B", P((i) => !inA(i)), b, "g1"); }
    if (st.S && n <= 6) { y += 4; const N = 1 << n, w = n > 4 ? 16 : 8, c = Math.min(24, (W - 14) / w), rw = N / w; for (let i = 0; i < N; i++) { const x = W / 2 + (i % w - (w - 1) / 2) * c, yy = y + Math.floor(i / w) * c + c / 2; g.box("m" + i, x, yy, c - 3, c - 3, { r: 3, ...look(i === 0 || i === N - 1 ? "-~" : (["", "soft", "g1", "g2"][st.S[i]] || "") + (i === st.mk ? "!" : "")) }); } y += rw * c + 6; note("mn", ["mỗi ô là một cách chọn A; xám: đã loại", "one square per choice of A; gray: ruled out"], { size: 13 }); }
    if (st.done) ans(answer ? ["Chia được", "true"] : ["Không chia được", "false"]);
    g.text("floor", 0, y, "");
  },
};
