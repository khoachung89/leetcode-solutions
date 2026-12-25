const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2369, Check if There is a Valid Partition For The Array. Mark every cut point that can be reached with good blocks. A point is reachable if the last block has 2 or 3 numbers, is of a good kind, and starts at a reachable point. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays made of small blocks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 1, 2, 3, 3, 3, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 4, 4, 5, 6]] },
    ex1: { name: ["Không cắt được", "No way to cut"], input: [[1, 1, 2, 3, 4, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const q = []; const m = r(1, 4); for (let i = 0; i < m; i++) { const v = r(1, 6), t = r(0, 2); q.push(...(t === 0 ? [v, v] : t === 1 ? [v, v, v] : [v, v + 1, v + 2])); } if (r(0, 2) === 0) q[r(0, q.length - 1)] = r(1, 7); return [q];
  },
  code: [
    ["tới[0] = đúng          (chưa cắt gì)", "ok[0] = true          (nothing cut yet)"],
    ["với i từ 2 tới n:     tới[i] đúng nếu một trong các điều sau đúng", "for i from 2 to n:     ok[i] is true if any of these holds"],
    ["    tới[i − 2]   và hai số cuối bằng nhau", "    ok[i − 2]   and the last two are equal"],
    ["    tới[i − 3]   và ba số cuối bằng nhau", "    ok[i − 3]   and the last three are equal"],
    ["    tới[i − 3]   và ba số cuối tăng đều 1", "    ok[i − 3]   and the last three go up by 1"],
    ["trả về tới[n]", "return ok[n]"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = Array(n + 1).fill(false), fr = Array(n + 1).fill(-1), T = [], sm = n <= 12; D[0] = true; const kind = (i, l) => (l === 2 ? A[i - 1] === A[i - 2] : i >= 3 ? A[i - 1] === A[i - 2] && A[i - 2] === A[i - 3] ? "eq" : A[i - 1] === A[i - 2] + 1 && A[i - 2] === A[i - 3] + 1 ? "up" : false : false);
    for (let i = 1; i <= n; i++) { const k2 = i >= 2 && kind(i, 2), k3 = i >= 3 && kind(i, 3), a = k2 && D[i - 2], b = !!k3 && D[i - 3]; if (a || b) { D[i] = true; fr[i] = a ? i - 2 : i - 3; } if (sm) T.push({ i, k2, k3, a, b, D: D.slice(0, i + 1) }); } const answer = D[n], P = []; if (answer) for (let i = n; i > 0; i = fr[i]) P.unshift([fr[i], i]); let g0 = 0; const GR = []; while (g0 < n) { const l = g0 + 2 <= n && kind(g0 + 2, 2) ? 2 : g0 + 3 <= n && kind(g0 + 3, 3) ? 3 : 0; if (!l) break; GR.push([g0, g0 + l]); g0 += l; } let far = 0; D.forEach((x, i) => { if (x) far = i; }); const bl = ([a, b]) => A.slice(a, b).join(" ");
    push(0, ["Cắt mảng thành các khối đẹp", "Cut the array into good blocks"], ["Khối đẹp: <b>hai số bằng nhau</b>, <b>ba số bằng nhau</b>, hoặc <b>ba số tăng đều 1</b>. Cắt hết được không?", "Good blocks: <b>two equal</b>, <b>three equal</b>, or <b>three going up by 1</b>. Can we use everything?"], {});
    push(0, answer ? ["Cắt được", "Yes, it can be cut"] : ["Không cắt được", "No, it cannot"], answer ? (sm ? [`${P.map(bl).join(" | ")}`, `${P.map(bl).join(" | ")}`] : ["Có cách chia vừa khít.", "There is a perfect split."]) : ["Cách nào cũng còn thừa số.", "Every way leaves something over."], { P });
    push(1, ["Thấy khối đẹp là cắt ngay?", "Cut as soon as a block is good?"], g0 < n && answer ? [`Cắt sớm thì kẹt ở <b>${A.slice(g0).slice(0, 5).join(" ")}</b>, dù có cách khác cắt được.`, `Cutting early gets stuck at <b>${A.slice(g0).slice(0, 5).join(" ")}</b>, though another way works.`] : answer ? ["Lần này may mắn. Ở chỗ khác, cắt sớm có thể <b>làm kẹt phần sau</b>.", "Lucky this time. Elsewhere an early cut may <b>ruin what follows</b>."] : ["Kẹt một cách <b>chưa nói lên</b> là mọi cách đều kẹt.", "One stuck attempt <b>does not prove</b> that all are stuck."], { P: GR, wr: g0 < n ? g0 : null });
    push(2, ["Đánh dấu các điểm cắt tới được", "Mark the reachable cut points"], ["Điểm 0 luôn tới được. Tới điểm i, chỉ cần xem <b>khối cuối cùng</b>, dài 2 hoặc 3.", "Point 0 is always reachable. For point i look only at <b>the last block</b>, of 2 or 3."], { D: [true], lines: [0] });
    if (sm) T.forEach((t) => { if (t.i === 1) return push(2, ["Điểm 1: không tới được", "Point 1: not reachable"], ["Khối nào cũng dài ít nhất 2.", "Every block has at least 2 numbers."], { D: t.D, i: 1, lines: [1] }); const ok = t.a || t.b, L = A.slice(t.i - 2, t.i).join(" "), L3 = A.slice(Math.max(0, t.i - 3), t.i).join(" "), nd = t.k2 || t.k3; push(2, [`Điểm ${t.i}: ${ok ? "tới được" : "không tới được"}`, `Point ${t.i}: ${ok ? "reachable" : "not reachable"}`], t.a ? [`Khối cuối <b>${L}</b>, bắt đầu từ điểm ${t.i - 2} tới được.`, `The last block is <b>${L}</b>, starting at reachable point ${t.i - 2}.`] : t.b ? [`Khối cuối <b>${L3}</b>, bắt đầu từ điểm ${t.i - 3} tới được.`, `The last block is <b>${L3}</b>, starting at reachable point ${t.i - 3}.`] : nd ? [`Khối ${t.k2 ? L : L3} thì đẹp, nhưng điểm ${t.k2 ? t.i - 2 : t.i - 3} <b>không tới được</b>.`, `Block ${t.k2 ? L : L3} is good, but point ${t.k2 ? t.i - 2 : t.i - 3} is <b>not reachable</b>.`] : ["Không có khối đẹp nào kết thúc ở đây.", "No good block ends here."], { D: t.D, i: t.i, a: t.a ? "g2" : t.k2 ? "red" : null, b: t.b ? "g2" : t.k3 ? "red" : null, lines: t.a ? [1, 2] : t.k3 ? [1, t.k3 === "eq" ? 3 : 4] : [1, 2, 3, 4] }); });
    else push(2, ["Đi từng điểm từ trái sang", "Point by point"], ["Mỗi điểm chỉ xem hai điểm phía trước.", "Each point looks back at two others."], { lines: [1, 2, 3, 4] });
    end(answer ? ["Điểm cuối tới được: <b>đúng</b>.", "The last point is reachable: <b>true</b>."] : [`Điểm cuối không tới được: <b>sai</b>.`, `The last point is not reachable: <b>false</b>.`], ["Mỗi điểm xét 3 trường hợp: <b>O(n)</b>.", "Three checks per point: <b>O(n)</b>."], ["Cắt dãy thành khối? Hỏi: <b>khối cuối cùng là gì</b>?", "Cutting into blocks? Ask: <b>what is the last block</b>?"], { P, D: sm ? D : [], lines: [5] });
    return { answer, steps, A: sm ? A : [], n, sm, answer };
  },

  draw(st, g, { A, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const cw = Math.min(42, (W - 30) / n), X = (i) => W / 2 + (i - n / 2) * cw, yc = y + 62, kc = ["g0", "g2", "g3", "g4"], bl = Array(n).fill(-1); (st.P || []).forEach(([a, b], z) => { for (let i = a; i < b; i++) bl[i] = z; g.line("br" + z, X(a) + 5, yc - 26, X(b) - 5, yc - 26, { c: kc[z % 4], w: 3 }); }); A.forEach((v, i) => { const use3 = st.b === "g2" && st.a !== "g2", inA = st.i != null && st.a && !use3 && i >= st.i - 2 && i < st.i, inB = st.i != null && !inA && st.b && (!st.a || use3) && i >= st.i - 3 && i < st.i, c = bl[i] >= 0 ? kc[bl[i] % 4] : st.wr != null && i >= st.wr ? "red" : inA ? (st.a === "g2" ? "g2" : "red") : inB ? (st.b === "g2" ? "g2" : "red") : ""; g.box("a" + i, X(i + 0.5), yc, cw - 6, 34, { t: String(v), size: Math.min(17, cw * 0.45), bold: true, r: 6, c, fill: c ? "tint" : "pane", on: inA || inB }); }); const py = yc + 44; for (let i = 0; i <= n; i++) { const k = st.D && i < st.D.length ? st.D[i] : null; g.line("t" + i, X(i), yc + 18, X(i), py - 11, { c: "soft", w: 1 }); g.box("p" + i, X(i), py, 20, 20, { t: String(i), size: 11.5, bold: true, r: 10, c: k == null ? "soft" : k ? "g2" : "red", fill: k == null ? "pane" : "tint", on: st.i === i || (st.done && i === n) }); } if (st.i != null) { if (st.b) g.line("ab", X(st.i - 3), py + 12, X(st.i), py + 12, { c: st.b, w: 2.4, arrow: true, bend: -28, dash: st.b === "red" }); if (st.a) g.line("aa", X(st.i - 2), py + 12, X(st.i), py + 12, { c: st.a, w: 2.4, arrow: true, bend: -18, dash: st.a === "red" }); } y = py + 46; if (st.D) note("l", ["xanh: tới được, đỏ: không", "green: reachable, red: not"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
