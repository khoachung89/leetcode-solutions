const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3819, Rotate Non Negative Elements. Pull the non-negative numbers out into their own list, reduce k modulo its length, and pour them back starting from the shifted position; negatives never move. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, -3, 8, 2, -1, 7, 4], 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, -2, 3, -4], 3] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-1, -2, -3], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(-5, 9)), r(0, 12)];
  },
  code: [
    ["số = các số không âm của nums, theo thứ tự,   p = độ dài của số", "vals = the non-negative numbers in order,   p = length of vals"],
    ["nếu p = 0:   return nums", "if p = 0:   return nums"],
    ["d = k mod p            (xoay p bước là về như cũ)", "s = k mod p            (p steps bring everything back)"],
    ["ô không âm thứ j nhận   số[(d + j) mod p]", "the j-th non-negative cell gets   vals[(s + j) mod p]"],
    ["return nums", "return nums"],
  ],

  record([A, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ix = A.map((v, i) => (v >= 0 ? i : -1)).filter((i) => i >= 0), P = ix.map((i) => A[i]), p = P.length, d = p ? k % p : 0, answer = [...A]; ix.forEach((i, j) => (answer[i] = P[(d + j) % p])); const m = (v) => String(v).replace("-", "−"), R = answer.slice(0, 9).map(m).join(", ");
    push(0, ["Số âm đứng yên", "Negatives stay put"], [`Các số không âm được <b>xoay sang trái ${k} bước</b>, rồi điền lại vào đúng các ô của chúng.`, `The non-negative numbers are <b>rotated left by ${k}</b> and put back into their own cells.`], {});
    push(0, ["Kết quả", "The result"], [`<b>${R}</b>.`, `<b>${R}</b>.`], { k: 99, res: true });
    push(1, ["Xoay từng bước, k lần?", "Rotate one step, k times?"], ["k và độ dài đều tới 100.000: <b>10 tỉ</b> lần dời.", "Both k and the length reach 100,000: <b>10 billion</b> moves."], {});
    push(1, ["Lấy k chia dư cho n?", "Take k modulo n?"], [p && p < A.length ? `Sai. Chỉ có <b>${p} số không âm</b> tham gia, nên chia dư cho ${p}, không phải ${A.length}.` : "Cẩn thận: chia dư cho <b>số lượng số không âm</b>, và số đó có thể là 0.", p && p < A.length ? `Wrong. Only <b>${p} number${es(p)}</b> take part, so use ${p}, not ${A.length}.` : "Careful: the modulus is <b>how many are non-negative</b>, which may be 0."], {});
    push(2, ["Tách các số không âm ra", "Pull out the non-negatives"], p ? [`Được ${p} số: <b>${P.slice(0, 9).join(", ")}</b>.`, `${p} number${es(p)}: <b>${P.slice(0, 9).join(", ")}</b>.`] : ["Không có số nào, <b>giữ nguyên mảng</b>.", "There are none: <b>leave the array alone</b>."], { v: true, lines: p ? [0] : [0, 1] });
    if (p) { push(2, [`${k} mod ${p} = ${d}`, `${k} mod ${p} = ${d}`], [`Xoay đủ ${p} bước là về như cũ, nên chỉ cần <b>${d} bước</b>. Bắt đầu đọc từ số ${P[d]}.`, `${p} steps change nothing, so only <b>${d} step${es(d)}</b> matter. Start reading at ${P[d]}.`], { v: true, st0: d, lines: [2] });
    ix.slice(0, 9).forEach((i, j) => push(2, [`Ô ${i} nhận ${P[(d + j) % p]}`, `Cell ${i} gets ${P[(d + j) % p]}`], [`Vị trí (${d} + ${j}) mod ${p} = <b>${(d + j) % p}</b> trong danh sách.`, `Position (${d} + ${j}) mod ${p} = <b>${(d + j) % p}</b> in the list.`], { v: true, k: i + 1, at: i, fr: (d + j) % p, res: true, lines: [3] })); }
    end([`Kết quả: <b>${R}</b>.`, `Result: <b>${R}</b>.`], ["Hai lượt đi qua mảng: <b>thời gian tuyến tính</b>.", "Two passes over the array: <b>linear time</b>."], ["Có phần tử không tham gia? <b>Tách phần tham gia ra</b>, làm xong rồi đặt lại.", "Some items do not take part? <b>Extract the ones that do</b>, work on them, put them back."], { v: p > 0, k: 99, res: true, lines: [p ? 4 : 1] });
    return { answer, steps, A, P, k };
  },

  draw(st, g, { A, P, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = (v) => String(v).replace("-", "−"), o = { max: 46, h: 38 }; chips("k", [`k = ${k}`], () => "g3"); note("an", ["mảng nums (mờ: số âm)", "the array nums (faded: negative)"], { size: 13 }); cells("a", A.map(m), (v, i) => (A[i] < 0 ? "-" : i === st.at ? "g0!" : "g0"), o);
    if (st.v) { note("vn", ["các số không âm", "the non-negative numbers"], { size: 13 }); if (P.length) cells("v", P, (v, i) => (i === st.fr || i === st.st0 ? "g1!" : "g1"), o); else chips("e", [["trống", "empty"]], () => "-"); }
    if (st.res) { note("rn", ["kết quả", "the result"], { size: 13 }); cells("r", answer.map((v, i) => (A[i] < 0 || i < st.k ? m(v) : "")), (v, i) => (A[i] < 0 ? "-" : v === "" ? "" : i === st.at ? "g2!" : "g2"), { ...o, idx: false }); }
    if (st.done) ans(["đã điền xong", "all cells filled"]);
    g.text("floor", 0, y, "");
  },
};
