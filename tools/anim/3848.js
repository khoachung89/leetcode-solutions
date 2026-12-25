const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3848, Check Digitorial Permutation. The factorial sum ignores digit order, so every rearrangement shares one sum S, and the only candidate is S itself: does it use the same digits? Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [58504] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [145] },
    ex1: { name: ["Không đủ chữ số", "Digits do not match"], input: [123] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 2) ? r(1, 99999) : [541, 415, 154, 85405, 50584, 1, 2][r(0, 6)]];
  },
  code: [
    ["S = tổng giai thừa các chữ số của n", "S = sum of the factorials of n's digits"],
    ["        (xếp lại thế nào thì S cũng không đổi)", "        (rearranging never changes S)"],
    ["return các chữ số của S, sắp lại  =  các chữ số của n, sắp lại", "return sorted digits of S  =  sorted digits of n"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const f = [1]; for (let d = 1; d < 10; d++) f.push(f[d - 1] * d); const D = [...String(n)].map(Number), T = D.reduce((s, d) => s + f[d], 0), q = [...String(T)].map(Number), so = (a) => [...a].sort((x, y) => x - y), a = so(D), b = so(q), answer = a.join("") === b.join(""), plus = D.map((d) => `${d}!`).join(" + ");
    push(0, ["Số bằng tổng giai thừa các chữ số", "A number equal to its digits' factorial sum"], ["Ví dụ 145 = 1! + 4! + 5!. Được <b>xếp lại các chữ số</b> của n, không bắt đầu bằng 0.", "For example 145 = 1! + 4! + 5!. We may <b>rearrange the digits</b> of n, with no leading 0."], {});
    push(0, [`Có xếp ${n} thành số như vậy được không?`, `Can ${n} be rearranged into one?`], answer ? [`Được: <b>${T}</b>.`, `Yes: <b>${T}</b>.`] : ["Không được.", "No."], {});
    push(1, ["Thử mọi cách xếp?", "Try every arrangement?"], ["10 chữ số có <b>3.628.800</b> cách xếp.", "10 digits have <b>3,628,800</b> arrangements."], {});
    push(1, ["Nhưng tổng có thay đổi không?", "But does the sum change?"], ["Đổi thứ tự các số hạng thì <b>tổng vẫn vậy</b>. Mọi cách xếp đều có cùng một tổng S.", "Reordering the terms <b>keeps the sum</b>. All arrangements share one sum S."], {});
    push(2, ["Tính giai thừa từng chữ số", "Take each digit's factorial"], [`${plus}. Nhớ rằng <b>0! = 1</b>.`, `${plus}. Remember that <b>0! = 1</b>.`], { k: 0, lines: [0] });
    let s = 0; D.forEach((d, i) => { s += f[d]; push(2, [`${d}! = ${num(f[d])}`, `${d}! = ${numE(f[d])}`], [`Cộng vào: S = <b>${num(s)}</b>.`, `Add it: S = <b>${numE(s)}</b>.`], { k: i + 1, at: i, s, lines: [0] }); });
    push(2, ["Chỉ còn một ứng viên", "Only one candidate is left"], [`Số cần tìm phải <b>bằng chính S = ${T}</b>. Vậy hỏi: ${T} có dùng đúng các chữ số của n không?`, `The number must <b>equal S = ${T}</b> itself. So ask: does ${T} use exactly the digits of n?`], { k: D.length, s: T, q: true, lines: [1] });
    push(2, ["Sắp lại hai bộ chữ số rồi so", "Sort both digit lists and compare"], [`${a.join("")} ${answer ? "=" : "≠"} ${b.join("")}: <b>${answer ? "khớp" : "không khớp"}</b>.`, `${a.join("")} ${answer ? "=" : "≠"} ${b.join("")}: <b>${answer ? "they match" : "no match"}</b>.`], { k: D.length, s: T, q: true, so: true, lines: [2] });
    end([`Đáp án: <b>${answer}</b>.`, `The answer: <b>${answer}</b>.`], ["Tối đa 10 chữ số: <b>gần như tức thì</b>.", "At most 10 digits: <b>practically instant</b>."], ["Trước khi thử mọi hoán vị, tìm <b>đại lượng không đổi</b> khi đổi thứ tự.", "Before trying permutations, find <b>what stays the same</b> under reordering."], { k: D.length, s: T, q: true, so: true, lines: [2] });
    return { answer, steps, D, F: D.map((d) => f[d]), q, a, b };
  },

  draw(st, g, { D, F, q, a, b, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const o = { max: 58, idx: false }; note("dn", ["các chữ số của n", "the digits of n"], { size: 13 }); cells("d", D, (v, i) => (i === st.at ? "g0!" : "g0"), { ...o, h: 40 });
    if (st.k != null) { note("fn", ["giai thừa", "factorials"], { size: 13 }); cells("f", F.map((v, i) => (i < st.k ? v : "")), (v, i) => (v === "" ? "" : i === st.at ? "g1!" : "g1"), { ...o, h: 34 }); }
    if (st.q) { note("qn", ["các chữ số của S", "the digits of S"], { size: 13 }); cells("q", q, () => "g3", { ...o, h: 40 }); } else if (st.s != null) chips("s", [`S = ${st.s}`], () => "g3");
    if (st.so) { note("an", ["n sắp lại, S sắp lại", "n sorted, S sorted"], { size: 13 }); cells("a", a, (v, i) => (v === b[i] ? "g2!" : "red!"), { ...o, h: 30 }); y -= 4; cells("b", b, (v, i) => (v === a[i] ? "g2!" : "red!"), { ...o, h: 30 }); } if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
