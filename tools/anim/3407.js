const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3407, Substring Matching Pattern. Cut the pattern at the star. Take the earliest match of the left part, because it leaves the most room, then look for the right part only after it ends. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 6 to 9 letters and short patterns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["xabcaba", "ca*ab"] },
    ex1: { name: ["Khớp được", "A match"], input: ["cabcabab", "ca*ab"] },
    ex2: { name: ["Vế phải rỗng", "Nothing after the star"], input: ["luck", "u*"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = (n) => arr(n, () => "abc"[r(0, 2)]).join(""); return [w(r(6, 9)), w(r(1, 2)) + "*" + w(r(1, 2))];
  },
  code: [
    "star = p.index(\"*\")",
    "left, right = p[:star], p[star + 1:]",
    "i = s.find(left)",
    "if i == -1: return False",
    "return s.find(right, i + len(left)) != -1",
  ],

  record([s, p]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const [a, b] = p.split("*"), n = s.length, i = s.indexOf(a), from = i + a.length, k = i < 0 ? -1 : s.indexOf(b, from), answer = k >= 0;
    if (new RegExp(a + ".*" + b).test(s) !== answer) throw new Error("greedy differs from the regular expression");
    const both = s.includes(a) && s.includes(b), q = (x) => (x ? `"${x}"` : null), qv = (x) => q(x) || "chuỗi rỗng", qe = (x) => q(x) || "the empty string", L = { l: i, r: k };
    push(0, ["Dấu * thay cho chuỗi bất kỳ", "The * stands for any string"], [`Thay * bằng chuỗi tùy ý, kể cả rỗng. Mẫu <b>${p}</b> có thể nằm <b>liền một mạch</b> trong ${q(s)} không?`, `Replace * with any string, even an empty one. Can the pattern <b>${p}</b> then appear <b>in one piece</b> inside ${q(s)}?`], {});
    push(0, answer ? ["Có", "Yes"] : ["Không", "No"], answer ? [`Mẫu phủ các vị trí ${i} đến ${Math.max(i, k + b.length - 1)}. Phần giữa hai vế là chuỗi mà * thay thế.`, `The pattern covers positions ${i} to ${Math.max(i, k + b.length - 1)}. What lies between the two parts is what * stands for.`] : ["Thay * bằng chuỗi nào cũng không được.", "No replacement for * works."], answer ? { ...L } : {});
    push(1, both && !answer ? ["Tìm riêng từng vế: bị lừa", "Searching each part alone is fooled"] : ["Tìm riêng từng vế là chưa đủ", "Searching each part alone is not enough"], both && !answer ? [`${qv(a)} có trong chuỗi, ${qv(b)} cũng có, nên tưởng là được. Nhưng ${qv(b)} lại đứng <b>trước</b> hoặc <b>đè lên</b> ${qv(a)}.`, `${qe(a)} is in the string and so is ${qe(b)}, so it looks fine. But ${qe(b)} comes <b>before</b> or <b>overlaps</b> ${qe(a)}.`] : ["Vế phải phải bắt đầu <b>sau khi</b> vế trái kết thúc, không được đứng trước hay đè lên.", "The right part must start <b>after</b> the left part ends, neither before it nor on top of it."], both && !answer ? { l: i, wr: s.lastIndexOf(b) } : {});
    push(1, ["Lấy vế trái sớm nhất", "Take the earliest left part"], ["Vế trái kết thúc càng sớm thì <b>chỗ còn lại cho vế phải càng rộng</b>. Chọn muộn hơn không bao giờ có lợi.", "The sooner the left part ends, <b>the more room is left for the right part</b>. A later choice never helps."], {});
    push(2, ["Cắt mẫu tại dấu *", "Cut the pattern at the *"], [`Vế trái: <b>${qv(a)}</b>. Vế phải: <b>${qv(b)}</b>.`, `Left part: <b>${qe(a)}</b>. Right part: <b>${qe(b)}</b>.`], { lines: [0, 1] });
    const scan = (w, st0, stop, side) => { for (let t = st0; t + w.length <= n; t++) { let m = 0; while (m < w.length && s[t + m] === w[m]) m++; const ok = m === w.length, base = side ? { l: i, z: from } : {}; push(2, ok ? [`${side ? "Vế phải" : "Vế trái"} khớp ở vị trí ${t}`, `The ${side ? "right" : "left"} part fits at ${t}`] : [`Vị trí ${t}: "${s[t + m]}" khác "${w[m]}"`, `Position ${t}: "${s[t + m]}" is not "${w[m]}"`], ok ? (side ? [`Nằm sau vế trái, nên mẫu <b>khớp được</b>.`, `It comes after the left part, so the pattern <b>fits</b>.`] : [`Đây là chỗ <b>sớm nhất</b>. Vế phải chỉ được tìm từ vị trí <b>${t + w.length}</b>.`, `This is the <b>earliest</b> place. The right part is searched from position <b>${t + w.length}</b> on.`]) : [`${side ? "Vế phải" : "Vế trái"} chưa khớp, dịch sang phải một ô.`, `The ${side ? "right" : "left"} part does not fit, move one cell to the right.`], ok ? (side ? { l: i, r: t, lines: [4] } : { l: t, z: t + w.length, lines: [2] }) : { ...base, try: t, w, m, lines: [side ? 4 : 2] }); if (ok) return; } push(2, [`${side ? "Vế phải" : "Vế trái"} hết chỗ để thử`, `No room left for the ${side ? "right" : "left"} part`], side ? [`Từ vị trí ${from} trở đi không có ${qv(w)}. Vế trái muộn hơn thì còn ít chỗ hơn nữa, nên <b>không khớp</b>.`, `There is no ${qe(w)} from position ${from} on. A later left part leaves even less room, so there is <b>no match</b>.`] : [`Cả chuỗi không có ${qv(w)}: <b>không khớp</b>.`, `The string has no ${qe(w)}: <b>no match</b>.`], side ? { l: i, z: from, lines: [4] } : { lines: [2, 3] }); };
    scan(a, 0, n, 0); if (i >= 0) scan(b, from, n, 1);
    end(answer ? ["<b>true</b>: mẫu khớp được.", "<b>true</b>: the pattern fits."] : ["<b>false</b>: mẫu không khớp được.", "<b>false</b>: the pattern does not fit."], ["Hai lần tìm chuỗi con, thử thẳng tay tốn tối đa <b>O(n × m)</b> với m là độ dài mẫu.", "Two substring searches, at most <b>O(n × m)</b> done plainly, where m is the pattern length."], ["Nhiều mảnh phải xuất hiện <b>theo thứ tự</b>? Đặt từng mảnh ở chỗ <b>sớm nhất</b> có thể.", "Several pieces must appear <b>in order</b>? Put each one at the <b>earliest</b> place it fits."], { ...(i >= 0 ? L : {}), lines: [4] });
    return { answer, steps, s, a, b };
  },

  draw(st, g, { s, a, b, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const S = [...s], n = S.length, pat = [...a, "*", ...b], l = st.l ?? -1, rr = st.r ?? -1, wr = st.wr ?? -1, inL = (j) => l >= 0 && j >= l && j < l + a.length, inR = (j) => rr >= 0 && j >= rr && j < rr + b.length;
    note("lp", ["mẫu p", "pattern p"], { size: 13, c: "soft" });
    cells("p", pat, (v, j) => (j < a.length ? "g0" : j === a.length ? "line~" : "g3"), { max: 36, h: 32, idx: false });
    note("ls", ["chuỗi s", "string s"], { size: 13, c: "soft" });
    const R = cells("s", S, (v, j) => (inL(j) ? "g0#" : inR(j) ? "g3#" : st.z !== undefined && j < st.z ? "line-" : rr >= 0 && j >= l + a.length && j < rr ? "line~" : "line"), { max: 42, h: 38 });
    const put = (key, w, at, f) => [...w].forEach((ch, j) => g.box(key + j, R.X(at + j), y + 17, R.c - 5, 32, { t: ch, size: 17, bold: true, r: 7, ...look(f(j)) }));
    if (l >= 0) put("L", a, l, () => "g0"); if (rr >= 0) put("Q", b, rr, () => "g3");
    if (rr >= 0 && rr > l + a.length) g.text("st", (R.X(l + a.length) + R.X(rr - 1)) / 2, y + 17, "*", { size: 20, bold: true, c: "soft" });
    if (st.try >= 0) put("T", st.w, st.try, (j) => (j < st.m ? "g2" : j === st.m ? "red#" : "line"));
    if (wr >= 0) { y += 38; put("W", b, wr, () => "red"); }
    y += 42;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
