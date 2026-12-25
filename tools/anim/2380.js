const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2380, Time Needed to Rearrange a Binary String. Follow each 1 as it walks left. It must pass every 0 in front of it, one per second, and it can never catch the 1 ahead, so it arrives at least one second later. Viewers play, pause, step or scrub, switch language, change speed and try random short strings of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["0100011"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["0110101"] },
    ex1: { name: ["Bị chặn liên tục", "A traffic jam"], input: ["0001111"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => r(0, 1)).join("")];
  },
  code: [
    ["số0 = 0,     giờ = 0", "zeros = 0,     time = 0"],
    ["với mỗi ký tự c, từ trái sang:", "for each character c, left to right:"],
    ["    c là 0:     số0 += 1", "    c is 0:     zeros += 1"],
    ["    c là 1 và số0 > 0:     giờ = max(giờ + 1,   số0)", "    c is 1 and zeros > 0:     time = max(time + 1,   zeros)"],
    ["trả về giờ          (lúc số 1 cuối cùng tới nơi)", "return time          (when the last 1 arrives)"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 9, O = []; let z = 0, t = 0; for (let i = 0; i < n; i++) { if (s[i] === "0") z++; else if (z > 0) { const a = t + 1, first = t === 0; t = Math.max(t + 1, z); O.push({ i, z, a, t, first }); } else O.push({ i, z: 0, t: 0 }); } const answer = t, Rw = []; if (sm) { let c = [...s], ids = []; c.forEach((x, i) => { if (x === "1") ids.push(i); }); Rw.push([...ids]); for (let k = 0; k < answer; k++) { const p = Rw[k], set = new Set(p); Rw.push(p.map((x) => (x > 0 && !set.has(x - 1) ? x - 1 : x))); } } const mv = O.filter((o) => o.z > 0), lz = mv.length ? mv[mv.length - 1].z : 0;
    push(0, ["Mỗi giây, mọi 01 đổi thành 10", "Each second every 01 becomes 10"], ["Tất cả các cặp 01 đổi <b>cùng lúc</b>. Bao nhiêu giây thì hết cặp 01?", "All pairs 01 flip <b>at the same time</b>. How many seconds until none is left?"], { rows: 1 });
    push(0, [`${num(answer)} giây`, `${numE(answer)} second${es(answer)}`], answer ? ["Mỗi lần đổi, một số 1 <b>bước sang trái</b> một ô. Cuối cùng các số 1 dồn hết về trái.", "Each flip moves a 1 <b>one step left</b>. In the end all the 1s stand on the left."] : ["Các số 1 đã đứng hết bên trái.", "All the 1s already stand on the left."], { rows: answer + 1, all: true });
    push(1, ["Đếm số 0 trước số 1 cuối?", "Count the 0s before the last 1?"], lz < answer ? [`Được ${num(lz)}, nhưng cần ${num(answer)} giây. Số 1 đi sau bị <b>số 1 phía trước chặn lại</b>.`, `That gives ${numE(lz)}, but it takes ${numE(answer)}. A 1 behind gets <b>blocked by the 1 ahead</b>.`] : ["Lần này đúng, nhưng số 1 đi sau có thể bị <b>số 1 phía trước chặn lại</b>.", "It works here, but a 1 behind may get <b>blocked by the 1 ahead</b>."], { rows: answer + 1, all: true, wr: true });
    if (sm) { if (!O.length) push(2, ["Không có số 1 nào", "There is no 1"], ["Không có gì phải đi.", "Nothing has to move."], { rows: 1, lines: [0, 1, 2] }); O.forEach((o, k) => push(2, o.z ? [`Số 1 thứ ${k + 1} tới nơi ở giây ${o.t}`, `1 number ${k + 1} arrives at second ${o.t}`] : [`Số 1 thứ ${k + 1} không phải đi`, `1 number ${k + 1} stays put`], !o.z ? ["Trước nó không có số 0 nào.", "There is no 0 in front of it."] : o.first ? [`Phải vượt ${o.z} số 0, không ai chặn: <b>${o.t}</b> giây.`, `It passes ${o.z} zero${es(o.z)} with nobody ahead: <b>${o.t}</b> second${es(o.t)}.`] : [`Vượt ${o.z} số 0 cần ${o.z} giây; sau số 1 phía trước ít nhất 1 giây là ${o.a}. Lấy số lớn: <b>${o.t}</b>.`, `Passing ${o.z} zero${es(o.z)} takes ${o.z}; one second after the 1 ahead is ${o.a}. Take the larger: <b>${o.t}</b>.`], { rows: answer + 1, k, hold: o.z > 0 && !o.first && o.a > o.z, q: O.slice(0, k + 1).map((x) => x.t), lines: [1, 2, 3] })); }
    else push(2, ["Tính từng số 1", "Work out each 1"], ["Lấy số lớn hơn giữa <b>số 0 phải vượt</b> và <b>giờ của số 1 trước + 1</b>.", "Take the larger of <b>zeros to pass</b> and <b>the previous time + 1</b>."], { lines: [1, 2, 3] });
    end([`Số 1 cuối cùng tới nơi ở giây <b>${num(answer)}</b>.`, `The last 1 arrives at second <b>${numE(answer)}</b>.`], ["Đi qua chuỗi một lượt: <b>O(n)</b>.", "One pass over the string: <b>O(n)</b>."], ["Đừng mô phỏng cả đám: hỏi <b>từng phần tử khi nào tới đích</b>.", "Do not simulate the crowd: ask <b>when each one arrives</b>."], { rows: answer + 1, all: true, q: O.map((x) => x.t), lines: [4] });
    return { answer, steps, s: sm ? s : "", n, sm, Rw, OT: sm ? O.map((o) => o.t) : [], out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, n, sm, Rw, OT, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const kd = ["g0", "g1", "g3", "g2", "g4"], h = Math.min(30, 230 / (answer + 1)), cw = Math.min(34, (W - 72) / n), x0 = W / 2 + 22 - (cw * n) / 2, X = (i) => x0 + (i + 0.5) * cw, y0 = y + h / 2, bh = h - 5; for (let q = 0; q <= answer; q++) { const cy = y0 + q * h, sh = q < st.rows; g.text("t" + q, x0 - 30, cy, ["giây " + q, "sec " + q], { size: 12, c: sh ? "soft" : "line", a: "middle" }); for (let i = 0; i < n; i++) { const k = sh ? Rw[q].indexOf(i) : -1; const cur = st.k != null; const hot = k >= 0 && (st.all || k === st.k || (!cur && q < st.rows)), arr0 = k >= 0 && OT[k] === q && q > 0 && hot && !(st.rows === 1); g.box(`c${q}_${i}`, X(i), cy, cw - 4, bh, { t: sh ? (k >= 0 ? "1" : "0") : "", size: Math.min(14, bh - 6), bold: k >= 0, r: 5, c: k < 0 ? "line" : hot ? kd[k % 5] : "soft", ink: k < 0 && sh ? "soft" : undefined, fill: k < 0 ? "none" : hot ? "tint" : "pane", on: arr0 && (st.k === k || st.all) }); } } if (st.rows > 1) OT.forEach((_, k) => { if (!(st.all || st.k === k)) return; for (let q = 0; q < answer && q < OT[k]; q++) g.line(`p${k}_${q}`, X(Rw[q][k]), y0 + q * h + bh / 2, X(Rw[q + 1][k]), y0 + (q + 1) * h - bh / 2, { c: Rw[q][k] === Rw[q + 1][k] ? "red" : kd[k % 5], w: 2.6, layer: 2 }); }); y = y0 + answer * h + h / 2 + 4; if (st.q && st.q.length && !st.done) chips("q", st.q.map((v) => [`giây ${v}`, `sec ${v}`]), (_, i) => kd[i % 5] + (i === st.k ? "!" : ""), { size: 12.5, h: 24 }); }
    if (st.done) ans([`${out} giây`, `${outE} second${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
