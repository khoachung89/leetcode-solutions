const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2609, Find the Longest Balanced Substring of a Binary String. A balanced piece always sits across the border between a block of 0s and the block of 1s right after it, so each border gives twice the shorter of the two blocks. Viewers play, pause, step or scrub, switch language, change speed and try random binary strings of 5 to 12 characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["001000110111"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["01000111"] },
    ex1: { name: ["Số 1 đứng trước hết", "All the 1s come first"], input: ["1100"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 4); let s = r(0, 2) ? "" : "1"; for (let i = 0; i < n && s.length < 9; i++) s += "0".repeat(r(1, 3)) + "1".repeat(r(1, 3)); return [s.slice(0, 12)];
  },
  code: [
    "best = 0;  i = 0",
    "while i < n:",
    "    zeros = ones = 0",
    "    while i < n and s[i] == \"0\":",
    "        zeros += 1;  i += 1",
    "    while i < n and s[i] == \"1\":",
    "        ones += 1;  i += 1",
    "    best = max(best, 2 * min(zeros, ones))",
    "return best",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, G = []; let i = 0, answer = 0, bw = null;
    while (i < n) { const a = i; let z = 0, o = 0; while (s[i] === "0") { z++; i++; } while (s[i] === "1") { o++; i++; } const m = Math.min(z, o); G.push({ a, z, o, m, w: m ? [a + z - m, a + z + m - 1] : null, was: answer }); if (2 * m > answer) { answer = 2 * m; bw = G.at(-1).w; } }
    let plain = 0, eq = 0, ew = null; for (let a = 0; a < n; a++) for (let b = a + 2; b <= n; b += 2) { const t = s.slice(a, b), h = (b - a) / 2; if (t === "0".repeat(h) + "1".repeat(h)) plain = Math.max(plain, b - a); if ([...t].filter((c) => c === "0").length === h && b - a > eq) { eq = b - a; ew = [a, b - 1]; } }
    if (plain !== answer) throw new Error("recorded run differs from brute force");
    push(0, ["Khối 0 rồi khối 1, dài bằng nhau", "A block of 0s, then as many 1s"], ["Đoạn <b>cân bằng</b> là một loạt số 0, rồi tới một loạt số 1 dài đúng bằng vậy. Tìm đoạn cân bằng dài nhất.", "A <b>balanced</b> piece is a run of 0s followed by a run of 1s of the same length. Find the longest one."]);
    push(0, answer ? [`Dài nhất là ${answer}`, `The longest has ${answer} characters`] : ["Không có đoạn nào: 0", "There is none: 0"], answer ? [`Đoạn tô màu: ${answer / 2} số 0 rồi ${answer / 2} số 1.`, `The coloured piece: ${answer / 2} zero${es(answer / 2)}, then ${answer / 2} one${es(answer / 2)}.`] : ["Không có số 1 nào đứng ngay sau số 0. Đoạn rỗng vẫn được tính, nên đáp án là 0.", "No 1 comes right after a 0. The empty piece still counts, so the answer is 0."], { bw });
    push(1, ["Chỉ đếm cho bằng nhau là chưa đủ", "Equal counts are not enough"], eq > answer ? [`Đoạn màu đỏ có ${eq / 2} số 0 và ${eq / 2} số 1, dài ${eq}. Nhưng trong đó có số 1 đứng <b>trước</b> số 0, nên không cân bằng.`, `The red piece has ${eq / 2} zero${es(eq / 2)} and ${eq / 2} one${es(eq / 2)}, length ${eq}. But it has a 1 <b>before</b> a 0, so it is not balanced.`] : ["Số lượng bằng nhau thôi chưa đủ: mọi số 0 phải đứng <b>trước</b> mọi số 1. Còn thử hết mọi đoạn thì tốn tới O(n³).", "The counts must match, and every 0 must also stand <b>before</b> every 1. Testing every piece costs up to O(n³)."], { ew: eq > answer ? ew : null });
    push(1, ["Đoạn cân bằng nằm vắt qua ranh giới 0|1", "A balanced piece sits across a 0|1 border"], ["Nó chứa đúng một chỗ chuyển từ 0 sang 1. Ở mỗi chỗ như vậy, khối <b>ngắn hơn</b> quyết định: dài nhất là 2 × khối ngắn.", "It holds exactly one change from 0 to 1. At each such border the <b>shorter</b> block decides: at most 2 × the shorter one."], { bars: 1 });
    push(2, ["Đọc từng cặp khối", "Read the blocks in pairs"], ["Mỗi lượt đọc hết một khối 0, rồi hết khối 1 ngay sau nó.", "Each round reads a whole block of 0s, then the whole block of 1s after it."], { k: -1, b: 0, lines: [0] });
    G.slice(0, 25).forEach((q, k) => {
      push(2, [`Đọc được ${q.z} số 0 và ${q.o} số 1`, `Read ${q.z} zero${es(q.z)} and ${q.o} one${es(q.o)}`], q.m ? [`Khối ngắn hơn có <b>${q.m}</b> số.`, `The shorter block has <b>${q.m}</b>.`] : q.z ? ["Sau các số 0 này không còn số 1 nào.", "No 1s follow these 0s."] : ["Trước các số 1 này không có số 0 nào.", "No 0s stand before these 1s."], { k, b: q.was, z: q.z, o: q.o, lines: [2, 3, 4, 5, 6] });
      push(2, q.m ? [`2 × ${q.m} = ${2 * q.m}`, `2 × ${q.m} = ${2 * q.m}`] : ["Chỗ này không được gì", "Nothing here"], 2 * q.m > q.was ? [`Dài hơn ${q.was}, nên ghi lại <b>${2 * q.m}</b>.`, `Longer than ${q.was}, so keep <b>${2 * q.m}</b>.`] : [`Không dài hơn ${q.was}, giữ nguyên.`, `Not longer than ${q.was}, so nothing changes.`], { k, w: q.w, b: Math.max(q.was, 2 * q.m), z: q.z, o: q.o, lines: [7] });
    });
    end([`Đoạn cân bằng dài nhất có độ dài <b>${answer}</b>.`, `The longest balanced piece has length <b>${answer}</b>.`], ["Mỗi ký tự đọc một lần: <b>O(n)</b>, bộ nhớ O(1).", "Each character is read once: <b>O(n)</b> time, O(1) memory."], ["Khi đoạn cần tìm phải nằm vắt qua ranh giới hai khối, hãy <b>đọc theo từng khối</b>. Bài 0696 cũng làm như vậy.", "When the piece must cross a border between two blocks, <b>read block by block</b>. Problem 0696 works the same way."], { bw, lines: [8] });
    return { answer, steps, s, n, G };
  },

  draw(st, g, { s, n, G, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const list = [...s], inn = (p, i) => p && i >= p[0] && i <= p[1], cur = st.k >= 0 ? G[st.k] : null;
    const R = cells("c", list, (v, i) => {
      if (inn(st.bw, i) || inn(st.w, i)) return "g2#";
      if (inn(st.ew, i)) return "red";
      if (cur) return i >= cur.a && i < cur.a + cur.z + cur.o ? (v === "0" ? "g0!" : "g3!") : i < cur.a ? "line-" : "line";
      return v === "0" ? "g0" : "g3";
    }, { max: 44, idx: false });
    if (st.bars) for (const q of G) if (q.m) { const x = (R.X(q.a + q.z) + R.X(q.a + q.z - 1)) / 2; g.line("bd" + q.a, x, R.y - 25, x, R.y + 25, { c: "g1", w: 3, layer: 2 }); }
    y += 6;
    note("lg", st.ew ? ["đỏ: đủ số lượng nhưng sai thứ tự", "red: right counts, wrong order"] : ["xanh dương: số 0 · tím: số 1", "blue: 0s · purple: 1s"], { size: 13 });
    if (st.k !== undefined) { if (cur) note("zo", [`khối 0: ${st.z} · khối 1: ${st.o}`, `block of 0s: ${st.z} · block of 1s: ${st.o}`], { size: 15, bold: true, c: "ink" }); else y += 25; note("b", [`dài nhất tới giờ: ${st.b}`, `longest so far: ${st.b}`], { size: 15, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
