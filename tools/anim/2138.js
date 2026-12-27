const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2138, Divide a String Into Groups of Size k. Walk through the text k letters at a time and top up every piece with k minus its length fill letters. For full pieces that is zero, so no special case is needed. Viewers play, pause, step or scrub, switch language, change speed and try random texts of 4 to 12 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcdefghij", 3, "x"] },
    ex1: { name: ["Chia vừa khít", "A perfect fit"], input: ["hello", 5, "z"] },
    ex2: { name: ["Nhóm dài hơn cả xâu", "Groups longer than the text"], input: ["ab", 5, "z"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 12), () => "abcdeghiklmnoprstu"[r(0, 17)]).join(""), r(2, 5), "x"];
  },
  code: [
    "groups = []",
    "for i in range(0, len(s), k):",
    "    part = s[i:i + k]",
    "    groups.append(part + fill * (k - len(part)))",
    "return groups",
  ],

  record([s, k, fill]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, answer = [], N = Math.ceil(n / k), full = Math.floor(n / k), lack = N * k - n;
    push(0, [`Cắt “${s}” thành nhóm ${k} chữ`, `Cut “${s}” into groups of ${k}`], [`Cắt từ trái sang phải. Nhóm cuối mà thiếu thì <b>thêm chữ “${fill}”</b> vào bên phải cho đủ ${k}.`, `Cut from left to right. If the last group is short, <b>add “${fill}”</b> on its right until it has ${k}.`], { m: 0, f: 0 });
    push(0, [`Được ${N} nhóm`, `The result has ${N} group${es(N)}`], lack ? [`Nhóm cuối phải thêm <b>${lack}</b> chữ “${fill}”.`, `The last group needs <b>${lack}</b> “${fill}”.`] : ["Chia vừa khít, không phải thêm chữ nào.", "It fits exactly, so nothing is added."], { m: N, f: 1, show: true });
    push(1, [`Cứ lấy ${n} chia ${k} ra số nhóm?`, `Is the number of groups just ${n} ÷ ${k}?`], lack ? [`Chia nguyên được ${full} nhóm, chỉ chứa ${full * k} chữ. <b>Mất</b> ${n - full * k} chữ cuối: “${s.slice(full * k)}”.`, `Whole division gives ${full} group${es(full)} holding ${full * k} letters. The last ${n - full * k === 1 ? "letter is" : `${n - full * k} letters are`} <b>lost</b>: “${s.slice(full * k)}”.`] : ["Ở đây vừa khít nên đúng. Nhưng còn dư chữ thì chia nguyên làm <b>mất nhóm cuối</b>.", "It fits here, so that works. With letters left over, whole division <b>loses the last group</b>."], { m: 0, f: 0, lost: lack ? full * k : undefined });
    push(1, ["Bước nhảy k, nhóm nào cũng bù cho đủ", "Step by k and top up every group"], [`Luôn thêm <b>k − độ dài</b> chữ “${fill}”. Nhóm đã đủ thì con số này là 0, nên <b>không cần xét riêng</b> nhóm cuối.`, `Always add <b>k − length</b> letters “${fill}”. For a full group that is 0, so the last group is <b>not a special case</b>.`], { m: 0, f: 0 });
    push(2, ["Chưa có nhóm nào", "No groups yet"], [`Vị trí bắt đầu sẽ là 0, ${k}, ${2 * k}, … cho tới khi hết xâu.`, `The starts will be 0, ${k}, ${2 * k}, … until the text runs out.`], { m: 0, f: 0, show: true, lines: [0] });
    for (let i = 0; i < n; i += k) { const p = s.slice(i, i + k), need = k - p.length, q = i / k; push(2, [`Cắt từ vị trí ${i}: “${p}”`, `Cut from position ${i}: “${p}”`], need ? [`Xâu hết sớm, chỉ được <b>${p.length}</b> chữ.`, `The text runs out, leaving only <b>${p.length}</b> letter${es(p.length)}.`] : [`Đủ ${k} chữ, bù thêm ${k} − ${k} = 0.`, `All ${k} letter${es(k)}, so add ${k} − ${k} = 0.`], { m: q + 1, f: 0, now: q, show: true, lines: need ? [1, 2] : [1, 2, 3] }); answer.push(p + fill.repeat(need)); if (need) push(2, [`Thêm ${need} chữ “${fill}”: “${answer.at(-1)}”`, `Add ${need} “${fill}”: “${answer.at(-1)}”`], [`Bù ${k} − ${p.length} = <b>${need}</b> chữ ở bên phải.`, `Fill in ${k} − ${p.length} = <b>${need}</b> on the right.`], { m: q + 1, f: 1, now: q, show: true, lines: [3] }); }
    let t = s; while (t.length % k) t += fill; const plain = t.match(new RegExp(`.{${k}}`, "g")); if (String(plain) !== String(answer)) throw new Error("recorded run differs from padding first");
    end([`<b>${N}</b> nhóm, nhóm nào cũng đủ ${k} chữ.`, `<b>${N}</b> group${es(N)}, ${N === 1 ? "" : "each "}with exactly ${k} letter${es(k)}.`], ["Mỗi chữ được chép một lần: <b>O(n + k)</b>.", "Each letter is copied once: <b>O(n + k)</b>."], ["Số nhóm là phép chia <b>làm tròn lên</b>: (n + k − 1) // k. Tìm một công thức đúng cho mọi nhóm thay vì viết riêng nhóm cuối.", "The number of groups is a division <b>rounded up</b>: (n + k − 1) // k. Find one formula for every group instead of a special last case."], { m: N, f: 1, show: true, lines: [4] });
    return { answer, steps, s, k, fill, N };
  },

  draw(st, g, { s, k, fill, N, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = s.length, c = Math.min(42, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, gc = Math.min(42, (W - 20) / k), GX = (j) => W / 2 + (j - (k - 1) / 2) * gc, top = 78, h = 40, GY = (q) => top + h / 2 + q * h;
    [...s].forEach((ch, i) => { const q = Math.floor(i / k), j = i % k, moved = q < st.m; g.box("o" + i, X(i), 22, c - 5, 34, { t: "", c: "line", fill: "none", dash: true, r: 6, layer: 0 }); g.text("i" + i, X(i), 50, i, { size: 12.5, c: j || st.part < 2 ? "soft" : "g1", bold: !j && st.part > 1 }); g.box("e" + i, moved ? GX(j) : X(i), moved ? GY(q) : 22, (moved ? gc : c) - 5, 34, { t: ch, size: Math.min(19, (moved ? gc : c) * .55), bold: true, r: 6, ...look(st.lost !== undefined && i >= st.lost ? "red#" : st.now === q ? "g1#" : moved ? "g2#" : "g0") }); });
    if (st.show) { for (let q = 0; q < N; q++) for (let j = 0; j < k; j++) { const i = q * k + j; g.box("q" + i, GX(j), GY(q), gc - 5, 34, { t: "", c: "line", fill: "none", dash: true, r: 6, layer: 0 }); if (i >= n && st.f && q < st.m) g.box("f" + i, GX(j), GY(q), gc - 5, 34, { t: fill, size: Math.min(19, gc * .55), bold: true, r: 6, ...look("g3#") }); } y = top + N * h + 4; } else y = 64;
    if (st.f && N * k > n) note("lg", [`tím: chữ “${fill}” thêm vào`, `purple: the added “${fill}”`], { size: 13.5, bold: true, c: "g3" });
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
