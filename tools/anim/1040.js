const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1040, Moving Stones Until Consecutive II. Two questions, two ideas. Most moves: only the first move wastes a gap, then every empty slot is used once. Fewest: find the window of n slots that already holds the most stones. Viewers play, pause, step or scrub, switch language, change speed and try random a few stones on a line.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 5, 7, 11]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[6, 5, 4, 3, 10]] },
    ex1: { name: ["Ba viên", "Three stones"], input: [[7, 4, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 6), s = new Set(); while (s.size < n) s.add(r(1, 12)); return [[...s].sort(() => r(0, 1) - 0.5)];
  },
  code: [
    ["xếp các viên theo vị trí: s[0] < … < s[n − 1]", "sort the stones: s[0] < … < s[n − 1]"],
    ["nhiều nhất = lớn hơn của     (s[n−1] − s[1],     s[n−2] − s[0]) − (n − 2)", "most = the larger of     (s[n−1] − s[1],     s[n−2] − s[0]) − (n − 2)"],
    ["với mỗi cửa sổ n ô liền nhau:     c = số viên đã ở trong", "for each window of n slots:     c = stones already inside"],
    ["    n − 1 viên liền nhau, 1 viên ở ngoài:     cần 2 lượt", "    n − 1 stones side by side, 1 outside:     2 moves"],
    ["    còn lại:     cần n − c lượt", "    otherwise:     n − c moves"],
    ["ít nhất = nhỏ nhất trong các cửa sổ", "least = the smallest over all windows"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, s = [...A].sort((a, b) => a - b), gl = s[n - 1] - s[1], gr = s[n - 2] - s[0], most = Math.max(gl, gr) - (n - 2); let least = n, i = 0, wi = 0, tight = false; for (let j = 0; j < n; j++) { while (s[j] - s[i] + 1 > n) i++; const c = j - i + 1, t = c === n - 1 && s[j] - s[i] + 1 === n - 1, v = t ? 2 : n - c; if (v < least) { least = v; wi = i; tight = t; } } const answer = [least, most], sp = s[n - 1] - s[0] + 1, sm = sp <= 14 && n <= 7, id = s.map((_, k) => k), S0 = [...s]; const MM = [], LM = [];
    if (sm) { let p = [...s]; const lf = gl >= gr; while (Math.max(...p) - Math.min(...p) + 1 > n) { const o = [...id].sort((a, b) => p[a] - p[b]), e = lf ? o[0] : o[n - 1], o1 = lf ? p[o[1]] : p[o[n - 2]]; let x = o1; while (p.includes(x)) x += lf ? 1 : -1; const q = [...p]; q[e] = x; MM.push({ e, x, p: q }); p = q; } if (MM.length !== most) throw new Error("most"); const kf = (q) => [...q].sort((a, b) => a - b).join(), Q = [[S0, []]], seen = new Set([kf(S0)]); while (Q.length) { const [q, h] = Q.shift(), mn = Math.min(...q), mx = Math.max(...q); if (mx - mn + 1 === n) { LM.push(...h); if (h.length !== least) throw new Error("least"); break; } for (const e of [q.indexOf(mn), q.indexOf(mx)]) for (let x = mn + 1; x < mx; x++) { if (q.includes(x)) continue; const z = [...q]; z[e] = x; if (Math.min(...z) === x || Math.max(...z) === x) continue; const k = kf(z); if (seen.has(k)) continue; seen.add(k); Q.push([z, [...h, { e, x, p: z }]]); } } }
    const ws = LM.length ? Math.min(...LM.at(-1).p) : s[wi], ins = s.filter((x) => x >= ws && x < ws + n).length;
    push(0, ["Dời các viên đá cho tới khi liền nhau", "Move stones until they stand together"], ["Mỗi lượt nhấc <b>một viên ở đầu mút</b>, đặt vào ô trống sao cho nó <b>không còn là đầu mút</b>. Ít nhất và nhiều nhất bao nhiêu lượt?", "Each move lifts <b>a stone at one end</b> and puts it on an empty slot where it is <b>no longer an end</b>. How few and how many moves are possible?"], { p: S0 });
    push(0, [`Ít nhất ${num(least)}, nhiều nhất ${num(most)}`, `At least ${numE(least)}, at most ${numE(most)}`], most ? [`Đích đến: ${num(n)} viên chiếm ${num(n)} ô liền nhau.`, `The goal: ${numE(n)} stones on ${numE(n)} slots in a row.`] : ["Các viên đã liền nhau, không đi được nữa.", "They already stand together, no move is possible."], { p: sm && LM.length ? LM.at(-1).p : S0 });
    push(1, ["Thử mọi nước đi?", "Try every move?"], ["Mỗi lượt có hai đầu mút và nhiều ô trống, số cách tăng rất nhanh, mà vị trí tới <b>một tỷ</b>. Hãy trả lời từng câu hỏi bằng lý lẽ.", "Each move has two ends and many empty slots, so the ways multiply, and positions go up to <b>a billion</b>. Answer each question by reasoning."], { p: S0 });
    push(2, ["Nhiều nhất: phí càng ít ô càng tốt", "Most: waste as few slots as possible"], [`Lượt đầu phải bỏ hẳn khoảng trống sát một đầu. Còn lại ${num(gl)} − ${num(n - 2)} = <b>${num(gl - n + 2)}</b> nếu nhấc viên trái, ${num(gr)} − ${num(n - 2)} = <b>${num(gr - n + 2)}</b> nếu nhấc viên phải.`, `The first move gives up the gap next to one end. That leaves ${numE(gl)} − ${numE(n - 2)} = <b>${numE(gl - n + 2)}</b> when lifting the left stone, ${numE(gr)} − ${numE(n - 2)} = <b>${numE(gr - n + 2)}</b> when lifting the right one.`], { p: S0, gp: gl >= gr ? 0 : 1, lines: [0, 1] });
    if (sm && most <= 7) MM.forEach((m, k) => push(2, [`Nhiều nhất, lượt ${k + 1}: ${(k ? MM[k - 1].p : S0)[m.e]} sang ${m.x}`, `Most, move ${k + 1}: ${(k ? MM[k - 1].p : S0)[m.e]} to ${m.x}`], ["Đặt vào <b>ô trống gần nhất</b> phía trong. Mỗi ô trống dùng đúng một lượt.", "Take the <b>nearest empty slot</b> inside. Each empty slot costs one move."], { p: m.p, e: m.e, lines: [1] }));
    push(2, tight ? [`Ít nhất: ${num(n - 1)} viên đã liền nhau`, `Fewest: ${numE(n - 1)} stones are already together`] : [`Ít nhất: cửa sổ ${num(n)} ô đã có ${num(ins)} viên`, `Fewest: a window of ${numE(n)} slots holds ${numE(ins)}`], tight ? ["Ngoại lệ: viên ở ngoài không thể đặt sát cạnh vì nó vẫn là đầu mút. Phải mất <b>2 lượt</b>.", "The exception: the outer stone cannot go right beside them, as it would still be an end. It takes <b>2 moves</b>."] : [`Chỉ cần đưa ${num(n)} − ${num(ins)} = <b>${num(n - ins)}</b> viên còn lại vào.`, `Only ${numE(n)} − ${numE(ins)} = <b>${numE(n - ins)}</b> more stone${es(n - ins)} must go in.`], { p: S0, w: ws, lines: tight ? [2, 3, 5] : [2, 4, 5] });
    if (sm) LM.forEach((m, k) => push(2, [`Ít nhất, lượt ${k + 1}: ${(k ? LM[k - 1].p : S0)[m.e]} sang ${m.x}`, `Fewest, move ${k + 1}: ${(k ? LM[k - 1].p : S0)[m.e]} to ${m.x}`], k === LM.length - 1 ? ["Các viên đã liền nhau.", "The stones stand together."] : ["Chừa chỗ để viên sau còn đặt được vào trong.", "This leaves room for the next stone to land inside."], { p: m.p, e: m.e, ok: k === LM.length - 1, lines: [5] }));
    end([`<b>[${num(least)}, ${num(most)}]</b>: ít nhất và nhiều nhất.`, `<b>[${numE(least)}, ${numE(most)}]</b>: fewest and most.`], ["Sắp xếp, rồi trượt cửa sổ một lượt: <b>O(n log n)</b>.", "Sort, then slide a window once: <b>O(n log n)</b>."], ["Ít nhất thì hỏi: <b>đích nào đã gần đủ nhất?</b> Nhiều nhất thì hỏi: <b>phải phí những gì?</b>", "For the fewest ask <b>which goal is nearly complete?</b> For the most ask <b>what must be wasted?</b>"], { p: sm && LM.length ? LM.at(-1).p : S0, ok: 1 });
    return { answer, steps, s0: s[0], sp, S0, n, sm, answer };
  },

  draw(st, g, { s0, sp, S0, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(trục số quá dài để vẽ)", "(line too long to draw)"]); else { const u = Math.min(38, (W - 14) / sp), X = (v) => W / 2 + (v - s0 - (sp - 1) / 2) * u, cy = y + 34, D = Math.min(28, u - 4), lo = Math.min(...st.p), hi = Math.max(...st.p); if (st.w != null) { const a = Math.max(s0, Math.min(st.w, s0 + sp - n)); g.box("w", X(a + (n - 1) / 2), cy + 6, n * u + 2, 60, { r: 10, c: "g2", fill: "tint", dash: true, layer: 0 }); } for (let v = s0; v < s0 + sp; v++) { const gp = st.gp === 0 ? v > S0[0] && v < S0[1] : st.gp === 1 ? v < S0[n - 1] && v > S0[n - 2] : false; g.box("s" + v, X(v), cy, u - 3, 34, { t: gp ? "✗" : "", size: 14, bold: true, r: 6, c: gp ? "red" : "line", ink: gp ? "red" : undefined, fill: gp ? "tint" : "pane", dash: !gp, layer: 0 }); g.text("x" + v, X(v), cy + 28, String(v), { size: 12, c: "soft" }); } st.p.forEach((v, k) => { const e = v === lo || v === hi; g.box("t" + k, X(v), cy, D, D, { t: "abcdefg"[k], size: Math.max(11, D * 0.5), bold: true, r: D / 2, c: st.ok ? "g2" : st.e === k ? "g1" : e ? "g3" : "g0", fill: "solid", on: st.e === k, layer: 2 }); }); y = cy + 46; if (!st.ok) note("lg", st.gp != null ? ["ô đỏ: khoảng trống bị phí", "red: the gap that is wasted"] : ["viên tím: hai đầu mút, được nhấc", "purple: the two ends, free to move"], { size: 12.5, c: st.gp != null ? "red" : "g3" }); }
    if (st.done) ans([`ít nhất ${answer[0]}, nhiều nhất ${answer[1]}`, `fewest ${answer[0]}, most ${answer[1]}`]);
    g.text("floor", 0, y, "");
  },
};
