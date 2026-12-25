const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3499, Maximize Active Section with Trade I. Erasing the block of ones between two blocks of zeros fuses everything into one long block, which the second step fills. The erased ones come back, so the profit is just two neighboring zero blocks. Viewers play, pause, step or scrub, switch language, change speed and try random bit strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["10010110001"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1000100"] },
    ex1: { name: ["Không trao đổi được", "No trade possible"], input: ["1001"] },
    ex2: { name: ["Xen kẽ", "Alternating"], input: ["01010"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(6, 11), () => (r(0, 9) < 6 ? "0" : "1")).join("")];
  },
  code: [
    ["số_1 = số ký tự 1 trong s,   lời = 0,   trước = 0", "ones = count of 1 in s,   gain = 0,   prev = 0"],
    ["với mỗi khối 0 dài d, từ trái sang:", "for each block of 0 of length d, from the left:"],
    ["    nếu trước > 0:   lời = max(lời, trước + d)", "    if prev > 0:   gain = max(gain, prev + d)"],
    ["    trước = d", "    prev = d"],
    ["trả về số_1 + lời", "return ones + gain"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, Z = []; let on = 0; for (let i = 0; i < n;) { let j = i; while (j < n && s[j] === s[i]) j++; if (s[i] === "0") Z.push([i, j]); else on += j - i; i = j; } let g0 = 0, bp = -1; const T = []; for (let q = 1; q < Z.length; q++) { const a = Z[q - 1][1] - Z[q - 1][0], b = Z[q][1] - Z[q][0], o = g0; if (a + b > g0) { g0 = a + b; bp = q; } if (T.length < 8) T.push({ q, a, b, o, g: g0 }); } const answer = on + g0, sm = n <= 13, bz = bp > 0 ? [Z[bp - 1][0], Z[bp - 1][1], Z[bp][0], Z[bp][1]] : null, c = bz ? bz[2] - bz[1] : 0;
    push(0, ["Được trao đổi tối đa một lần", "At most one trade is allowed"], ["Đổi một khối 1 bị 0 kẹp hai bên thành 0, rồi đổi một khối 0 bị 1 kẹp hai bên thành 1. Hai đầu coi như có <b>số 1 tưởng tượng</b>.", "Turn a block of 1 between zeros into 0, then a block of 0 between ones into 1. Both ends have <b>an imaginary 1</b>."], {});
    push(0, [`Được nhiều nhất ${num(answer)} số 1`, `At most ${numE(answer)} one${es(answer)}`], bz ? [`Ban đầu có ${num(on)}, lời thêm <b>${num(g0)}</b>.`, `Start with ${numE(on)} and gain <b>${numE(g0)}</b>.`] : ["Không có cách trao đổi nào, nên <b>giữ nguyên</b>.", "No trade is possible, so <b>nothing changes</b>."], { z: bz, r: 2 });
    push(1, ["Thử mọi cặp khối?", "Try every pair of blocks?"], ["Mỗi khối 1 để xóa kèm mỗi khối 0 để lấp: <b>O(n²)</b> cách.", "Each block to erase with each block to fill: <b>O(n²)</b> ways."], {});
    push(1, ["Lấp khối 0 dài nhất là xong?", "Just fill the longest block of 0?"], ["Không. Trước đó <b>bắt buộc phải mất</b> một khối 1.", "No. You <b>must lose</b> a block of 1 first."], {});
    if (bz) { push(2, ["Bước một: xóa khối 1 ở giữa", "Step one: erase the block between"], [`Mất ${num(c)} số 1, nhưng ba khối <b>dính thành một</b> khối 0 dài.`, `We lose ${numE(c)} one${es(c)}, but three blocks <b>fuse into one</b> long block of 0.`], { z: bz, r: 1, lines: [1] }); push(2, ["Bước hai: lấp chính khối đó", "Step two: fill that very block"], [`Lấy lại đủ số đã mất, <b>lời đúng hai khối 0</b>: ${num(g0)}.`, `The lost ones come back, so <b>the gain is both zero blocks</b>: ${numE(g0)}.`], { z: bz, r: 2, lines: [2] }); }
    else push(2, ["Chưa đủ hai khối 0", "Fewer than two blocks of 0"], ["Không có khối 1 nào bị <b>0 kẹp hai bên</b> để xóa.", "No block of 1 sits <b>between zeros</b>, so none can be erased."], { lines: [1, 3] });
    if (sm) T.forEach((t) => push(2, [`Hai khối 0 kề nhau: ${t.a} + ${t.b}`, `Neighboring zero blocks: ${t.a} + ${t.b}`], t.g > t.o ? [`Lời <b>${t.a + t.b}</b>, tốt nhất tới giờ.`, `Gain <b>${t.a + t.b}</b>, the best so far.`] : [`Lời ${t.a + t.b}, không hơn ${t.o}.`, `Gain ${t.a + t.b}, not above ${t.o}.`], { pr: [Z[t.q - 1], Z[t.q]], g: t.g, lines: [1, 2, 3] }));
    end([`${num(on)} + ${num(g0)} = <b>${num(answer)}</b>.`, `${numE(on)} + ${numE(g0)} = <b>${numE(answer)}</b>.`], ["Một lượt duyệt các khối: <b>O(n)</b>, bộ nhớ O(1).", "One pass over the blocks: <b>O(n)</b>, O(1) memory."], ["Hai bước liền nhau? Tính <b>tổng thay đổi</b> của cả hai, nhiều thứ triệt tiêu.", "Two steps in a row? Work out <b>the net change</b>; much of it cancels."], { z: bz, r: 2, g: g0, lines: [4] });
    return { answer, steps, s, sm, on };
  },

  draw(st, g, { s, sm, on, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const n = s.length, F = ["1", ...s, "1"], lk = (v, i, r) => { const k = i - 1, e = !i || i === n + 1; if (e) return "~-"; if (st.pr) { if (st.pr.some(([a, b]) => k >= a && k < b)) return "g1!"; if (k >= st.pr[0][1] && k < st.pr[1][0]) return "red"; } if (st.z && k >= st.z[0] && k < st.z[3]) { const md = k >= st.z[1] && k < st.z[2]; return r === 2 ? (md ? "g2" : "g2!") : r === 1 ? (md ? "red!" : "g1") : md ? "red!" : "g1!"; } return v === "1" ? "g0" : ""; }, o = { idx: false, max: 38, h: 34 };
    note("h0", ["ban đầu:", "original:"], { size: 13 }); cells("a", F, (v, i) => lk(v, i, 0), o); const row = (key, w, r) => { note(key + "h", w, { size: 13 }); const on2 = st.z && st.r >= r; cells(key, F.map((v, i) => (!on2 ? "" : i && i <= n && i - 1 >= st.z[0] && i - 1 < st.z[3] ? (r === 1 ? "0" : "1") : v)), (v, i) => (on2 ? lk(v, i, r) : "-"), o); }; row("p", ["sau khi xóa khối 1:", "after erasing the ones:"], 1); row("q", ["sau khi lấp khối 0:", "after filling the zeros:"], 2);
    if (!st.done && st.g != null) chips("z", [[`có sẵn: ${on}`, `ones: ${on}`], [`lời: ${st.g}`, `gain: ${st.g}`]], (_, i) => (i ? "g2" : "g0")); }
    if (st.done) ans([`${answer} số 1`, `${answer} one${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
