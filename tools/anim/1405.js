const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1405, Longest Happy String. Write the letter with the most copies left. Only when it already stands twice at the end does the second most common letter step in as a wall. The string stops when just one kind of letter remains and it is blocked. Viewers play, pause, step or scrub, switch language, change speed and try random small letter counts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2, 1, 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 1, 7] },
    ex1: { name: ["Dùng hết mọi chữ", "Every letter used"], input: [3, 2, 3] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 5), r(0, 5), r(1, 7)];
  },
  code: [
    ["lặp:", "repeat:"],
    ["    chọn chữ còn nhiều nhất", "    take the letter with the most left"],
    ["    nếu nó đã đứng hai lần ở cuối:     lấy chữ còn nhiều thứ hai", "    if it already stands twice at the end:     take the second most common"],
    ["    chữ đó đã hết     →     trả về chuỗi", "    none of it left     →     return the string"],
    ["    viết chữ đó,     bớt đi 1", "    write it,     one fewer left"],
  ],

  record([a, b, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = "abc", C0 = [a, b, c], L = [a, b, c], T = [], sm = a + b + c <= 16; let s = "", stop = null; while (true) { const o = [0, 1, 2].sort((x, y) => L[y] - L[x] || x - y); let q = 0, blk = false; if (s.length >= 2 && s[s.length - 1] === N[o[0]] && s[s.length - 2] === N[o[0]]) { q = 1; blk = L[o[0]] > 0; } const z = o[q]; if (L[z] === 0) { stop = { left: L[o[0]], ch: N[o[0]] }; break; } L[z]--; s += N[z]; T.push({ z, blk, top: o[0], L: [...L] }); } const answer = s, srt = [...C0].sort((x, y) => y - x), lim = Math.min(a + b + c, 2 * (srt[1] + srt[2] + 1) + srt[1] + srt[2]); if (s.length !== lim || /(.)\1\1/.test(s)) throw new Error("not optimal"); const h = s.length, cap = h < a + b + c, sh = sm ? `<b>${s}</b>` : "";
    push(0, ["Ghép chuỗi dài nhất, không có ba chữ giống nhau liền nhau", "Longest string without three equal letters in a row"], [`Có tối đa <b>${num(a)}</b> chữ a, <b>${num(b)}</b> chữ b, <b>${num(c)}</b> chữ c. Không được viết <b>aaa</b>, <b>bbb</b> hay <b>ccc</b>.`, `At most <b>${numE(a)}</b> a's, <b>${numE(b)}</b> b's and <b>${numE(c)}</b> c's. No <b>aaa</b>, <b>bbb</b> or <b>ccc</b>.`], { k: 0, L: C0 });
    push(0, [`Dài nhất ${num(h)} chữ`, `${numE(h)} letter${es(h)} at best`], cap ? [`${sh} Còn thừa ${num(stop.left)} chữ ${stop.ch}. Có thể có đáp án khác cũng dài như vậy.`, `${sh} ${numE(stop.left)} ${stop.ch}${stop.left > 1 ? "'s" : ""} left over. Other answers of this length may exist.`] : [`${sh} Dùng hết mọi chữ. Có thể có đáp án khác.`, `${sh} Every letter is used. Other answers may exist.`], { k: T.length, L: [...L] });
    const bad = (() => { const M = [...C0]; let t = "", i = 0; for (let g = 0; g < 400 && i < 3; ) { let w = 0; for (let j = 0; j < 3; j++) { const e = (j + i) % 3; } const o = [0, 1, 2].filter((x) => M[x] > 0 && !t.endsWith(N[x] + N[x])).sort((x, y) => M[x] - M[y] || x - y); if (!o.length) break; M[o[0]]--; t += N[o[0]]; g++; } return t; })();
    push(1, ["Dùng chữ hiếm trước cho hết?", "Use up the rare letters first?"], bad.length < h && sm ? [`Được <b>${bad}</b>, chỉ ${bad.length} chữ. Chữ hiếm là <b>vách ngăn</b> giữa các chữ nhiều, đừng phí.`, `That gives <b>${bad}</b>, only ${bad.length} letters. Rare letters are the <b>walls</b> between the common ones, so do not waste them.`] : ["Chữ hiếm là <b>vách ngăn</b> giữa các chữ nhiều. Dùng sớm quá thì về sau thiếu vách.", "Rare letters are the <b>walls</b> between the common ones. Spend them too early and walls run out later."], { k: 0, L: C0, bad: sm && bad.length < h ? 1 : 0 });
    push(2, ["Viết chữ còn nhiều nhất", "Write the letter with the most left"], ["Chuỗi phải dừng luôn là vì chữ nhiều nhất bị cấm. Nên <b>tiêu nó sớm</b>, chỉ chen chữ khác khi nó đã đứng hai lần ở cuối.", "The string always ends because the most common letter is blocked. So <b>spend it early</b>, and use another only when it already stands twice at the end."], { k: 0, L: C0, lines: [0, 1, 2] });
    if (sm) T.forEach((t, i) => push(2, t.blk ? [`${N[t.top]} bị cấm: chen ${N[t.z]}`, `${N[t.top]} is blocked: use ${N[t.z]}`] : [`Viết ${N[t.z]}`, `Write ${N[t.z]}`], t.blk ? [`Cuối chuỗi đã là ${N[t.top]}${N[t.top]}. Chữ ${N[t.z]} làm vách ngăn.`, `The string ends in ${N[t.top]}${N[t.top]}. One ${N[t.z]} serves as a wall.`] : ["Chữ này được viết và còn nhiều nhất.", "It is allowed and has the most left."], { k: i + 1, L: t.L, z: t.z, bk: t.blk ? t.top : -1, lines: t.blk ? [2, 4] : [1, 4] })); else push(2, ["Lặp tới khi không viết được nữa", "Repeat until nothing can be written"], ["Mỗi bước một chữ.", "One letter per step."], { k: 0, L: C0, lines: [1, 2, 4] });
    push(2, ["Dừng", "Stop"], cap ? [`Chỉ còn chữ ${stop.ch} và nó bị cấm. ${num(srt[1] + srt[2])} vách chia ra ${num(srt[1] + srt[2] + 1)} khe, mỗi khe tối đa 2 chữ, nên <b>không thể dài hơn</b>.`, `Only ${stop.ch} remains and it is blocked. ${numE(srt[1] + srt[2])} wall${es(srt[1] + srt[2])} make ${numE(srt[1] + srt[2] + 1)} gap${es(srt[1] + srt[2] + 1)} of at most 2 letters each, so <b>nothing longer exists</b>.`] : ["Mọi chữ đã dùng hết.", "All letters are used."], { k: T.length, L: [...L], lines: [3] });
    end([`${sh} dài <b>${num(h)}</b> chữ.`, `${sh} ${numE(h)} letter${es(h)}.`], ["Mỗi bước viết một chữ: <b>O(a + b + c)</b>.", "One letter per step: <b>O(a + b + c)</b>."], ["Thứ <b>nhiều nhất</b> là thứ gây kẹt. Tiêu nó trước, để dành thứ khác làm vách.", "The <b>most common</b> item causes the jam. Spend it first and save the rest as walls."], { k: T.length, L: [...L], lines: [3] });
    return { answer, steps, C: C0, s: sm ? s : "", bd: sm ? bad : "", sm, out: num(h), outE: numE(h), answer };
  },

  draw(st, g, { C, s, bd, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều chữ để vẽ)", "(too many letters to draw)"]); else { const CL = ["g1", "g3", "g0"], mx = Math.max(...C, 1), u = Math.min(30, (W - 90) / mx), h = 32, x0 = Math.max(56, W / 2 - (mx * u) / 2 - 6); [0, 1, 2].forEach((i) => { const yy = y + 18 + i * h, bk = st.bk === i; g.text("n" + i, x0 - 12, yy, "abc"[i], { size: 17, bold: true, c: CL[i], a: "end" }); for (let q = 0; q < C[i]; q++) { const on = q < st.L[i]; g.box("c" + i + "_" + q, x0 + (q + 0.5) * u, yy, u - 5, 25, { t: on ? "abc"[i] : "", size: 14.5, bold: true, r: 6, c: on ? CL[i] : "line", fill: on ? "tint" : "none", dash: !on }); } if (bk) g.line("bk", x0 - 32, yy, x0 - 8, yy, { c: "red", w: 3, layer: 2 }); }); y += 3 * h + 14; const t = st.bad ? bd : s.slice(0, st.k), n = Math.max(s.length, 1), w = Math.min(34, (W - 14) / n), xs = W / 2 - (n * w) / 2; for (let i = 0; i < n; i++) { const c = t[i], z = c ? "abc".indexOf(c) : -1; g.box("s" + i, xs + (i + 0.5) * w, y + 18, w - 4, 34, { t: c || "", size: w < 26 ? 15 : 17, bold: true, r: 6, c: c ? CL[z] : "line", fill: c ? "tint" : "pane", dash: !c, on: !!c && !st.done && st.z != null && i === st.k - 1 }); } y += 42; }
    if (st.done) ans([`${out} chữ`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
