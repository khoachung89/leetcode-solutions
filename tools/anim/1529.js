const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1529, Minimum Suffix Flips. Every flip runs to the end of the row, so everything to the right always holds one same bit. Fix the bits from the left: a flip is needed exactly where the target changes. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["0110100"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["10111"] },
    ex1: { name: ["Đã đúng sẵn", "Already right"], input: ["00000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 1)).join("")];
  },
  code: [
    ["đang có = 0,     đếm = 0", "current = 0,     count = 0"],
    ["với mỗi bit c của target, từ trái sang:", "for each bit c of target, from the left:"],
    ["    c ≠ đang có:", "    c ≠ current:"],
    ["        đếm + 1,     đang có = c          (đảo từ đây tới cuối)", "        count + 1,     current = c          (flip from here to the end)"],
    ["trả về đếm", "return count"],
  ],

  record([t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = t.length, sm = n <= 10, T = [], R = [Array(n <= 10 ? n : 0).fill("0").join("")]; let cur = "0", answer = 0; for (let i = 0; i < n; i++) { const f = t[i] !== cur; if (f) { answer++; cur = t[i]; } if (sm) { const last = R[R.length - 1]; if (f) R.push(last.slice(0, i) + cur.repeat(n - i)); T.push({ i, f, c: answer, row: R[R.length - 1] }); } } const ones = t.split("1").length - 1, z = R[0], e = R[R.length - 1];
    push(0, ["Đảo từ một chỗ tới hết", "Flip from one spot to the end"], ["Ban đầu toàn số 0. Mỗi thao tác chọn một vị trí rồi <b>đảo mọi bit từ đó tới cuối</b>. Ít nhất mấy thao tác để được dãy đích?", "It starts as all 0s. Each move picks a spot and <b>flips every bit from there to the end</b>. What is the fewest moves to reach the target?"], { row: z, k: 0 });
    push(0, answer ? [`Ít nhất ${num(answer)} lần đảo`, `At least ${numE(answer)} flip${es(answer)}`] : ["Không cần đảo", "No flip needed"], answer ? ["Các vạch cam là chỗ bắt đầu đảo.", "The orange marks show where each flip starts."] : ["Đích cũng toàn số 0.", "The target is all 0s too."], { row: e, k: 0, all: 1 });
    push(1, ["Đếm số bit 1 cần tạo?", "Count the 1s to be made?"], ones !== answer ? [`Đích có ${num(ones)} bit 1, nhưng cần ${num(answer)} lần đảo. Mỗi lần đảo <b>kéo theo mọi bit phía sau</b>.`, `The target has ${numE(ones)} one${es(ones)}, yet ${numE(answer)} flip${answer === 1 ? " is" : "s are"} needed. Each flip <b>drags along every bit after it</b>.`] : ["Ở đây tình cờ bằng nhau. Nhưng <b>111</b> chỉ cần 1 lần đảo, vì mỗi lần đảo kéo theo mọi bit phía sau.", "Equal here by chance. But <b>111</b> takes 1 flip, as each flip drags along every bit after it."], { row: z, k: 0 });
    push(2, ["Chốt từng bit từ trái sang", "Settle the bits from the left"], ["Đảo ở chỗ sau <b>không đụng tới</b> bit phía trước. Nên bit đầu tiên còn sai chỉ sửa được bằng cách đảo <b>ngay tại nó</b>.", "A later flip <b>never touches</b> earlier bits. So the first wrong bit can only be fixed by flipping <b>right at it</b>."], { row: z, k: 0, c: 0, lines: [0] });
    if (sm) T.forEach((x) => push(2, x.f ? [`Bit ${x.i + 1} cần ${t[x.i]}: đảo từ đây`, `Bit ${x.i + 1} must be ${t[x.i]}: flip here`] : [`Bit ${x.i + 1} đã là ${t[x.i]}`, `Bit ${x.i + 1} is already ${t[x.i]}`], x.f ? [x.i < n - 1 ? `Phần còn lại cùng đổi thành <b>${t[x.i]}</b>.` : "Đó là bit cuối cùng.", x.i < n - 1 ? `Everything after it becomes <b>${t[x.i]}</b> too.` : "That was the last bit."] : ["Để yên, đảo là làm sai nó.", "Leave it, a flip would spoil it."], { row: x.row, k: x.i + 1, i: x.i, f: x.f, c: x.c, lines: x.f ? [1, 2, 3] : [1, 2] })); else push(2, ["Một lượt từ trái sang", "One pass from the left"], ["Không cần đảo thật: chỉ nhớ phần sau đang là bit gì.", "No real flipping: just remember which bit the rest holds."], { row: "", k: 0, lines: [1, 2, 3] });
    end([`Ít nhất <b>${num(answer)}</b> lần đảo.`, `At least <b>${numE(answer)}</b> flip${es(answer)}.`], ["Chỉ nhớ một bit: <b>O(n)</b>.", "Only one bit to remember: <b>O(n)</b>."], ["Đáp án là số lần đích <b>đổi bit</b>, tính cả số 0 tưởng tượng ở trước.", "The answer is how often the target <b>changes</b>, counting an imaginary 0 in front."], { row: e, k: 0, all: 1, lines: [4] });
    return { answer, steps, t: sm ? t : "", n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { t, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const sw = 66, u = Math.min(44, (W - sw - 14) / n), x0 = (W + sw) / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y0 = y + 24, y1 = y0 + 62; g.text("l0", x0 - 14, y0 + 5, ["đích", "target"], { size: 14.5, c: "soft", a: "end" }); g.text("l1", x0 - 14, y1 + 5, ["đang có", "now"], { size: 14.5, c: "soft", a: "end" }); const L = (v, i, key, yy, now) => g.box(key + i, X(i), yy, u - 6, 38, { t: v, size: 18, bold: true, r: 7, c: v === "1" ? "g0" : "line", fill: v === "1" ? "tint" : "pane", on: now }); [...t].forEach((v, i) => L(v, i, "t", y0, st.i === i)); [...st.row].forEach((v, i) => { const ok = i < st.k, fl = st.f && i >= st.i; g.box("r" + i, X(i), y1, u - 6, 38, { t: v, size: 18, bold: true, r: 7, c: fl ? "g1" : ok || st.all ? "g2" : v === "1" ? "g0" : "line", fill: fl || ok || st.all || v === "1" ? "tint" : "pane", on: st.i === i }); }); if (st.f) g.line("ar", X(st.i) - u / 2 + 3, y1 + 28, x0 + n * u - 4, y1 + 28, { c: "g1", w: 3, arrow: n - st.i > 1 }); if (st.all) for (let i = 0; i < n; i++) if (t[i] !== (i ? t[i - 1] : "0")) g.line("m" + i, x0 + i * u, y0 - 22, x0 + i * u, y1 + 22, { c: "g1", w: 3, layer: 2 }); y = y1 + 40; if (st.c != null) chips("sc", [g.t(["đã đảo: ", "flips: "]) + st.c], () => "g1", { size: 15.5, h: 32 }); }
    if (st.done) ans([`${out} lần đảo`, outE]);
    g.text("floor", 0, y, "");
  },
};
