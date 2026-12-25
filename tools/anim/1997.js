const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1997, First Day Where You Have Been in All the Rooms. On first reaching room i, every earlier room has been visited an even number of times, just as on the first day in the room we are sent back to. So the walk back up repeats a stretch already walked, and one formula gives the next first day. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of rooms.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 0, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 0, 2]] },
    ex1: { name: ["Luôn bị đẩy về phòng 0", "Always sent back to room 0"], input: [[0, 0, 0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [Array.from({ length: r(2, 5) }, (_, i) => r(0, i))];
  },
  code: [
    ["đầu[0] = 0          (đầu[i] = ngày đầu tiên tới phòng i)", "first[0] = 0          (first[i] = first day in room i)"],
    ["với i = 0 … n − 2:", "for i = 0 … n − 2:"],
    ["    về phòng j = nextVisit[i]:   1 ngày;     đi lại từ j lên i:   đầu[i] − đầu[j] ngày;     sang i + 1:   1 ngày", "    back to room j = nextVisit[i]:   1 day;     again from j up to i:   first[i] − first[j] days;     on to i + 1:   1 day"],
    ["    đầu[i + 1] = 2 × đầu[i] − đầu[j] + 2          (mod 10⁹ + 7)", "    first[i + 1] = 2 × first[i] − first[j] + 2          (mod 10⁹ + 7)"],
    ["trả về đầu[n − 1]", "return first[n − 1]"],
  ],

  record([V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = V.length, P = 1000000007, F = [0]; for (let i = 0; i < n - 1; i++) F.push((((2 * F[i] - F[V[i]] + 2) % P) + P) % P); const answer = F[n - 1], sm = n <= 6 && answer <= 62; const W0 = [0]; if (sm) { const c = Array(n).fill(0); let at = 0; c[0] = 1; for (let d = 1; d <= answer; d++) { at = c[at] % 2 ? V[at] : at + 1; c[at]++; W0.push(at); } }
    push(0, ["Ngày nào đã ghé đủ mọi phòng?", "On which day are all rooms visited?"], ["Ngày 0 ở phòng 0. Vào phòng i lần <b>lẻ</b> thì hôm sau về phòng nextVisit[i], lần <b>chẵn</b> thì sang phòng i + 1.", "Day 0 is room 0. After an <b>odd</b> visit to room i, go back to room nextVisit[i]; after an <b>even</b> one, on to room i + 1."], { k: 0 });
    push(0, [`Ngày ${num(answer)}`, `Day ${numE(answer)}`], ["Đường gấp khúc cho biết mỗi ngày ở phòng nào.", "The zigzag shows the room on each day."], { k: answer });
    push(1, ["Mô phỏng từng ngày?", "Simulate day by day?"], [`Số ngày có thể <b>gấp đôi sau mỗi phòng</b>. Với ${num(100000)} phòng thì không bao giờ xong, nên đề mới lấy số dư.`, "The days may <b>double with every room</b>. With 100,000 rooms it never ends, hence the remainder."], { k: Math.min(answer, 4) });
    push(2, ["Quãng đường lặp lại y hệt", "The same walk is repeated"], ["Lần đầu tới phòng i thì mọi phòng trước đều đã vào <b>chẵn lần</b>. Bị đẩy về j, tình trạng giống hệt <b>ngày đầu tiên ở j</b>.", "On first reaching room i, all earlier rooms have <b>even counts</b>. Sent back to j, everything is as on <b>the first day in j</b>."], { k: 0, f: 1, lines: [0] });
    if (sm) for (let i = 0; i < n - 1; i++) { const j = V[i], q = F[i] - F[j]; push(2, [`Phòng ${i + 1}: ngày ${F[i + 1]}`, `Room ${i + 1}: day ${F[i + 1]}`], [`Từ ngày ${F[i]}: về phòng ${j} (1), ${q ? `đi lại đoạn cũ (${F[i]} − ${F[j]} = ${q})` : "vào lại chính nó (0)"}, sang phòng ${i + 1} (1).`, `From day ${F[i]}: back to room ${j} (1), ${q ? `repeat the old stretch (${F[i]} − ${F[j]} = ${q})` : "the same room again (0)"}, on to room ${i + 1} (1).`], { k: F[i + 1], f: i + 2, a: [F[j], F[i]], b: [F[i] + 1, F[i] + 1 + q], lines: [1, 2, 3] }); } else push(2, ["Một công thức cho mỗi phòng", "One formula per room"], ["Dùng lại số ngày đã tính, không đi lại.", "Reuse the days already computed, without walking again."], { k: 0, f: n, lines: [1, 2, 3] });
    end([`Ngày <b>${num(answer)}</b>.`, `Day <b>${numE(answer)}</b>.`], ["Mỗi phòng một phép tính: <b>O(n)</b>.", "One calculation per room: <b>O(n)</b>."], ["Trạng thái quay lại y như cũ? <b>Dùng lại chi phí</b> của đoạn đã đi.", "The state is the same as before? <b>Reuse the cost</b> of the stretch."], { k: answer, f: n, lines: [4] });
    return { answer, steps, V: sm ? V : [], F: sm ? F : [], w0: W0, n, sm, last: answer, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { V, F, w0, n, sm, last, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]); else { const lw = 34, u = Math.min(26, (W - lw - 22) / last), x0 = W / 2 - (lw + u * last) / 2 + lw, X = (d) => x0 + d * u, dy = Math.min(38, 170 / n), yb = y + 16 + (n - 1) * dy, Y = (q) => yb - q * dy; for (let q = 0; q < n; q++) { g.line("h" + q, x0 - 6, Y(q), X(last) + 6, Y(q), { c: "line", w: 1, layer: 0 }); g.text("r" + q, x0 - 24, Y(q), String(q), { size: 13, bold: true, c: "g0" }); } const band = (key, [a, b], c) => { const p = Math.max(...w0.slice(a, b + 1)); g.box(key, (X(a) + X(b)) / 2, (Y(p) + Y(Math.min(...w0.slice(a, b + 1)))) / 2, (b - a) * u + 16, (p - Math.min(...w0.slice(a, b + 1))) * dy + 20, { t: "", r: 8, c, fill: "tint", layer: 0 }); }; if (st.a) { band("ba", st.a, "g3"); band("bb", st.b, "g1"); } for (let d = 1; d <= st.k; d++) g.line("w" + d, X(d - 1), Y(w0[d - 1]), X(d), Y(w0[d]), { c: "g0", w: 2.4 }); const D = u < 11 ? 6 : 10; for (let d = 0; d <= st.k; d++) { const fr = F[w0[d]] === d; g.box("d" + d, X(d), Y(w0[d]), fr ? D + 3 : D, fr ? D + 3 : D, { t: "", r: (fr ? D + 3 : D) / 2, c: fr ? "g2" : "g0", fill: "solid", layer: 2 }); } const stp = Math.max(1, Math.ceil(20 / u)); for (let d = 0; d <= last; d += stp) g.text("t" + d, X(d), yb + 22, String(d), { size: 11.5, c: "soft" }); g.text("un", x0 - 24, yb + 22, ["ngày", "day"], { size: 11, c: "soft" }); y = yb + 36; if (st.f) table("f", [V, F.map((v, i) => (i < st.f ? v : ""))], (v, i, j) => (i ? (j < st.f ? "g2" + (j === st.f - 1 && st.a ? "#" : "") : "line~") : st.a && j === st.f - 2 ? "g3!" : "line"), { side: [["nextVisit", "nextVisit"], ["đầu", "first"]], sw: 62, max: 44, h: 28, size: 14 }); }
    if (st.done) ans([`ngày ${out}`, `day ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
