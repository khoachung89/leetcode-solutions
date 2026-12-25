const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2211, Count Collisions on a Road. Do not follow the crashes, ask what each car contributes. A moving car that crashes gives exactly one point and stops, and only the left goers at the left end and the right goers at the right end escape. Viewers play, pause, step or scrub, switch language, change speed and try random short roads.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["LRRSLRLRR"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["RLRSLL"] },
    ex1: { name: ["Ai cũng thoát", "Everyone escapes"], input: ["LLRR"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => "LRS"[r(0, 2)]).join("")];
  },
  code: [
    ["bỏ các xe L ở đầu dãy          (bên trái không có ai)", "drop the L cars at the left end          (nobody to their left)"],
    ["bỏ các xe R ở cuối dãy          (bên phải không có ai)", "drop the R cars at the right end          (nobody to their right)"],
    ["trả về số xe còn lại không phải S          (mỗi xe góp đúng 1 điểm)", "return how many remaining cars are not S          (each gives exactly 1 point)"],
  ],

  record([S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length; let a = 0, b = n - 1; while (a <= b && S[a] === "L") a++; while (b >= a && S[b] === "R") b--; let answer = 0; const H = [], sm = n <= 11; for (let i = a; i <= b; i++) if (S[i] !== "S") { answer++; if (sm) H.push(i); } const rb = n - 1 - b, mv = [...S].filter((c) => c !== "S").length;
    push(0, ["Các xe chạy cùng tốc độ", "Cars moving at the same speed"], ["Hai xe chạy đâm nhau: <b>2 điểm</b>. Một xe chạy đâm xe đứng: <b>1 điểm</b>. Đâm xong thì dừng tại chỗ.", "Two moving cars crash: <b>2 points</b>. A moving car hits a standing one: <b>1 point</b>. After a crash they stay put."], {});
    push(0, [`Tổng ${num(answer)} điểm`, `${numE(answer)} point${es(answer)} in total`], ["Cam: xe sẽ va chạm.", "Orange: cars that will crash."], { H, a, b, k: n });
    push(1, ["Theo dõi từng vụ va chạm?", "Follow every crash?"], ["Phải mô phỏng thời gian và nhiều trường hợp. Hãy hỏi khác đi: <b>mỗi xe góp bao nhiêu điểm?</b>", "That means simulating time and many cases. Ask instead: <b>what does each car contribute?</b>"], {});
    push(2, ["Mỗi xe chạy góp đúng 1 điểm", "Each moving car gives exactly 1"], ["2 điểm là của <b>hai</b> xe chạy, 1 điểm là của <b>một</b> xe chạy. Đâm xong thì dừng, không góp thêm.", "2 points come from <b>two</b> moving cars, 1 point from <b>one</b>. Then it stops and gives no more."], { lines: [2] });
    push(2, a ? [`${num(a)} xe đầu chạy sang trái: thoát`, `The first ${numE(a)} go left: they escape`] : ["Không xe nào thoát bên trái", "Nobody escapes on the left"], ["Bên trái chúng không còn ai để đâm.", "There is nobody to their left to hit."], { a, b: n - 1, side: 0, lines: [0] });
    push(2, rb ? [`${num(rb)} xe cuối chạy sang phải: thoát`, `The last ${numE(rb)} go right: they escape`] : ["Không xe nào thoát bên phải", "Nobody escapes on the right"], ["Bên phải chúng không còn ai để đâm.", "There is nobody to their right to hit."], { a, b, side: 1, lines: [1] });
    if (sm) H.slice(0, 7).forEach((i, z) => { const r0 = S[i] === "R", d = r0 ? 1 : -1; let j = i + d; while (S[j] === S[i]) j += d; const f = S[j] === "S"; push(2, [`Xe ${i} (${S[i]}): 1 điểm`, `Car ${i} (${S[i]}): 1 point`], f ? [`Phía ${r0 ? "phải" : "trái"} có xe ${j} đứng yên: chắc chắn đâm vào đám xe đứng.`, `To its ${r0 ? "right" : "left"} car ${j} stands still: it will surely run into it or a stopped car.`] : [`Phía ${r0 ? "phải" : "trái"} có xe ${j} chạy ngược lại: đâm nhau, hoặc một xe đã dừng trước đó.`, `To its ${r0 ? "right" : "left"} car ${j} comes towards it: they crash, or one has already stopped.`], { a, b, H: H.slice(0, z + 1), cur: i, tg: j, k: i + 1, lines: [2] }); });
    end([`Tổng <b>${num(answer)}</b> điểm.`, `<b>${numE(answer)}</b> point${es(answer)}.`], ["Một lượt duyệt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Đếm sự kiện khó? Đếm <b>phần góp của từng phần tử</b>.", "Events hard to count? Count <b>what each item contributes</b>."], { H, a, b, k: n, lines: [2] });
    return { answer, steps, S: sm ? S : "", sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đường quá dài để vẽ)", "(road too long to draw)"]); else { const n = S.length, s = Math.min(44, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, yc = y + 62; g.line("rd", X(0) - s / 2, yc + 24, X(n - 1) + s / 2, yc + 24, { c: "soft", w: 2 }); [...S].forEach((c, i) => { const out0 = st.a != null && (i < st.a || i > st.b), hit = st.H && st.H.includes(i), cur = st.cur === i, tg = st.tg === i; g.box("c" + i, X(i), yc, s - 6, 36, { t: c === "S" ? "●" : c === "R" ? "→" : "←", size: c === "S" ? 13 : 21, bold: true, r: 7, c: out0 ? "g2" : hit ? "g1" : c === "S" ? "soft" : "g0", ink: out0 ? "soft" : undefined, fill: out0 ? "none" : cur ? "solid" : c === "S" ? "pane" : "tint", dash: out0, on: cur || tg }); g.text("x" + i, X(i), yc + 36, String(i), { size: 12, c: cur ? "ink" : "soft" }); if (hit) g.text("p" + i, X(i), yc - 28, "+1", { size: 14, bold: true, c: "g1" }); }); if (st.cur != null) { const p = X(st.cur), q = X(st.tg); g.line("ar", p, yc - 40, q, yc - 22, { c: "red", w: 2.6, arrow: true }); } y = yc + 50; if (st.H && !st.done) chips("s", [[`điểm: ${st.H.length}`, `points: ${st.H.length}`]], () => "g1", { size: 14, h: 27 }); if (st.side != null) note("lg", ["viền đứt: xe thoát", "dashed: cars that escape"], { size: 12.5, c: "g2" }); }
    if (st.done) ans([`${out} điểm`, `${outE} point${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
