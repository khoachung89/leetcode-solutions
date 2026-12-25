const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3143, Maximum Points Inside the Square. A point is inside once the square reaches the larger of |x| and |y|, so each point becomes one number. The square must stop before the first letter shows up twice, and one pass finds that limit. Viewers play, pause, step or scrub, switch language, change speed and try random a few labeled points around the origin.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1], [-2, 1], [3, -2], [-3, -3], [0, -2], [4, 3], [-1, 4]], "abcacbd"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[2, 2], [-1, -2], [-4, 4], [-3, 1], [3, -3]], "abdca"] },
    ex1: { name: ["Không lấy được điểm nào", "No point can be taken"], input: [[[1, 1], [-1, -1], [2, -2]], "ccd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const S = new Set(), n = r(3, 7); while (S.size < n) S.add(r(-4, 4) + "," + r(-4, 4)); return [[...S].map((p) => p.split(",").map(Number)), arr(n, () => "abcde"[r(0, 4)]).join("")];
  },
  code: [
    ["gần[chữ] = ∞ cho mọi chữ,     giới hạn = ∞", "near[letter] = ∞ for all letters,     limit = ∞"],
    ["với mỗi điểm (x, y) mang một chữ:", "for each point (x, y) with its letter:"],
    ["    d = max(|x|, |y|)          (hình vuông phải vươn tới đây)", "    d = max(|x|, |y|)          (the square must reach this far)"],
    ["    d < gần[chữ]:   giới hạn = min(giới hạn, gần[chữ]),   gần[chữ] = d", "    d < near[letter]:   limit = min(limit, near[letter]),   near[letter] = d"],
    ["    nếu không:   giới hạn = min(giới hạn, d)", "    otherwise:   limit = min(limit, d)"],
    ["trả về số chữ có   gần[chữ] < giới hạn", "return how many letters have   near[letter] < limit"],
  ],

  record([P, s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, BG = 4e9, N = Array(26).fill(BG), sm = n <= 8 && P.every(([x, y]) => Math.abs(x) <= 5 && Math.abs(y) <= 5), U = [...new Set(s)].sort(), ix = (c) => c.charCodeAt(0) - 97, T = []; let L = BG; const sh = (v) => (v === BG ? "∞" : v); for (let i = 0; i < n; i++) { const d = Math.max(Math.abs(P[i][0]), Math.abs(P[i][1])), c = ix(s[i]), o = N[c], l0 = L; if (d < o) { L = Math.min(L, o); N[c] = d; } else L = Math.min(L, d); if (sm) T.push({ i, d, o: sh(o), nw: d < o, L: sh(L), cut: L < l0, N: U.map((u) => sh(N[ix(u)])) }); } const answer = N.filter((d) => d < L).length, ds = P.map(([x, y]) => Math.max(Math.abs(x), Math.abs(y))), R = Math.max(0, ...ds.filter((d) => d < L));
    push(0, ["Hình vuông tâm gốc, không trùng chữ", "A centered square, no letter twice"], ["Phóng to hình vuông sao cho bên trong <b>không có hai điểm cùng chữ</b>. Lấy được nhiều điểm nhất.", "Grow the square as long as <b>no letter appears twice</b> inside. Get the most points."], {});
    push(0, answer ? [`Nhiều nhất ${num(answer)} điểm`, `At most ${numE(answer)} point${es(answer)}`] : ["Không lấy được điểm nào", "No point can be taken"], answer ? [`Hình vuông vươn ra <b>${num(R)}</b> đơn vị mỗi phía.`, `The square reaches <b>${numE(R)}</b> in every direction.`] : ["Vòng đầu tiên đã có hai điểm cùng chữ.", "The very first ring has a letter twice."], { R, dn: true });
    push(1, ["Thử từng cỡ rồi đếm lại?", "Try each size and recount?"], ["Mỗi cỡ phải xem lại mọi điểm: <b>O(n²)</b>.", "Each size looks at all points again: <b>O(n²)</b>."], {});
    push(2, ["Mỗi điểm chỉ còn một con số", "Each point becomes one number"], ["d = <b>max(|x|, |y|)</b>: hình vuông vươn tới d là chứa điểm đó.", "d = <b>max(|x|, |y|)</b>: a square reaching d contains the point."], { N: U.map(() => "∞"), L: "∞", lines: [0] });
    T.forEach((t) => { const c = s[t.i]; push(2, [`Điểm ${c} (${P[t.i].join(", ")}): d = ${t.d}`.replace(/-/g, "−"), `Point ${c} (${P[t.i].join(", ")}): d = ${t.d}`.replace(/-/g, "−")], t.o === "∞" ? [`Chữ ${c} gặp <b>lần đầu</b>.`, `Letter ${c} is seen <b>for the first time</b>.`] : t.nw ? [`Gần hơn điểm ${c} trước. Điểm cũ ở ${t.o} thành <b>điểm thứ hai</b>.`, `Closer than the earlier ${c}. The old one at ${t.o} is now <b>the second</b>.`] : [`Đã có điểm ${c} gần hơn hoặc bằng, nên đây là <b>điểm thứ hai</b>: phải dừng trước ${t.d}.`, `A ${c} at ${t.o} is already there, so this is <b>the second</b>: stop before ${t.d}.`], { ...t, lines: t.nw ? [1, 2, 3] : [1, 2, 4] }); }); if (!sm) push(2, ["Xét từng điểm", "Take the points one by one"], ["Nhớ điểm gần nhất của mỗi chữ và một giới hạn chung.", "Keep the nearest of each letter and one common limit."], { lines: [1, 2, 3, 4] });
    end([answer ? `Lấy được <b>${num(answer)}</b> điểm.` : "Không lấy được điểm nào.", answer ? `<b>${numE(answer)}</b> point${es(answer)} can be taken.` : "No point can be taken."], ["Một lượt, 26 ô nhớ: <b>O(n)</b>.", "One pass, 26 cells: <b>O(n)</b>."], ["Lần <b>trùng đầu tiên</b> xảy ra ở khoảng cách nhỏ thứ hai của một nhóm.", "The <b>first repeat</b> sits at the second smallest distance of some group."], { R, dn: true, N: sm && T.length ? T[n - 1].N : null, L: sm ? sh(L) : null, lines: [5] });
    return { answer, steps, P, s, sm, U, ds: sm ? ds : [] };
  },

  draw(st, g, { P, s, sm, U, ds, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(tọa độ quá lớn để vẽ)", "(coordinates too large to draw)"]); else { const M = Math.max(2, ...ds), u = Math.min(30, (W - 40) / (2 * M + 1), 230 / (2 * M + 1)), cx = W / 2, cy = y + (M + 0.5) * u + 2, co = ["g0", "g1", "g3", "g4", "soft"], cl = (c) => co[U.indexOf(c) % 5], e = (M + 0.45) * u; g.line("ax", cx - e, cy, cx + e, cy, { c: "soft", w: 1.2 }); g.line("ay", cx, cy - e, cx, cy + e, { c: "soft", w: 1.2 }); const sq = (k, q, c, dash) => g.box(k, cx, cy, 2 * q * u + 14, 2 * q * u + 14, { t: "", fill: "none", r: 5, c, on: true, dash }); if (st.dn && answer) sq("sq", st.R, "g2"); else if (st.d != null) sq("sd", st.d, "g1", true); P.forEach(([a, b], i) => { const inn = st.dn && answer && ds[i] <= st.R; g.box("p" + i, cx + a * u, cy - b * u, 21, 21, { t: s[i], size: 14, bold: true, r: 10.5, layer: 2, ...look(cl(s[i]) + (st.dn ? (inn ? "!" : "-") : i === st.i ? "!" : st.i != null && i > st.i ? "-" : "")) }); }); y = cy + (M + 0.5) * u + 4; if (st.N) { note("nn", ["gần nhất của mỗi chữ:", "nearest of each letter:"], { size: 13 }); chips("n", U.map((c, i) => `${c}: ${st.N[i]}`), (_, i) => cl(U[i]) + (st.i != null && s[st.i] === U[i] ? "!" : st.done && !(st.N[i] < (st.L === "∞" ? 1e9 : st.L)) ? "-" : ""), { size: 13, min: 40 }); chips("l", [[`giới hạn: ${st.L}`, `limit: ${st.L}`]], () => (st.cut ? "red!" : "red")); } }
    if (st.done) ans([`${answer} điểm`, `${answer} point${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
