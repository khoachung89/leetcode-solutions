const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 767, Reorganize String. Put the most common letter first, into places 0, 2, 4 and so on, then the others, going on to places 1, 3, 5. Equal letters are always two places apart. It fails only when one letter fills more than half. Viewers play, pause, step or scrub, switch language, change speed and try random short strings of three or four letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbbcc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aab"] },
    ex1: { name: ["Không thể", "Impossible"], input: ["aaab"] },
  },
  raw: (x) => x,
  expected: (c) => (c.output && c.output["$check"] ? undefined : c.output),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 11), () => "aabcd"[r(0, 4)]).join("")];
  },
  code: [
    ["đếm mỗi chữ,     chữ nhiều nhất có m lần", "count the letters,     the most common one occurs m times"],
    ["m > (n + 1) / 2:     trả về chuỗi rỗng", "m > (n + 1) / 2:     return the empty string"],
    ["đặt chữ nhiều nhất trước, rồi lần lượt các chữ khác:", "place the most common letter first, then the others:"],
    ["    vào các chỗ 0, 2, 4, …,     hết thì tới 1, 3, 5, …", "    into places 0, 2, 4, …,     then 1, 3, 5, …"],
    ["trả về kết quả", "return the result"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, C = {}; [...s].forEach((c) => { C[c] = (C[c] || 0) + 1; }); const D = Object.keys(C).sort((a, b) => s.indexOf(a) - s.indexOf(b)), m = Math.max(...D.map((c) => C[c])), top = D.find((c) => C[c] === m), h = Math.ceil(n / 2), ok = m <= h, sm = n <= 14, fill = (o) => { let i = 0; const pos = Array(n).fill(-1), S = []; o.forEach((c) => { const L = []; [...s].forEach((d, q) => { if (d !== c) return; if (i >= n) i = 1; pos[q] = i; L.push(i); i += 2; }); S.push({ c, L, pos: [...pos] }); }); const w = Array(n); pos.forEach((p, q) => { w[p] = s[q]; }); return { pos, S, w: w.join("") }; }; const o = [top, ...D.filter((c) => c !== top)], F = fill(o), N = fill(D), ba = [...N.w].findIndex((c, i, a) => i && a[i - 1] === c), answer = ok ? F.w : ""; if (ok && [...answer].some((c, i, a) => i && a[i - 1] === c)) throw new Error("equal neighbours"); const e = Array(n).fill(-1);
    push(0, ["Không để hai chữ giống nhau cạnh nhau", "No two equal letters side by side"], [`Xếp lại ${sm ? `"<b>${s}</b>"` : `${num(n)} chữ`} sao cho không có hai chữ kề nhau nào giống nhau. Không được thì trả về chuỗi rỗng.`, `Rearrange ${sm ? `"<b>${s}</b>"` : `${numE(n)} letters`} so that no two neighbours are equal. If that is impossible return the empty string.`], { pos: e });
    push(0, ok ? ["Một kết quả đúng", "One right result"] : ["Không thể", "Impossible"], ok ? [`${sm ? `<b>${answer}</b>. ` : ""}Có thể còn cách khác.`, `${sm ? `<b>${answer}</b>. ` : ""}There may be others.`] : [`Có ${num(m)} chữ ${top} mà chỉ ${num(n - m)} chữ khác để ngăn cách.`, `There are ${numE(m)} letters ${top} and only ${numE(n - m)} other${es(n - m)} to keep them apart.`], { pos: ok ? F.pos : e, all: 1 });
    push(1, ["Rải cách một chỗ, theo thứ tự gặp?", "Every other place, in order of appearance?"], ba >= 0 && ok ? [`Rải vào 0, 2, 4, … rồi 1, 3, 5, … là ý hay, nhưng chữ <b>${N.w[ba]}</b> bắt đầu giữa chừng nên khi vòng lại thì <b>chạm chính nó</b>.`, `Using 0, 2, 4, … then 1, 3, 5, … is a good idea, but <b>${N.w[ba]}</b> starts midway, so on wrapping round it <b>touches itself</b>.`] : ["Rải vào 0, 2, 4, … rồi 1, 3, 5, … là ý hay, nhưng một chữ đông mà bắt đầu giữa chừng thì khi vòng lại có thể <b>chạm chính nó</b>.", "Using 0, 2, 4, … then 1, 3, 5, … is a good idea, but a common letter starting midway may <b>touch itself</b> on wrapping round."], { pos: ba >= 0 && ok ? N.pos : e, bd: ba >= 0 && ok ? ba : null });
    push(2, [`Đếm trước: ${top} nhiều nhất, ${num(m)} lần`, `Count first: ${top} is the most common, ${numE(m)}`], ok ? [`Chỉ có ${num(h)} chỗ đôi một không kề nhau. ${num(m)} ≤ ${num(h)}: <b>xếp được</b>. Chữ này phải đặt <b>trước tiên</b>, để nó không bao giờ phải vòng lại.`, `Only ${numE(h)} places are pairwise not adjacent. ${numE(m)} ≤ ${numE(h)}: <b>possible</b>. This letter goes <b>first</b>, so it never has to wrap round.`] : [`Chỉ có ${num(h)} chỗ đôi một không kề nhau, mà ${num(m)} > ${num(h)}: <b>không thể</b>.`, `Only ${numE(h)} places are pairwise not adjacent, but ${numE(m)} > ${numE(h)}: <b>impossible</b>.`], { pos: e, ct: 1, lines: ok ? [0, 2] : [0, 1] });
    if (ok) { if (sm) F.S.forEach((t, i) => push(2, [`Chữ ${t.c}: vào chỗ ${t.L.join(", ")}`, `Letter ${t.c}: place${es(t.L.length)} ${t.L.join(", ")}`], i === 0 ? [`Nhiều nhất nên đi trước, cách nhau đúng một chỗ.`, `The most common goes first, always one place apart.`] : t.L.some((p, q) => q && p < t.L[q - 1]) ? ["Hết chỗ chẵn thì vòng về chỗ 1. Chữ này ít hơn nên không chạm chính nó.", "Even places are used up, so wrap round to place 1. There are too few of this letter to touch itself."] : ["Đi tiếp từ chỗ đang dừng.", "Go on from where we stopped."], { pos: t.pos, cur: t.c, ct: 1, lines: [2, 3] })); else push(2, ["Rải lần lượt từng chữ", "Place letter by letter"], [`${num(D.length)} loại chữ.`, `${numE(D.length)} kinds.`], { pos: F.pos, ct: 1, lines: [2, 3] }); }
    end(ok ? [sm ? `<b>${answer}</b>.` : "Xếp được.", sm ? `<b>${answer}</b>.` : "It works."] : ["Chuỗi rỗng: <b>không thể</b>.", "The empty string: <b>impossible</b>."], ["Đếm một lượt, đặt một lượt: <b>O(n)</b>.", "One pass to count, one to place: <b>O(n)</b>."], ["Muốn các món giống nhau cách xa nhau thì lo <b>món đông nhất trước</b>, rồi rải cách quãng.", "To keep equal items apart, place <b>the most common first</b> and spread with gaps."], { pos: ok ? F.pos : e, all: 1, ct: 1 });
    return { answer, steps, s: sm ? s : "", D, C, top, h, ok, sm, answer };
  },

  draw(st, g, { s, D, C, top, h, ok, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá dài để vẽ)", "(too long to draw)"]); else { const n = s.length, G = ["g0", "g1", "g2", "g3"], col = (c) => G[D.indexOf(c) % 4], u = Math.min(44, (W - 14) / n), x0 = (W - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y1 = y + 40, y2 = y1 + 92; g.text("t1", W / 2, y + 10, g.t(["chuỗi ban đầu", "the string"]), { size: 12.5, c: "soft" }); g.text("t2", W / 2, y2 - 38, g.t(["các chỗ mới", "the new places"]), { size: 12.5, c: "soft" }); for (let i = 0; i < n; i++) { g.box("a" + i, X(i), y1, u - 5, 34, { r: 7, c: "line", dash: true, fill: "none", layer: 0 }); g.box("b" + i, X(i), y2, u - 5, 34, { r: 7, c: i % 2 ? "line" : "soft", dash: true, fill: "none", layer: 0 }); g.text("i" + i, X(i), y2 + 28, String(i), { size: 12.5, c: "soft", bold: i % 2 === 0 }); } [...s].forEach((c, q) => { const p = st.pos[q], up = p < 0, bad = st.bd != null && (p === st.bd || p === st.bd - 1); g.box("L" + q, X(up ? q : p), up ? y1 : y2, u - 5, 34, { t: c, size: 18, bold: true, r: 7, c: bad ? "red" : col(c), fill: "tint", on: bad || (!up && st.cur === c), layer: 1 }); }); y = y2 + 40; if (st.ct) chips("c", D.map((c) => `${c}: ${C[c]}`), (v, i) => (!ok && D[i] === top ? "red!" : col(D[i]) + (D[i] === top ? "!" : "")), { size: 14, h: 26, min: 44 }); else note("cx", [" ", " "]); }
    if (st.done) ans(ok ? (sm ? answer : ["xếp được", "possible"]) : ["\"\": không thể", "\"\": impossible"]);
    g.text("floor", 0, y, "");
  },
};
