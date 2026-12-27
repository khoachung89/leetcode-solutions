const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1790, Check if One String Swap Can Make Strings Equal. One swap changes exactly two positions, so the strings must differ nowhere, or in exactly two places whose letters are crosswise equal. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of words of 4 to 7 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["listen", "silent"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["bank", "kanb"] },
    ex1: { name: ["Hai chỗ lệch mà không chéo nhau", "Two places, not crosswise"], input: ["caa", "aaz"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 7), A = arr(n, () => "abcdeo"[r(0, 5)]), B = [...A], sw = () => { const i = r(0, n - 1), j = r(0, n - 1); [B[i], B[j]] = [B[j], B[i]]; }, k = r(0, 4); if (k < 4) sw(); if (k === 2) sw(); if (k === 3) B[r(0, n - 1)] = "abcdeo"[r(0, 5)]; return [A.join(""), B.join("")];
  },
  code: [
    "diff = [i for i in range(len(s1)) if s1[i] != s2[i]]",
    "if not diff:",
    "    return True",
    "if len(diff) != 2:",
    "    return False",
    "i, j = diff",
    "return s1[i] == s2[j] and s1[j] == s2[i]",
  ],

  record([s, t]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, D = [], S = []; for (let i = 0; i < n; i++) { if (s[i] !== t[i]) D.push(i); S.push({ i, D: [...D], bad: s[i] !== t[i] }); }
    const [p, q] = D, two = D.length === 2, c1 = two && s[p] === t[q], c2 = two && s[q] === t[p], answer = !D.length || (c1 && c2);
    let plain = s === t; for (let i = 0; i < n && !plain; i++) for (let j = i + 1; j < n; j++) { const L = [...s]; [L[i], L[j]] = [L[j], L[i]]; if (L.join("") === t) { plain = true; break; } } if (answer !== plain) throw new Error("recorded run differs from trying every swap");
    const sa = [...s].sort(), ta = [...t].sort(), ana = sa.join("") === ta.join(""), d = D.length, fin = { D, upto: n, x: two };
    push(0, ["Đổi chỗ nhiều nhất một lần", "One swap at most"], ["Chọn một chuỗi, đổi chỗ <b>hai chữ</b> trong đó (hoặc không đổi gì). Hai chuỗi có thể giống hệt nhau không?", "Pick one string and swap <b>two of its letters</b>, or do nothing. Can the two strings become identical?"]);
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], !d ? ["Hai chuỗi đã giống nhau sẵn.", "The strings are already identical."] : answer ? [`Đổi chỗ <b>${s[p]}</b> và <b>${s[q]}</b> trong chuỗi trên là được chuỗi dưới.`, `Swap <b>${s[p]}</b> and <b>${s[q]}</b> in the upper string and it becomes the lower one.`] : ["Không có lần đổi chỗ nào làm hai chuỗi giống nhau.", "No single swap makes them identical."], { ...fin, show: 1 });
    push(1, ["Cùng bộ chữ là được?", "Is the same set of letters enough?"], ana && !answer ? [`Xếp lại theo bảng chữ cái thì hai chuỗi <b>y hệt nhau</b>. Vậy mà vẫn phải đổi chỗ nhiều lần, vì lệch tới ${d} vị trí. Cách này <b>sai</b>.`, `Sorted alphabetically, the two are <b>exactly the same</b>. Yet one swap cannot do it, because they differ in ${d} positions. This is <b>wrong</b>.`] : ana ? ["Hai chuỗi có cùng bộ chữ, và ở đây thì đúng là được. Nhưng <b>abcd và dcba</b> cũng cùng bộ chữ mà phải đổi tới hai lần.", "They have the same letters, and here that is right. But <b>abcd and dcba</b> also share their letters and need two swaps."] : ["Ở đây bộ chữ khác nhau nên chắc chắn không được. Nhưng <b>cùng bộ chữ cũng chưa đủ</b>: abcd và dcba phải đổi tới hai lần.", "The letters differ here, so it is certainly impossible. But <b>the same letters are not enough</b> either: abcd and dcba need two swaps."], { sort: 1 });
    push(1, ["Một lần đổi sửa đúng hai vị trí", "One swap fixes exactly two positions"], ["Chỗ đã khớp thì không đụng tới. Nên chỉ xem các <b>vị trí lệch</b>: không có chỗ nào thì xong, đúng <b>hai</b> chỗ thì phải <b>chéo nhau</b>, số khác thì không được.", "Matching places stay untouched. So look only at the <b>differing places</b>: none is fine, exactly <b>two</b> must match <b>crosswise</b>, any other number fails."]);
    push(2, ["Chưa so vị trí nào", "Nothing compared yet"], ["So từng cột từ trái sang phải, ghi lại cột lệch.", "Compare column by column from the left and note the ones that differ."], { D: [], upto: 0, lines: [0] });
    S.forEach((u) => push(2, u.bad ? [`Vị trí ${u.i}: ${s[u.i]} khác ${t[u.i]}`, `Position ${u.i}: ${s[u.i]} against ${t[u.i]}, different`] : [`Vị trí ${u.i}: cùng là ${s[u.i]}`, `Position ${u.i}: both are ${s[u.i]}`], u.bad ? [`Chỗ lệch thứ <b>${u.D.length}</b>.` + (u.D.length === 3 ? " Đã quá hai, một lần đổi không thể đủ." : ""), `That makes <b>${u.D.length}</b> differing place${es(u.D.length)}.` + (u.D.length === 3 ? " More than two, so one swap cannot be enough." : "")] : ["Khớp rồi, không đụng tới.", "It matches, leave it alone."], { D: u.D, upto: u.i + 1, i: u.i, lines: [0] }));
    if (!d) push(2, ["Không có chỗ nào lệch", "No place differs"], ["Không cần đổi gì cả.", "No swap is needed."], { ...fin, lines: [1, 2] });
    else if (!two) push(2, [`${d} chỗ lệch, không phải 2`, `${d} differing place${es(d)}, not 2`], d === 1 ? ["Đổi chỗ với một ô đang khớp thì ô đó lại thành lệch.", "Swapping with a matching place would break that place."] : [`Một lần đổi chỉ sửa được 2 chỗ, còn lại ít nhất ${d - 2} chỗ lệch.`, `One swap repairs only 2 of them, so at least ${d - 2} would remain.`], { ...fin, lines: [3, 4] });
    else push(2, c1 && c2 ? ["Hai chỗ lệch chéo nhau", "The two places match crosswise"] : ["Hai chỗ lệch không chéo nhau", "The two places do not match crosswise"], [`Trên ở ${p} là ${s[p]}, dưới ở ${q} là ${t[q]}: <b>${c1 ? "giống" : "khác"}</b>. Trên ở ${q} là ${s[q]}, dưới ở ${p} là ${t[p]}: <b>${c2 ? "giống" : "khác"}</b>.`, `Upper ${p} is ${s[p]} and lower ${q} is ${t[q]}: <b>${c1 ? "equal" : "different"}</b>. Upper ${q} is ${s[q]} and lower ${p} is ${t[p]}: <b>${c2 ? "equal" : "different"}</b>.`], { ...fin, lines: [5, 6] });
    end([!d ? "Đã giống nhau: <b>true</b>." : two ? (answer ? "Đúng hai chỗ lệch và chéo nhau: <b>true</b>." : "Hai chỗ lệch nhưng không chéo nhau: <b>false</b>.") : `Có ${d} chỗ lệch: <b>false</b>.`, !d ? "Already identical: <b>true</b>." : two ? (answer ? "Exactly two places, and they match crosswise: <b>true</b>." : "Two places, but not crosswise: <b>false</b>.") : `${d} differing place${es(d)}: <b>false</b>.`], ["So mỗi vị trí một lần: <b>O(n)</b>. Thử mọi cách đổi chỗ thì tốn O(n³).", "Each position is compared once: <b>O(n)</b>. Trying every swap would take O(n³)."], ["Hãy hỏi một thao tác <b>thay đổi được bao nhiêu chỗ</b>. Chỉ các chỗ lệch mới đáng xem. Bài 859 là phiên bản bắt buộc phải đổi đúng một lần.", "Ask <b>how many places one operation can change</b>. Only the differing places matter. Problem 859 is the version where exactly one swap is required."], { ...fin, lines: [!d ? 2 : two ? 6 : 4] });
    return { answer, steps, s, t, c1, c2 };
  },

  draw(st, g, { s, t, c1, c2, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const D = st.D || [], look2 = (v, i) => (st.D === undefined ? "g0" : D.includes(i) ? (i === st.i ? "red#" : "red") : i === st.i ? "g2#" : i < st.upto ? "g2" : "line");
    const A = [...s], B = [...t]; if (st.sort) { A.sort(); B.sort(); note("so", ["cùng xếp theo bảng chữ cái", "both sorted alphabetically"], { size: 13 }); }
    const look3 = (v, i) => (st.sort ? (A[i] === B[i] ? "g3" : "red") : look2(v, i));
    const R1 = cells("a", A, look3, { idx: false }); y += st.sort ? 0 : 24; const R2 = cells("b", B, look3);
    if (st.x) { const [p, q] = D, u = R1.y + R1.h / 2 + 3, w = R2.y - R2.h / 2 - 3; g.line("x1", R1.X(p), u, R1.X(q), w, { c: c1 ? "g2" : "red", w: 3, dash: !c1 }); g.line("x2", R1.X(q), u, R1.X(p), w, { c: c2 ? "g2" : "red", w: 3, dash: !c2 }); note("xl", c1 && c2 ? ["hai đường chéo nối hai chữ giống nhau", "both diagonals join equal letters"] : ["đỏ nét đứt: hai đầu là hai chữ khác nhau", "dashed red: the two ends differ"], { size: 13 }); }
    if (st.D) note("n", [`số chỗ lệch: ${D.length}`, `differing places: ${D.length}`], { size: 16, bold: true, c: D.length ? "red" : "g2" });
    if (st.done || st.show) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
