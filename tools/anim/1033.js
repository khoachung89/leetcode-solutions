const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1033, Moving Stones Until Consecutive. Only the two gaps matter. Creeping in one slot at a time uses up every empty slot; jumping straight in needs two moves at most, or one when a gap is tiny. Viewers play, pause, step or scrub, switch language, change speed and try random three stones on a line.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [9, 2, 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 2, 5] },
    ex1: { name: ["Hở đúng một ô", "A gap of one slot"], input: [3, 8, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const s = new Set(); while (s.size < 3) s.add(r(1, 13)); return [...s].sort(() => r(0, 1) - 0.5);
  },
  code: [
    ["xếp ba vị trí: x < y < z", "sort the positions: x < y < z"],
    ["nhiều nhất = z − x − 2          (số ô trống ở giữa)", "most = z − x − 2          (empty slots in between)"],
    ["z − x = 2:     ít nhất = 0", "z − x = 2:     least = 0"],
    ["y − x ≤ 2 hoặc z − y ≤ 2:     ít nhất = 1", "y − x ≤ 2 or z − y ≤ 2:     least = 1"],
    ["còn lại:     ít nhất = 2", "otherwise:     least = 2"],
  ],

  record([a, b, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const [x, y, z] = [a, b, c].sort((p, q) => p - q), most = z - x - 2, g1 = y - x - 1, g2 = z - y - 1, least = z - x === 2 ? 0 : y - x <= 2 || z - y <= 2 ? 1 : 2, answer = [least, most], S0 = [x, y, z], sm = z - x <= 13, MM = [], LM = []; if (sm) { let p = [...S0]; while (p[2] - p[1] > 1) { p = [p[0], p[1], p[2] - 1]; MM.push({ e: 2, p }); } while (p[1] - p[0] > 1) { p = [p[0] + 1, p[1], p[2]]; MM.push({ e: 0, p }); } if (MM.length !== most) throw new Error("most"); if (least === 1) { if (g1 === 0) LM.push({ e: 2, p: [x, y, y + 1] }); else if (g2 === 0) LM.push({ e: 0, p: [y - 1, y, z] }); else if (g1 === 1) LM.push({ e: 2, p: [x, y, x + 1] }); else LM.push({ e: 0, p: [y + 1, y, z] }); } else if (least === 2) { LM.push({ e: 2, p: [x, y, y + 1] }, { e: 0, p: [y - 1, y, y + 1] }); } }
    push(0, ["Ba viên đá, dời cho tới khi liền nhau", "Three stones, moved until they touch"], ["Mỗi lượt nhấc viên ở <b>một đầu mút</b>, đặt vào ô trống <b>giữa hai đầu</b>. Ít nhất và nhiều nhất bao nhiêu lượt?", "Each move lifts the stone at <b>one end</b> and puts it on an empty slot <b>between the ends</b>. How few and how many moves are possible?"], { p: S0 });
    push(0, [`Ít nhất ${num(least)}, nhiều nhất ${num(most)}`, `At least ${numE(least)}, at most ${numE(most)}`], [`Hai khoảng hở có ${num(g1)} và ${num(g2)} ô trống.`, `The two gaps hold ${numE(g1)} and ${numE(g2)} empty slot${es(g2)}.`], { p: S0, gp: 1 });
    push(1, ["Mô phỏng mọi chuỗi nước đi?", "Simulate all sequences of moves?"], ["Làm được với số nhỏ, nhưng thừa. Trạng thái chỉ là <b>hai khoảng hở</b>, nên có công thức ngay.", "Possible for small numbers, but wasteful. The state is only <b>two gaps</b>, so there is a formula."], { p: S0, gp: 1 });
    push(2, [`Nhiều nhất: ${num(most)} ô trống, ${num(most)} lượt`, `Most: ${numE(most)} empty slot${es(most)}, ${numE(most)} move${es(most)}`], most ? ["Mỗi lượt làm mất ít nhất một ô trống. Nhích vào <b>đúng một ô</b> thì mất đúng một.", "Each move loses at least one empty slot. Creeping in by <b>just one</b> loses exactly one."] : ["Ba viên đã liền nhau, trò chơi dừng ngay.", "The stones already touch, so the game is over."], { p: S0, gp: 1, lines: [0, 1] });
    if (sm && most <= 7) MM.forEach((m, k) => push(2, [`Nhiều nhất, lượt ${k + 1}: nhích ${m.e ? "viên phải" : "viên trái"}`, `Most, move ${k + 1}: creep with the ${m.e ? "right" : "left"} stone`], [`Còn ${most - k - 1} ô trống.`, `${most - k - 1} empty slot${es(most - k - 1)} left.`], { p: m.p, e: m.e, gp: 1, lines: [1] }));
    push(2, [`Ít nhất: ${num(least)} lượt`, `Fewest: ${numE(least)} move${es(least)}`], least === 0 ? ["Không cần đi lượt nào.", "No move is needed."] : least === 2 ? ["Cả hai khoảng hở đều từ 2 ô trở lên. Một lượt chỉ đặt được một viên, nên cần <b>2 lượt</b>: đưa mỗi viên ngoài tới sát viên giữa.", "Both gaps are 2 slots or more. One move places only one stone, so it takes <b>2</b>: each outer stone goes next to the middle one."] : g1 === 0 || g2 === 0 ? ["Hai viên đã sát nhau. Viên thứ ba <b>nhảy một phát</b> tới sát chúng.", "Two stones touch already. The third <b>jumps once</b> to land beside them."] : ["Có một khoảng hở <b>đúng 1 ô</b>. Viên thứ ba nhảy vào chính ô đó.", "One gap is <b>exactly 1 slot</b>. The third stone jumps right into it."], { p: S0, gp: 1, lines: [least + 2] });
    LM.forEach((m, k) => push(2, [`Ít nhất, lượt ${k + 1}: nhảy tới ${m.p[m.e]}`, `Fewest, move ${k + 1}: jump to ${m.p[m.e]}`], k === LM.length - 1 ? ["Ba viên đã liền nhau.", "The three stones touch."] : ["Tới sát viên giữa.", "Right beside the middle one."], { p: m.p, e: m.e, ok: k === LM.length - 1, lines: [least + 2] }));
    end([`<b>[${num(least)}, ${num(most)}]</b>: ít nhất và nhiều nhất.`, `<b>[${numE(least)}, ${numE(most)}]</b>: fewest and most.`], ["Chỉ vài phép so sánh: <b>O(1)</b>.", "Just a few comparisons: <b>O(1)</b>."], ["Trò chơi ít trạng thái? Tìm <b>đại lượng luôn giảm</b> (ở đây là số ô trống) để biết đi được mấy lượt.", "A game with few states? Find <b>what always shrinks</b> (here the empty slots) to bound the moves."], { p: LM.length ? LM.at(-1).p : S0, ok: 1 });
    return { answer, steps, x0: x, sp: z - x + 1, sm, answer };
  },

  draw(st, g, { x0, sp, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(trục số quá dài để vẽ)", "(line too long to draw)"]); else { const u = Math.min(38, (W - 14) / sp), X = (v) => W / 2 + (v - x0 - (sp - 1) / 2) * u, cy = y + 22, D = Math.min(28, u - 4), q = [...st.p].sort((a, b) => a - b); for (let v = x0; v < x0 + sp; v++) { const in1 = v > q[0] && v < q[1], in2 = v > q[1] && v < q[2], h = st.gp && (in1 || in2); g.box("s" + v, X(v), cy, u - 3, 34, { r: 6, c: h ? "g2" : "line", fill: h ? "tint" : "pane", dash: true, layer: 0 }); g.text("x" + v, X(v), cy + 28, String(v), { size: 12, c: "soft" }); } st.p.forEach((v, k) => { const mid = v === q[1]; g.box("t" + k, X(v), cy, D, D, { t: "abc"[k], size: Math.max(11, D * 0.5), bold: true, r: D / 2, c: st.ok ? "g2" : st.e === k ? "g1" : mid ? "g0" : "g3", fill: "solid", on: st.e === k, layer: 2 }); }); y = cy + 44; if (!st.ok) note("lg", ["viên tím: hai đầu mút; ô xanh: ô trống ở giữa", "purple: the ends; green: empty slots between"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`ít nhất ${answer[0]}, nhiều nhất ${answer[1]}`, `fewest ${answer[0]}, most ${answer[1]}`]);
    g.text("floor", 0, y, "");
  },
};
