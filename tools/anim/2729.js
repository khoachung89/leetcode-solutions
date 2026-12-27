const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2729, Check if The Number is Fascinating. Write n, 2n and 3n side by side; the number is fascinating when the result has exactly nine digits and uses each of 1 to 9 once. Viewers play, pause, step or scrub, switch language, change speed and try random three-digit numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [267] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [192] },
    ex1: { name: ["Quá dài", "Too long"], input: [345] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 2) ? r(100, 360) : [192, 219, 273, 327][r(0, 3)]];
  },
  code: [
    "joined = str(n) + str(2 * n) + str(3 * n)",
    "return len(joined) == 9 and set(joined) == set(\"123456789\")",
  ],

  record([n]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [n, 2 * n, 3 * n].map(String), J = P.join(""), answer = [...J].sort().join("") === "123456789", kinds = new Set(J).size, zero = J.includes("0"), dup = [..."123456789"].filter((d) => J.split(d).length > 2), miss = [..."123456789"].filter((d) => !J.includes(d));
    const why = J.length !== 9 ? [`Chuỗi có tới ${J.length} chữ số.`, `It has ${J.length} digits.`] : zero ? [`Có chữ số 0, và thiếu ${miss.join(", ")}.`, `It contains a 0, and ${miss.join(", ")} ${miss.length === 1 ? "is" : "are"} missing.`] : [`Lặp chữ số ${dup.join(", ")}.`, `It repeats ${dup.join(", ")}.`];
    push(0, [`${n} có “hấp dẫn” không?`, `Is ${n} “fascinating”?`], ["Viết liền n, 2n và 3n. Số hấp dẫn khi chuỗi đó có <b>mỗi chữ số từ 1 tới 9 đúng một lần</b> và không có số 0.", "Write n, 2n and 3n in a row. The number is fascinating if that has <b>each digit from 1 to 9 exactly once</b> and no 0."], { k: 1 });
    push(0, answer ? ["Có", "Yes"] : ["Không", "No"], answer ? [`${P.join(", ")}: đủ 1 tới 9, không lặp.`, `${P.join(", ")}: all of 1 to 9, none repeated.`] : why, { k: 3, v: 1 });
    push(1, ["Chín chữ số khác nhau là đủ?", "Are nine different digits enough?"], J.length === 9 && kinds === 9 && zero ? [`${J} có đúng 9 chữ số khác nhau mà vẫn <b>hỏng</b>: số <b>0</b> chiếm mất chỗ của số ${miss[0]}.`, `${J} has nine different digits and still <b>fails</b>: a <b>0</b> has taken the place of ${miss[0]}.`] : ["Chưa. Với 267 ta được 267534801: chín chữ số khác nhau, nhưng số <b>0</b> chiếm mất chỗ của số 9.", "No. 267 gives 267534801: nine different digits, but a <b>0</b> has taken the place of the 9."], { k: 3, z: 1 });
    push(1, ["Hai điều phải kiểm tra", "Two things to check"], ["Chuỗi dài <b>đúng 9</b>, và tập chữ số <b>đúng bằng</b> {1, …, 9}. Chín chỗ cho chín chữ số thì không thể lặp.", "The string is <b>exactly 9</b> long, and its set of digits <b>equals</b> {1, …, 9}. Nine places for nine digits leave no room for repeats."], { k: 1 });
    P.forEach((p, i) => push(2, i ? [`${i + 1} × ${n} = ${p}`, `${i + 1} × ${n} = ${p}`] : [`Viết ${n}`, `Write ${n}`], i ? [p.length > 3 ? "Số này có tới <b>bốn</b> chữ số." : `Viết tiếp vào sau. Chuỗi dài ${P.slice(0, i + 1).join("").length}.`, p.length > 3 ? "This one has <b>four</b> digits." : `Append it. The string is ${P.slice(0, i + 1).join("").length} long.`] : ["Ba chữ số đầu của chuỗi.", "The first three digits of the string."], { k: i + 1, i, lines: [0] }));
    if (J.length !== 9) push(2, [`Dài ${J.length}, không phải 9: hỏng`, `Length ${J.length}, not 9: it fails`], ["Dài hơn 9 thì chắc chắn có chữ số lặp hoặc số 0. Khỏi xem tiếp.", "More than 9 digits must hold a repeat or a 0. No need to go on."], { k: 3, v: 1, lines: [1] });
    else { push(2, ["Dài đúng 9", "Exactly 9 long"], ["Giờ xem từng chữ số xuất hiện mấy lần.", "Now see how often each digit appears."], { k: 3, cnt: Array(10).fill(0), lines: [1] });
      const cnt = Array(10).fill(0); P.forEach((p, i) => { for (const d of p) cnt[d]++; const odd = [...new Set(p)].filter((d) => +d === 0 || cnt[d] > 1); push(2, [`Đánh dấu ${[...p].join(", ")}`, `Mark ${[...p].join(", ")}`], odd.length ? [odd.map((d) => (+d === 0 ? "Có số <b>0</b>" : `Số <b>${d}</b> bị lặp`)).join(". ") + ".", odd.map((d) => (+d === 0 ? "There is a <b>0</b>" : `<b>${d}</b> is repeated`)).join(". ") + "."] : ["Chưa có gì sai.", "Nothing wrong so far."], { k: 3, i, cnt: [...cnt], lines: [1] }); });
      push(2, answer ? ["Đủ 1 tới 9, mỗi số một lần", "All of 1 to 9, once each"] : ["Không khớp với 1, 2, …, 9", "It does not match 1, 2, …, 9"], answer ? ["Mọi ô đều đúng.", "Every box is right."] : why, { k: 3, cnt: [...cnt], v: 1, lines: [1] }); }
    const L = steps.at(-1);
    end(answer ? ["Số hấp dẫn: <b>true</b>.", "Fascinating: <b>true</b>."] : ["Không hấp dẫn: <b>false</b>.", "Not fascinating: <b>false</b>."], ["Chuỗi dài nhất 11 chữ số: <b>O(1)</b>.", "At most 11 digits: <b>O(1)</b>."], ["“Mỗi thứ đúng một lần” = <b>đúng độ dài</b> và <b>đúng tập hợp</b>. Chỉ đếm số loại khác nhau thì chưa đủ.", "“Each exactly once” means the <b>right length</b> and the <b>right set</b>. Counting distinct items is not enough."], { k: 3, v: 1, cnt: L.cnt, lines: [1] });
    return { answer, steps, P, J, n };
  },

  draw(st, g, { P, J, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const len = J.length, p = Math.min(38, (W - 34) / len), gap = 9, x0 = (W - len * p - 2 * gap) / 2; let q = 0; const seen = {};
    P.forEach((s, i) => { const w = s.length * p, a = x0 + q * p + i * gap; g.text("nm" + i, a + w / 2, y + 9, ["n", "2n", "3n"][i], { size: 14, bold: true, c: i === st.i ? "g1" : "ink", dim: i >= st.k }); [...s].forEach((d, j) => { const b = d === "0" || seen[d]; seen[d] = 1; const on = i < st.k; let c = "g0"; if (st.z || (st.v && !answer)) c = b && !(st.z && d !== "0") ? "red" : "g0"; else if (st.v) c = "g2"; else if (i === st.i) c = "g1"; g.box("d" + (q + j), a + (j + .5) * p, y + 40, p - 4, 38, { t: on ? d : "", size: Math.min(20, p * .56), bold: true, r: 6, c: on ? c : "line", fill: !on ? "pane" : c === "g0" ? "tint" : "solid", ink: on && c !== "g0" ? undefined : "ink", dash: !on }); }); q += s.length; });
    y += 70;
    if (st.k === 3) note("ln", [`dài ${len}`, `length ${len}`], { size: 14.5, bold: true, c: len === 9 ? "ink" : "red" });
    if (st.cnt) table("c", [st.cnt], (v, i, j) => (j === 0 ? (v ? "red#" : "line-") : v > 1 ? "red#" : v ? (st.v && answer ? "g2#" : "g0") : st.v ? "red!" : "line"), { top: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], max: 40 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
