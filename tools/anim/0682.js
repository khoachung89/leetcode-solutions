const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 682, Baseball Game. Every operation touches only the latest scores, so a stack keeps them. Viewers play, pause, step or scrub, switch language, change speed and try random games. It reads like a stack visualizer.",
  limit: 120,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["5", "2", "C", "D", "+"]] },
    long: { name: ["Dài hơn", "A longer game"], input: [["5", "-2", "4", "C", "D", "9", "+", "+"]] },
    wipe: { name: ["Xóa sạch", "Wiped clean"], input: [["1", "2", "+", "C", "C", "C"]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), ops = []; let size = 0; for (let k = 5 + f(5); k--;) { const pick = [...Array(3).fill("n"), ...(size ? ["C", "D"] : []), ...(size > 1 ? ["+", "+"] : [])], o = pick[f(pick.length)]; if (o === "C") size--; else size++; ops.push(o === "n" ? String(f(19) - 6) : o); } return [ops]; },
  code: [
    "scores = []",
    "for op in operations:",
    "    if op == \"+\": scores.append(scores[-1] + scores[-2])",
    "    elif op == \"D\": scores.append(2 * scores[-1])",
    "    elif op == \"C\": scores.pop()",
    "    else: scores.append(int(op))",
    "return sum(scores)",
  ],

  record([ops]) {
    const steps = [], show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : show(v), add = (l) => l.map((v, k) => k ? par(v) : show(v)).join(" + ");
    // Reference answer: a linked chain of older records, with the total carried along.
    let link = null;
    for (const o of ops) { if (o === "C") { link = link.up; continue; } const v = o === "+" ? link.v + link.up.v : o === "D" ? link.v * 2 : parseInt(o, 10); link = { v, up: link, sum: v + (link ? link.sum : 0) }; }
    const plain = link ? link.sum : 0, stack = [];
    let id = 0, most = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stack: stack.map((s) => ({ ...s })), ...extra });

    push(0, ["Cộng điểm một trận đấu lạ", "Scoring an odd ball game"], ["Số: ghi điểm. <b>+</b>: tổng hai điểm gần nhất. <b>D</b>: gấp đôi điểm gần nhất. <b>C</b>: xóa điểm gần nhất. Tổng cuối là bao nhiêu?", "A number scores. <b>+</b>: the last two added. <b>D</b>: the last one doubled. <b>C</b>: the last one erased. What is the final total?"]);
    push(0, [`Ở đây là ${show(plain)}`, `Here it is ${show(plain)}`], ["Chỉ cộng các điểm <b>còn lại</b> sau cùng.", "Only the scores <b>still standing</b> are added."]);
    push(1, ["Chỉ giữ tổng đang chạy?", "Keep only a running total?"], ["Không đủ: khi gặp C, phải biết <b>điểm vừa rồi là mấy</b>, rồi cả điểm trước đó nữa.", "Not enough: on C we must know <b>what the last score was</b>, and the one before it too."]);
    push(1, ["Luôn chỉ đụng tới phần cuối", "Only the end is ever touched"], ["Mọi phép đều dùng <b>điểm mới nhất</b>. Đó đúng là việc của <b>ngăn xếp</b>.", "Every operation uses <b>the newest scores</b>. That is exactly a <b>stack</b>."]);

    push(2, ["Ngăn xếp còn trống", "The stack is empty"], ["Đọc từng phép.", "Read the operations."], { lines: [0] });
    ops.forEach((o, i) => {
      const a = stack[stack.length - 1], b = stack[stack.length - 2];
      if (o === "C") { stack.pop(); push(2, ["C: xóa điểm gần nhất", "C: erase the last score"], [`Bỏ <b>${show(a.v)}</b>.`, `<b>${show(a.v)}</b> is gone.`], { i, lines: [1, 4] }); return; }
      const v = o === "+" ? a.v + b.v : o === "D" ? 2 * a.v : Number(o), used = o === "+" ? [a.id, b.id] : o === "D" ? [a.id] : [];
      stack.push({ v, id: id++ }); most = Math.max(most, stack.length);
      push(2, o === "+" ? ["+: cộng hai điểm gần nhất", "+: add the last two"] : o === "D" ? ["D: gấp đôi điểm gần nhất", "D: double the last"] : [`${show(o)}: ghi điểm`, `${show(o)}: a score`], o === "+" ? [`${show(a.v)} + ${par(b.v)} = <b>${show(v)}</b>.`, `${show(a.v)} + ${par(b.v)} = <b>${show(v)}</b>.`] : o === "D" ? [`2 × ${par(a.v)} = <b>${show(v)}</b>.`, `2 × ${par(a.v)} = <b>${show(v)}</b>.`] : ["Đặt lên ngăn xếp.", "Put it on the stack."], { i, used, fresh: id - 1, lines: [1, o === "+" ? 2 : o === "D" ? 3 : 5] });
    });
    const left = stack.map((s) => s.v), answer = left.reduce((a, b) => a + b, 0);
    push(2, ["Cộng các điểm còn lại", "Add what is left"], left.length ? [`${add(left)}${left.length > 1 ? ` = <b>${show(answer)}</b>` : ""}.`, `${add(left)}${left.length > 1 ? ` = <b>${show(answer)}</b>` : ""}.`] : ["Không còn điểm nào: <b>0</b>.", "Nothing is left: <b>0</b>."], { all: true, lines: [6] });
    if (answer !== plain) throw new Error("recorded run differs from the linked chain");

    push(3, ["Xong", "Done"], [`Trả về <b>${show(answer)}</b>.`, `Return <b>${show(answer)}</b>.`], { all: true, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi phép tốn một bước: thời gian <b>O(n)</b>. Ngăn xếp: bộ nhớ <b>O(n)</b>.", "One step per operation: <b>O(n)</b> time. The stack: <b>O(n)</b> memory."], { all: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đề nói “gần nhất”, “hoàn tác”, “trước đó”? Nghĩ ngay tới <b>ngăn xếp</b>.", "The statement says “latest”, “undo”, “previous”? Think of <b>a stack</b> at once."], { all: true });
    return { ops, most, answer: answer + 0, steps };
  },

  draw(st, g, { ops, most }) {
    const { W } = g, n = ops.length, show = (v) => String(v).replace("-", "−"), fit = (t, w, m) => Math.min(m, (w - 6) / t.length * 1.7), p = Math.min(56, (W - 10) / Math.max(n, 5)), X = (i) => W / 2 + (i - (n - 1) / 2) * p, h = Math.min(38, 260 / Math.max(most, 1)), bw = Math.min(150, W * .4), base = 96 + Math.max(most, 2) * (h + 5);
    ops.forEach((o, i) => { const t = show(o), now = st.i === i, col = o === "C" ? "red" : o === "+" || o === "D" ? "g1" : "g0"; g.box("o" + i, X(i), 32, p - 6, p - 6, { t, size: fit(t, p - 6, 22), c: col, fill: now ? "tint" : "pane", on: now, dim: st.part === 2 && (st.all || i < st.i) && .45 }); });
    if (st.part < 2) { g.text("floor", 0, base + 40, ""); return; }
    g.line("base", W / 2 - bw / 2 - 12, base, W / 2 + bw / 2 + 12, base, { c: "soft", w: 3 });
    g.text("lab", W / 2, base + 20, ["ngăn xếp điểm", "stack of scores"], { size: 15, c: "soft" });
    st.stack.forEach((s, k) => { const t = show(s.v), fresh = st.fresh === s.id, used = st.used?.includes(s.id); g.box("s" + s.id, W / 2, base - 5 - h / 2 - k * (h + 5), bw, h, { t, size: fit(t, bw, Math.min(20, h * .56)), c: st.all || fresh ? "g2" : used ? "g1" : "g0", fill: "tint", on: fresh, from: st.i === undefined ? undefined : [X(st.i), 32] }); });
    g.text("floor", 0, base + 40, "");
  },
};
