const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 622, Design Circular Queue. Nothing ever shifts. Taking out only moves the mark for the front one place on, and after the last place comes place 0 again. Front and count together say where everything is. Viewers play, pause, step or scrub, switch language, change speed and try random rings of one to five places with up to nine commands.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["MyCircularQueue", "enQueue", "enQueue", "enQueue", "enQueue", "deQueue", "deQueue", "enQueue", "Rear", "enQueue", "Front"], [[3], [5], [7], [2], [9], [], [], [4], [], [8], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["MyCircularQueue", "enQueue", "enQueue", "enQueue", "enQueue", "Rear", "isFull", "deQueue", "enQueue", "Rear"], [[3], [1], [2], [3], [4], [], [], [], [4], []]] },
    ex1: { name: ["Chỉ có một chỗ", "Just one place"], input: [["MyCircularQueue", "deQueue", "enQueue", "enQueue", "Rear", "isEmpty", "deQueue", "Front"], [[1], [], [6], [3], [], [], [], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = ["MyCircularQueue"], a = [[r(1, 5)]], K = ["enQueue", "enQueue", "enQueue", "enQueue", "deQueue", "deQueue", "Front", "Rear", "isEmpty", "isFull"]; for (let q = r(1, 9); q--;) { const c = K[r(0, 9)]; o.push(c); a.push(c === "enQueue" ? [r(0, 20)] : []); } return [o, a];
  },
  code: [
    ["vòng k ô,     đầu = 0,     số = 0", "ring of k places,     front = 0,     count = 0"],
    ["enQueue(v):     đầy thì false,     ghi v ở ô (đầu + số) mod k,     số += 1", "enQueue(v):     false if full,     write v at (front + count) mod k,     count += 1"],
    ["deQueue():     rỗng thì false,     đầu = (đầu + 1) mod k,     số −= 1", "deQueue():     false if empty,     front = (front + 1) mod k,     count −= 1"],
    ["Front():     ô đầu,     rỗng thì −1", "Front():     place front,     −1 if empty"],
    ["Rear():     ô (đầu + số − 1) mod k,     rỗng thì −1", "Rear():     place (front + count − 1) mod k,     −1 if empty"],
    ["isEmpty(), isFull():     số = 0,     số = k", "isEmpty(), isFull():     count = 0,     count = k"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const k = args[0][0], B = Array(k).fill(null), answer = [null], S = [], nq = ops.length - 1; let h = 0, c = 0; for (let i = 1; i <= nq; i++) { const o = ops[i], v = args[i][0]; let a, at = -1, ln, w = null; if (o === "enQueue") { ln = 1; a = c < k; if (a) { at = (h + c) % k; B[at] = v; c++; } } else if (o === "deQueue") { ln = 2; a = c > 0; if (a) { at = h; w = B[h]; B[h] = null; h = (h + 1) % k; c--; } } else if (o === "Front") { ln = 3; at = c ? h : -1; a = c ? B[h] : -1; } else if (o === "Rear") { ln = 4; at = c ? (h + c - 1) % k : -1; a = c ? B[at] : -1; } else { ln = 5; a = o === "isEmpty" ? c === 0 : c === k; } answer.push(a); if (nq <= 14) S.push({ o, v, a, at, w, h, c, B: [...B], ln }); } const sm = k <= 8 && nq <= 14, nm = (t) => `${t.o}(${t.v ?? ""})`;
    const say = (t) => { const f = t.a === false; if (t.o === "enQueue") return f ? ["Đã đầy, không thêm được.", "It is full, nothing is added."] : [`Ghi ${t.v} vào ô (${t.h} + ${t.c - 1}) mod ${k} = <b>${t.at}</b>.${t.at < t.h ? " Đã <b>quay vòng</b> về đầu mảng." : ""}`, `Write ${t.v} at place (${t.h} + ${t.c - 1}) mod ${k} = <b>${t.at}</b>.${t.at < t.h ? " It has <b>wrapped around</b>." : ""}`]; if (t.o === "deQueue") return f ? ["Đang rỗng, không có gì để lấy.", "It is empty, nothing to take."] : [`Lấy ${t.w} ra. Các số khác đứng yên, chỉ có đầu <b>tiến một ô</b>.`, `Take ${t.w} out. The others stay put, only the front <b>steps on</b>.`]; if (t.o === "Front") return t.at < 0 ? ["Đang rỗng nên trả về −1.", "Empty, so return −1."] : [`Đọc ô đầu: <b>${t.a}</b>.`, `Read the front place: <b>${t.a}</b>.`]; if (t.o === "Rear") return t.at < 0 ? ["Đang rỗng nên trả về −1.", "Empty, so return −1."] : [`Cuối ở ô (${t.h} + ${t.c} − 1) mod ${k} = ${t.at}: <b>${t.a}</b>.`, `The back is place (${t.h} + ${t.c} − 1) mod ${k} = ${t.at}: <b>${t.a}</b>.`]; return [`Đang có ${t.c} trong ${k} ô.`, `${t.c} of ${k} place${es(k)} in use.`]; };
    push(0, [`Hàng đợi chứa nhiều nhất ${num(k)}`, `A queue holding at most ${numE(k)}`], ["Thêm vào <b>cuối</b>, lấy ra ở <b>đầu</b>, ai tới trước ra trước. Đầy thì không thêm được, rỗng thì không lấy được.", "Add at the <b>back</b>, take from the <b>front</b>, first come first out. Nothing can be added when full or taken when empty."], { k: -1 });
    push(0, ["Trả lời của từng lệnh", "The answer to each command"], [sm ? S.map((t) => String(t.a).replace("-", "−")).join(", ") + "." : `${num(nq)} lệnh.`, sm ? S.map((t) => String(t.a).replace("-", "−")).join(", ") + "." : `${numE(nq)} commands.`], { k: sm ? nq - 1 : -1, fi: 1 });
    push(1, ["Lấy ra rồi dồn cả hàng lên?", "Take one out and shift the rest?"], ["Mỗi lần lấy ra thì <b>mọi số còn lại</b> phải dời sang trái một ô. Hàng dài 1.000 là 1.000 bước cho một lần lấy.", "Every time one leaves, <b>all the others</b> move one place left. A queue of 1,000 costs 1,000 steps for a single take."], { k: -1 });
    push(2, ["Dời cái mốc, đừng dời các số", "Move the mark, not the numbers"], ["Uốn mảng thành vòng: sau ô cuối lại tới ô 0. Nhớ <b>đầu ở ô nào</b> và <b>có bao nhiêu số</b>. Cần cả số lượng, vì chỉ biết hai đầu thì <b>rỗng và đầy trông như nhau</b>.", "Bend the array into a ring: after the last place comes place 0. Remember <b>where the front is</b> and <b>how many there are</b>. The count is needed, since from the two ends alone <b>empty and full look the same</b>."], { k: -1, lines: [0] });
    if (sm) S.forEach((t, i) => push(2, [`${nm(t)} → ${String(t.a).replace("-", "−")}`, `${nm(t)} → ${String(t.a).replace("-", "−")}`], say(t), { k: i, cur: 1, lines: [t.ln] })); else push(2, ["Làm từng lệnh", "Run the commands"], [`${num(nq)} lệnh.`, `${numE(nq)} commands.`], { k: -1, lines: [1, 2, 3, 4, 5] });
    end(["Mọi lệnh đã xong.", "All commands are done."], ["Mỗi lệnh chỉ là vài phép tính: <b>O(1)</b>.", "Each command is a few sums: <b>O(1)</b>."], ["Hàng đợi có sức chứa cố định: <b>mảng vòng</b>, vị trí nào cũng tính bằng <b>mod k</b>.", "A queue of fixed size: <b>a ring</b>, with every position worked out by <b>mod k</b>."], { k: sm ? nq - 1 : -1, fi: 1 });
    return { answer, steps, S: sm ? S.map((t) => ({ at: t.at, h: t.h, c: t.c, B: t.B, a: t.a, d: t.w != null })) : [], k, sm, nq, answer };
  },

  draw(st, g, { S, k, sm, nq }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều lệnh để vẽ)", "(too many commands to draw)"]); else { const t = S[st.k] || { at: -1, h: 0, c: 0, B: Array(k).fill(null) }, R = k === 1 ? 0 : k < 4 ? 46 : 62, bw = 40, cx = W / 2, cy = y + R + 58, P = (i, q = R) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / k; return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; }, back = t.c ? (t.h + t.c - 1) % k : -1; if (k > 1) g.box("rg", cx, cy, 2 * R, 2 * R, { t: "", r: R, c: "line", fill: "none", layer: 0 }); for (let i = 0; i < k; i++) { const [a, b] = P(i), [c, d] = P(i, R + 31), v = t.B[i], cur = st.cur && t.at === i; g.box("s" + i, a, b, bw, bw, { t: v == null ? "" : String(v), size: 16, bold: true, r: 8, c: cur ? (t.d ? "red" : "g1") : v == null ? "line" : i === t.h ? "g2" : i === back ? "g3" : "g0", fill: v == null ? "pane" : cur ? "solid" : "tint", on: cur || (v != null && (i === t.h || i === back)), layer: 1 }); g.text("i" + i, c, d, String(i), { size: 12.5, c: "soft" }); } y = cy + R + 50; const fr = t.c ? Array.from({ length: t.c }, (_, i) => t.B[(t.h + i) % k]) : []; note("ln", fr.length ? [`từ đầu tới cuối: ${fr.join(", ")}`, `front to back: ${fr.join(", ")}`] : ["đang rỗng", "empty"], { size: 14, bold: true }); note("lg", [`đầu (xanh lá) ở ô ${t.h}, số lượng ${t.c}`, `front (green) at place ${t.h}, count ${t.c}`], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${nq} lệnh xong`, `${nq} commands done`]);
    g.text("floor", 0, y, "");
  },
};
