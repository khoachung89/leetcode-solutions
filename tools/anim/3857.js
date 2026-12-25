const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3857, Minimum Cost to Split into Ones. A split into a and b separates exactly a·b pairs of units, and each pair is separated once in the end, so every way costs the same: n(n − 1)/2. Viewers play, pause, step or scrub, switch language, change speed and try random sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4] },
    ex1: { name: ["Chỉ một viên", "A single ball"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 9)];
  },
  code: [
    ["tách x thành a + b tốn a · b = số cặp viên bị chia cắt", "splitting x into a + b costs a · b = pairs of balls separated"],
    ["cuối cùng mọi cặp đều bị chia cắt, mỗi cặp đúng một lần", "in the end every pair is separated, exactly once"],
    ["return n · (n − 1) / 2", "return n · (n − 1) / 2"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const answer = n * (n - 1) / 2, st0 = [], Gs = []; let G = [Array.from({ length: Math.min(n, 12) }, (_, i) => i)], s = 0; if (n <= 12) while (G.some((q) => q.length > 1)) { const i = G.reduce((b, q, k) => (q.length > G[b].length ? k : b), 0), q = G[i], a = Math.ceil(q.length / 2), x = q.slice(0, a), z = q.slice(a); s += x.length * z.length; const old = G; G = [...G.slice(0, i), x, z, ...G.slice(i + 1)]; st0.push({ x, z, s, G, old }); }
    const all = [Array.from({ length: Math.min(n, 12) }, (_, i) => i)], alt = []; for (let k = n - 1; k > 0 && alt.length < 9; k--) alt.push(k);
    push(0, ["Tách cho tới khi chỉ còn số 1", "Split until only 1s remain"], [`Tách x thành a + b tốn <b>a · b</b>. Bắt đầu từ ${n}, tìm tổng chi phí nhỏ nhất.`, `Splitting x into a + b costs <b>a · b</b>. Start from ${n} and find the least total.`], { G: all, s: 0 });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], n > 1 ? ["Hãy hình dung x là <b>x viên bi</b> nằm chung một nhóm.", "Picture x as <b>x balls</b> in one group."] : ["Đã là số 1 rồi, <b>không tốn gì</b>.", "It is 1 already: <b>nothing to pay</b>."], { G: all, s: 0 });
    push(1, ["Chia đôi hay bớt từng viên?", "Halve, or peel off one by one?"], n > 2 ? [`Bớt từng viên một: ${alt.join(" + ")}${alt.length < n - 1 ? " + …" : ""} = <b>${answer}</b>. Chia đôi có rẻ hơn không?`, `One by one: ${alt.join(" + ")}${alt.length < n - 1 ? " + …" : ""} = <b>${answer}</b>. Would halving be cheaper?`] : ["Với số lớn, có vẻ phải chọn khéo cách tách.", "For larger numbers it seems we must choose the splits well."], { G: all, s: 0 });
    push(1, ["Quy hoạch động O(n²)?", "Dynamic programming in O(n²)?"], ["Được với n ≤ 500. Nhưng tính thử sẽ thấy <b>cách tách nào cũng cho cùng kết quả</b>.", "Fine for n ≤ 500. But trying it shows that <b>every way of splitting costs the same</b>."], { G: all, s: 0 });
    push(2, ["Nối mọi cặp viên trong cùng nhóm", "Join every pair within a group"], [`Có ${answer} cặp. Khi tách a và b, có đúng <b>a · b cặp</b> bị cắt: mỗi viên bên này với mỗi viên bên kia.`, `There ${answer === 1 ? "is 1 pair" : `are ${answer} pairs`}. Splitting off a and b cuts exactly <b>a · b pairs</b>: each ball here with each ball there.`], { G: all, s: 0, e: true, lines: [0] });
    st0.slice(0, 6).forEach((q) => push(2, [`${q.x.length + q.z.length} thành ${q.x.length} + ${q.z.length}: tốn ${q.x.length * q.z.length}`, `${q.x.length + q.z.length} into ${q.x.length} + ${q.z.length}: costs ${q.x.length * q.z.length}`], [`Cắt <b>${q.x.length * q.z.length}</b> đường nối đỏ. Đã tốn ${q.s}, còn ${answer - q.s} đường.`, `Cut the <b>${q.x.length * q.z.length}</b> red link${es(q.x.length * q.z.length)}. Spent ${q.s}, ${answer - q.s} left.`], { G: q.G, s: q.s, e: true, x: q.x, z: q.z, lines: [0] }));
    if (st0.length > 6) push(2, ["Tách nốt các nhóm còn lại", "Split the remaining groups"], [`Làm y như vậy tới khi mọi viên đứng riêng: tổng <b>${answer}</b>.`, `The same until every ball stands alone: <b>${answer}</b> in total.`], { G, s: answer, e: true, lines: [0] });
    push(2, ["Mỗi đường nối bị cắt đúng một lần", "Each link is cut exactly once"], [`Hai viên đã tách thì không bao giờ chung nhóm nữa. Vậy tổng luôn là số cặp: <b>${answer}</b>.`, `Two separated balls never share a group again. So the total is always the number of pairs: <b>${answer}</b>.`], { G, s: answer, e: true, lines: [1] });
    end([`${n} × ${n - 1} / 2 = <b>${num(answer)}</b>.`, `${n} × ${n - 1} / 2 = <b>${numE(answer)}</b>.`], ["Một công thức: <b>thời gian không đổi</b>.", "One formula: <b>constant time</b>."], ["Mọi cách đều cho cùng kết quả? Hãy tìm <b>thứ gì được đếm đúng một lần</b>.", "Every way gives the same result? Look for <b>what is counted exactly once</b>."], { G, s: answer, e: true, lines: [2] });
    return { answer, steps, n: Math.min(n, 12), n0: n };
  },

  draw(st, g, { n, n0, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const R = n > 1 ? 82 : 0, cx = W / 2, cy = y + R + 26, P = Array.from({ length: n }, (_, i) => [cx + R * Math.sin(2 * Math.PI * (i + .5) / n), cy - R * Math.cos(2 * Math.PI * (i + .5) / n)]), id = P.map((_, i) => st.G.findIndex((q) => q.includes(i))), pal = ["g0", "g2", "g3", "g1", "g4"];
    if (st.e) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const cut = st.x && ((st.x.includes(i) && st.z.includes(j)) || (st.x.includes(j) && st.z.includes(i))); if (cut || id[i] === id[j]) g.line(`l${i}_${j}`, ...P[i], ...P[j], { c: cut ? "red" : "soft", w: cut ? 2.5 : 1.5, dash: !!cut }); }
    P.forEach((p, i) => { const now = st.x && (st.x.includes(i) || st.z.includes(i)); g.box("p" + i, p[0], p[1], 32, 32, { t: 1, r: 16, bold: true, size: 15, c: pal[id[i] % 5], ink: "ink", fill: "tint", on: !!now }); });
    y = cy + R + 28; note("gn", ["kích thước các nhóm", "group sizes"], { size: 13 }); chips("g", n0 > 12 ? [String(n0)] : st.G.map((q) => q.length), (v, i) => pal[i % 5], { size: 14 }); chips("s", [[`đã tốn ${st.s}`, `spent ${st.s}`]], () => "red"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
