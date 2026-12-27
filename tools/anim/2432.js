const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2432, The Employee That Worked on the Longest Task. The logs give finishing times, so each task lasts from the previous finish to its own. Keep the longest single task, and on a tie the smaller employee number. Viewers play, pause, step or scrub, switch language, change speed and try random logs of 3 to 6 tasks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10, [[0, 3], [2, 5], [0, 9], [1, 15]]] },
    ex1: { name: ["Hòa nhau", "A tie"], input: [5, [[3, 2], [1, 4], [2, 6]]] },
    ex2: { name: ["Việc dài ở giữa", "The longest is in the middle"], input: [26, [[1, 1], [3, 7], [2, 12], [7, 17]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let t = 0, last = -1; return [5, arr(r(3, 6), () => { let id = r(0, 4); while (id === last) id = r(0, 4); last = id; t += r(1, 6); return [id, t]; })];
  },
  code: [
    "def hardestWorker(n, logs):",
    "    best_id, best_len, prev = -1, -1, 0",
    "    for emp, leave in logs:",
    "        length = leave - prev",
    "        if (length > best_len or",
    "            length == best_len and emp < best_id):",
    "            best_id, best_len = emp, length",
    "        prev = leave",
    "    return best_id",
  ],

  record([N, L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = L.length, small = n <= 8; let id = -1, len = -1, prev = 0, bi = -1; const S = L.map(([e, t], i) => { const d = t - prev, tie = d === len, up = d > len || (tie && e < id), q = { i, e, t, prev, d, tie, up, oid: id, olen: len }; if (up) { id = e; len = d; bi = i; } q.id = id; q.len = len; q.bi = bi; prev = t; return q; }); const answer = id;
    const D = L.map(([, t], i) => t - (i ? L[i - 1][1] : 0)), mx = Math.max(...D); if (Math.min(...L.filter((_, i) => D[i] === mx).map((q) => q[0])) !== answer) throw new Error("recorded run differs from the smallest number among the longest");
    const sums = {}; L.forEach(([e], i) => { sums[e] = (sums[e] || 0) + D[i]; }); const ms = Math.max(...Object.values(sums)), sid = Math.min(...Object.keys(sums).filter((k) => sums[k] === ms).map(Number)), last = L.at(-1)[0];
    push(0, ["Ai làm một việc lâu nhất?", "Who worked on the longest task?"], ["Các việc nối tiếp nhau từ lúc 0. Mỗi dòng cho biết <b>ai làm</b> và <b>lúc nào xong</b>. Hòa thì lấy mã nhân viên nhỏ nhất.", "The tasks follow one another from time 0. Each log tells <b>who</b> did it and <b>when it was finished</b>. On a tie, take the smallest number."], { up: n, raw: 1 });
    push(0, [`Đáp án: nhân viên ${answer}`, `The answer: employee ${answer}`], [`Người này làm một việc dài <b>${mx}</b>, không việc nào dài hơn.`, `This employee has a task of length <b>${mx}</b>, and none is longer.`], { up: n, bi });
    push(1, sid !== answer ? ["Cộng thời gian theo từng người?", "Add up the time per person?"] : ["Nhìn thẳng vào giờ kết thúc?", "Look at the finishing times?"], sid !== answer ? [`Nhân viên ${sid} có tổng ${ms}, lớn nhất, nhưng <b>không phải đáp án</b>. Đề hỏi <b>một việc</b> dài nhất, không hỏi tổng.`, `Employee ${sid} has the largest total, ${ms}, but is <b>not the answer</b>. We want the longest <b>single task</b>, not a total.`] : last !== answer ? [`Giờ kết thúc lớn nhất là ${L.at(-1)[1]}, của nhân viên ${last}, nhưng đó <b>không phải đáp án</b>. Số đó là <b>thời điểm</b>, không phải độ dài.`, `The latest finish is ${L.at(-1)[1]}, by employee ${last}, but that is <b>not the answer</b>. It is a <b>moment</b>, not a length.`] : ["Người xong sau cùng ở đây tình cờ đúng. Nhưng giờ kết thúc là <b>thời điểm</b>, không phải độ dài của việc.", "The last to finish happens to be right here. But a finishing time is a <b>moment</b>, not the length of a task."], { up: n, who: sid !== answer ? sid : last });
    push(1, ["Ý chính: độ dài = lúc xong − lúc xong trước", "Key idea: length = finish − previous finish"], ["Việc này bắt đầu <b>đúng lúc</b> việc trước kết thúc; việc đầu tiên bắt đầu từ 0.", "A task starts <b>exactly when</b> the one before it ends; the first one starts at 0."], { up: n, raw: 1 });
    if (small) S.forEach((q) => push(2, [`Việc của ${q.e}: ${q.t} − ${q.prev} = ${q.d}`, `Employee ${q.e}: ${q.t} − ${q.prev} = ${q.d}`], q.up ? (q.tie ? [`<b>Hòa</b> ở ${q.d}, nhưng mã ${q.e} nhỏ hơn ${q.oid}: đổi sang nhân viên <b>${q.e}</b>.`, `A <b>tie</b> at ${q.d}, but ${q.e} is smaller than ${q.oid}: switch to employee <b>${q.e}</b>.`] : i0(q)) : q.tie ? [`<b>Hòa</b> ở ${q.d}, mã ${q.e} không nhỏ hơn ${q.oid}: giữ nguyên.`, `A <b>tie</b> at ${q.d}, and ${q.e} is not smaller than ${q.oid}: keep the old one.`] : [`Ngắn hơn ${q.olen}: giữ nguyên.`, `Shorter than ${q.olen}: keep the old one.`], { up: q.i + 1, now: q.i, bi: q.bi, id: q.id, len: q.len, lines: q.up ? [3, 4, 5, 6, 7] : [3, 4, 5, 7] })); else push(2, ["Đi qua từng việc", "Go through the tasks"], [`${num(n)} việc.`, `${numE(n)} tasks.`], { up: n, bi, id, len, lines: [2, 3, 4, 5, 6, 7] });
    function i0(q) { return q.olen < 0 ? ["Việc đầu tiên: ghi lại làm mốc.", "The first task: keep it as the one to beat."] : [`Dài hơn ${q.olen}: kỷ lục mới của nhân viên <b>${q.e}</b>.`, `Longer than ${q.olen}: a new record for employee <b>${q.e}</b>.`]; }
    end([`Nhân viên <b>${answer}</b>, với việc dài ${mx}.`, `Employee <b>${answer}</b>, with a task of length ${mx}.`], ["Đi qua danh sách một lần: <b>O(n)</b>, chỉ nhớ vài con số.", "One pass over the logs: <b>O(n)</b>, remembering only a few numbers."], ["Đề cho <b>mốc thời gian</b> mà hỏi <b>độ dài</b>? Lấy hiệu hai mốc liền nhau. Và đọc kỹ luật khi hòa.", "Given <b>moments</b> but asked about <b>lengths</b>? Subtract neighbouring moments. And read the tie rule carefully."], { up: n, bi, id: answer, len: mx, lines: [8] });
    return { answer, steps, L, D, small };
  },

  draw(st, g, { L, D, small, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!small) { note("b", ["(danh sách dài, không vẽ)", "(list too long to draw)"]); return; }
    const end1 = L.at(-1)[1], x0 = 74, ww = Math.min(W - x0 - 18, 520), X = (t) => x0 + t / end1 * ww, h = 34; g.text("hd", 6, y + 12, ["nhân viên", "employee"], { size: 13, a: "start" }); y += 25; const top = y;
    L.forEach(([e, t], i) => { const p = i ? L[i - 1][1] : 0, Yy = y + i * h + h / 2, best = i === st.bi, now = i === st.now, who = e === st.who, c = best ? "g2" : now ? "g1" : who ? "red" : "g0", on = i < st.up, w = Math.max(5, X(t) - X(p) - 2); g.box("n" + i, 34, Yy, 38, 26, { t: String(e), size: 15.5, bold: true, r: 6, c, fill: "tint", ink: "ink" }); g.line("v" + i, X(t), Yy + 12, X(t), top + L.length * h + 2, { c: "line", w: 1.4, dash: true, layer: 0 }); if (on) { g.box("b" + i, (X(p) + X(t)) / 2, Yy, w, 26, { t: st.raw || w < 13 ? "" : String(D[i]), size: Math.min(15.5, (w - 3) / String(D[i]).length * 1.7), bold: true, r: 5, c, fill: best || now ? "solid" : "tint", ink: best || now ? undefined : "ink" }); } });
    y = top + L.length * h + 2; g.line("ax", x0, y, x0 + ww, y, { c: "soft" }); let lx = -99; [0, ...L.map((q) => q[1])].forEach((t, i) => { const near = X(t) - lx < 19; g.text("tk" + i, X(t), y + (near ? 27 : 12), String(t), { size: 13, c: "ink" }); if (!near) lx = X(t); }); y += 40;
    if (st.id !== undefined && !st.done) note("bs", [`lâu nhất tới giờ: ${st.len}, nhân viên ${st.id}`, `longest so far: ${st.len}, employee ${st.id}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
