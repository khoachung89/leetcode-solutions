const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 858, Mirror Reflection. Do not bend the ray, flip the room. Behind every mirror stands a mirrored copy, so the ray becomes one straight line and the answer is just whether two counts are odd or even. Viewers play, pause, step or scrub, switch language, change speed and try random a room up to 9 wide.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 1] },
    ex1: { name: ["Tia kết thúc ở dưới", "It ends at the bottom"], input: [3, 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const p = r(1, 9); return [p, r(1, p)];
  },
  code: [
    ["u = ước chung lớn nhất của p và q", "d = greatest common divisor of p and q"],
    ["ngang = p / u,     dọc = q / u", "across = p / d,     up = q / d"],
    ["ngang chẵn:     về tường trái, trả về 2", "across even:     back on the left wall, return 2"],
    ["dọc lẻ:     góc trên, trả về 1", "up odd:     top corner, return 1"],
    ["dọc chẵn:     góc dưới, trả về 0", "up even:     bottom corner, return 0"],
  ],

  record([p, q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const gc = (a, b) => (b ? gc(b, a % b) : a), u = gc(p, q), a = p / u, b = q / u, answer = a % 2 === 0 ? 2 : b % 2 ? 1 : 0, sm = a <= 9 && b <= 9, nm = [["dưới bên phải", "bottom right"], ["trên bên phải", "top right"], ["trên bên trái", "top left"]], bn = a + b - 2, wd = (v) => (v % 2 ? ["lẻ", "odd"] : ["chẵn", "even"]);
    push(0, ["Tia sáng trong phòng gương", "A ray in a room of mirrors"], [`Phòng vuông cạnh <b>${num(p)}</b>, bốn tường là gương. Tia bắn từ góc dưới bên trái, chạm tường phải ở độ cao <b>${num(q)}</b>. Ba góc kia có đầu thu 0, 1, 2. Tia tới đầu thu nào trước?`, `A square room of side <b>${numE(p)}</b> with mirror walls. A ray leaves the bottom left corner and hits the right wall at height <b>${numE(q)}</b>. The other corners hold receivers 0, 1, 2. Which one is reached first?`], { z: 1, ro: 1 });
    push(0, [`Đầu thu số ${answer}`, `Receiver ${answer}`], [`Ở góc ${nm[answer][0]}${bn ? `, sau ${num(bn)} lần bật lại` : ", tới thẳng luôn"}.`, `In the ${nm[answer][1]} corner${bn ? `, after ${numE(bn)} bounce${es(bn)}` : ", straight away"}.`], { z: a, ro: 1, fin: 1 });
    push(1, ["Lần theo từng lần bật?", "Follow every bounce?"], ["Phải tính điểm chạm, đổi hướng, lo cả trần lẫn sàn, và so số lẻ để biết đã <b>đúng vào góc</b> chưa. Có thể tới gần <b>2.000</b> lần bật.", "You compute each hit, turn the ray, handle ceiling and floor, and compare fractions to see if it is <b>exactly in a corner</b>. There can be nearly <b>2,000</b> bounces."], { z: a, ro: 1 });
    push(2, ["Lật phòng, đừng bẻ tia", "Flip the room, do not bend the ray"], ["Tới gương, hãy tưởng tượng tia <b>đi thẳng</b> sang một căn phòng lật ngược ở phía sau. Khi đó cả đường đi là <b>một đường thẳng</b> trên lưới các phòng.", "At a mirror imagine the ray going <b>straight on</b> into a flipped copy of the room behind it. The whole path becomes <b>one straight line</b> over a grid of rooms."], { z: 1 });
    if (sm) for (let i = 1; i <= a; i++) { const h = q * i, on = h % p === 0; push(2, [`Qua ${i} phòng: cao ${h}`, `${i} room${es(i)} across: height ${h}`], on ? [`${h} chia hết cho ${p}, tức là <b>đúng vào một góc</b>: ngang ${a} phòng, dọc ${b} phòng.`, `${h} is a multiple of ${p}, so this is <b>exactly a corner</b>: ${a} across, ${b} up.`] : [`${h} không chia hết cho ${p}, chưa phải góc. Đi tiếp.`, `${h} is not a multiple of ${p}, no corner yet. Go on.`], { z: i, lines: on ? [0, 1] : [] }); }
    push(2, [`Ngang ${num(a)} là số ${wd(a)[0]}, dọc ${num(b)} là số ${wd(b)[0]}`, `Across ${numE(a)} is ${wd(a)[1]}, up ${numE(b)} is ${wd(b)[1]}`], [`Mỗi lần sang phòng mới thì trái phải đổi chỗ, lên phòng mới thì trên dưới đổi chỗ. Ngang ${wd(a)[0]}: ở tường <b>${a % 2 ? "phải" : "trái"}</b>. Dọc ${wd(b)[0]}: ở <b>${b % 2 ? "trên" : "dưới"}</b>.`, `Each room across swaps left and right, each room up swaps top and bottom. Across ${wd(a)[1]}: the <b>${a % 2 ? "right" : "left"}</b> wall. Up ${wd(b)[1]}: the <b>${b % 2 ? "top" : "bottom"}</b>.`], { z: a, fin: 1, lines: [a % 2 === 0 ? 2 : b % 2 ? 3 : 4] });
    end([`Đầu thu số <b>${answer}</b>.`, `Receiver <b>${answer}</b>.`], ["Chỉ cần một lần tìm ước chung lớn nhất: <b>O(log p)</b>.", "One greatest common divisor is all it takes: <b>O(log p)</b>."], ["Gặp phản xạ, hãy <b>lật không gian</b> để đường gấp khúc thành đường thẳng.", "With reflections, <b>unfold the space</b> so a zigzag becomes a straight line."], { z: a, fin: 1 });
    return { answer, steps, p, q, a, b, sm, answer };
  },

  draw(st, g, { p, q, a, b, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều phòng để vẽ)", "(too many rooms to draw)"]); else { const pts = [0]; for (let i = 1; i <= a; i++) pts.push(i); for (let j = 1; j < b; j++) pts.push((j * a) / b); pts.sort((c, d) => c - d); const fd = (v) => { const k = Math.floor(v + 1e-9), f = v - k; return Math.abs(f) < 1e-9 ? k % 2 : k % 2 ? 1 - f : f; }, S = 104, rx = W / 2 - S / 2, ry = y + 22, lab = (k, x, Y, i, on) => g.box(k, x, Y, 19, 19, { t: String(i), size: 12, bold: true, r: 9.5, c: on ? "g2" : "g3", fill: on ? "solid" : "tint", layer: 2 }); g.text("t1", rx - 16, ry + S / 2, ["phòng thật", "the room"], { size: 12.5, c: "soft", a: "end" }); g.box("rm", W / 2, ry + S / 2, S, S, { r: 0, c: "ink", fill: "none", layer: 0 }); for (let s = 1; s < pts.length; s++) { const c = pts[s - 1], d = pts[s]; if (d > st.z + 1e-9) break; const P = (t) => [rx + fd(t) * S, ry + S - fd((t * b) / a) * S], A = P(c), B = P(d), nw = d > st.z - 1 + 1e-9 && !st.fin; g.line("r" + s, A[0], A[1], B[0], B[1], { c: nw ? "g1" : "g0", w: nw ? 3.5 : 2, arrow: Math.abs(d - st.z) < 1e-9, layer: 1 }); } lab("c0", rx + S, ry + S, 0, st.fin && answer === 0); lab("c1", rx + S, ry, 1, st.fin && answer === 1); lab("c2", rx, ry, 2, st.fin && answer === 2); y = ry + S + 18; note("t2", ["lật ra: mỗi ô là một bản của phòng", "unfolded: each square is a copy of the room"], { size: 12.5, c: "soft" }); const u = Math.min(50, (W - 40) / a, 200 / b), x0 = W / 2 - (a * u) / 2, y0 = y + 14, X = (i) => x0 + i * u, Y = (j) => y0 + (b - j) * u; if (st.ro) g.text("no", W / 2, y0 + (b * u) / 2, ["…", "…"], { size: 16, c: "soft" }); else { for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const on = i < st.z && j < Math.ceil((st.z * b) / a - 1e-9); g.box("g" + i + "_" + j, X(i + 0.5), Y(j + 0.5), u, u, { r: 0, c: on ? "soft" : "line", fill: (i + j) % 2 && on ? "tint" : "none", layer: 0 }); } g.line("ln", X(0), Y(0), X(st.z), Y((st.z * b) / a), { c: "g0", w: 3, arrow: true, layer: 1 }); const R = Math.min(9, u / 2 - 3); if (u > 24) for (let i = 0; i <= a; i++) for (let j = 0; j <= b; j++) { if (i % 2 === 0 && j % 2 === 0) continue; const k = i % 2 === 0 ? 2 : j % 2 ? 1 : 0, e = st.z === a && i === a && j === b; g.box("k" + i + "_" + j, X(i), Y(j), 2 * R, 2 * R, { t: String(k), size: 11, bold: true, r: R, c: e ? "g2" : "g3", fill: e ? "solid" : "pane", layer: 2 }); } else if (st.z === a) lab("ke", X(a), Y(b), answer, true); } y = y0 + b * u + 12; }
    if (st.done) ans([`đầu thu ${answer}`, `receiver ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
