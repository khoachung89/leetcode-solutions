const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1849, Splitting a String Into Descending Consecutive Values. Only the first piece is a free choice. Its value fixes every later one, and reading stops as soon as a piece grows past the value it must have. Viewers play, pause, step or scrub, switch language, change speed and try random short digit strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["10009998"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["050043"] },
    ex1: { name: ["Không cắt được", "No way to cut"], input: ["9080701"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    if (r(0, 1)) { const a = r(2, 120), k = r(2, 4); let s = ""; for (let i = 0; i < k && a - i >= 0; i++) s += "0".repeat(r(0, 2)) + (a - i); return [s.slice(0, 14)]; } return [arr(r(1, 9), () => r(0, 3) ? r(0, 9) : 0).join("")];
  },
  code: [
    ["với mỗi đoạn đầu (không phải cả chuỗi),     giá trị v:", "for each first piece (not the whole string),     with value v:"],
    ["    phần còn lại phải là v − 1, v − 2, …          (kiểm tra bằng đệ quy)", "    the rest must be v − 1, v − 2, …          (checked recursively)"],
    ["kiểm tra(i, cần):", "check(i, need):"],
    ["    đọc thêm từng chữ số,     vượt quá “cần” thì dừng", "    read digit by digit,     stop once it exceeds “need”"],
    ["    đúng bằng “cần”:     thử kiểm tra tiếp với cần − 1", "    exactly “need”:     try to check on with need − 1"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 20, T = []; let answer = false; const V = (a, b) => BigInt(s.slice(a, b)); for (let e = 1; e < n && !answer; e++) { let deep = [[0, e]]; const go = (i, w, P) => { if (P[P.length - 1][1] > deep[deep.length - 1][1] || P.length > deep.length) deep = P.slice(); if (i === n) return true; if (w < 0n) return false; let v = 0n; for (let j = i; j < n; j++) { v = v * 10n + BigInt(s[j]); if (v > w) break; if (v === w && go(j + 1, w - 1n, [...P, [i, j + 1]])) return true; } return false; }; const v = V(0, e), ok = go(e, v - 1n, [[0, e]]); if (ok) answer = true; const L = deep[deep.length - 1]; T.push({ e, v: String(v), ok, P: deep, need: String(V(L[0], L[1]) - 1n).replace("-", "−") }); } const best = T.find((t) => t.ok), sq = (P) => P.map(([a, b]) => String(V(a, b))).join(", "), f = (x) => (x.length > 9 ? x.slice(0, 8) + "…" : x);
    push(0, ["Cắt thành dãy giảm đúng 1", "Cut into values falling by 1"], ["Cắt chuỗi thành ít nhất hai đoạn, mỗi đoạn <b>kém đoạn trước đúng 1</b>. Đoạn được phép có số 0 ở đầu.", "Cut the string into at least two pieces, each <b>exactly 1 less</b> than the one before. Leading zeros are allowed."], {});
    push(0, answer ? ["Cắt được", "It can be cut"] : ["Không cắt được", "It can’t be cut"], answer ? [`Các giá trị: ${best.P.length <= 6 ? sq(best.P) : `${sq(best.P.slice(0, 3))}, …`}.`, `The values: ${best.P.length <= 6 ? sq(best.P) : `${sq(best.P.slice(0, 3))}, …`}.`] : ["Không đoạn đầu nào dẫn tới lời giải.", "No first piece leads to a solution."], { P: answer ? best.P : [], ok: true });
    push(1, ["Thử mọi cách đặt vết cắt?", "Try every set of cuts?"], [`Có 2^${n - 1} = ${num(Math.pow(2, n - 1))} cách, mà hầu hết <b>sai ngay từ đoạn thứ hai</b>.`, `There are 2^${n - 1} = ${numE(Math.pow(2, n - 1))} of them, and most <b>fail at the second piece</b>.`], {});
    push(2, ["Chỉ đoạn đầu là được chọn", "Only the first piece is a choice"], ["Đoạn đầu là v thì đoạn sau <b>bắt buộc</b> là v − 1, rồi v − 2… Đọc thêm chữ số thì giá trị không giảm, nên vượt là dừng.", "If the first is v, the next <b>must be</b> v − 1, then v − 2… Reading more digits never lowers a value, so stop when it passes."], { lines: [0, 1] });
    if (n === 1) push(2, ["Chỉ có một chữ số", "Just one digit"], ["Không thể cắt thành hai đoạn.", "It can’t be cut in two."], { lines: [0] });
    const SH = T.length <= 8 ? T : [...T.slice(0, 5), ...T.slice(-2)]; SH.forEach((t, q) => { if (T.length > 8 && q === 5) push(2, [`${T.length - 7} đoạn đầu nữa đều hỏng`, `${T.length - 7} more first pieces fail`], ["Đoạn sau vượt quá giá trị cần, hoặc hết chữ số.", "The next piece gets too large, or the digits run out."], { lines: [3] }); push(2, [`Đoạn đầu ${f(t.v)}${t.ok ? ": được" : ""}`, `First piece ${f(t.v)}${t.ok ? ": it works" : ""}`], t.ok ? ["Mọi đoạn đều khớp tới hết chuỗi.", "Every piece fits, right to the end."] : [`Tới đây cần một đoạn bằng <b>${f(t.need)}</b> nhưng ${t.need.startsWith("−") ? "không có số âm" : "không đọc ra được"}.`, `Here a piece equal to <b>${f(t.need)}</b> is needed, but ${t.need.startsWith("−") ? "there are no negatives" : "none can be read"}.`], { P: t.P, ok: t.ok, need: t.ok ? null : t.need, lines: t.ok ? [3, 4] : [2, 3] }); });
    end(answer ? ["Cắt được: <b>đúng</b>.", "It can be cut: <b>true</b>."] : ["Không cắt được: <b>sai</b>.", "It can’t be cut: <b>false</b>."], ["Thử n − 1 đoạn đầu, dừng sớm: khoảng <b>O(n²)</b>.", "n − 1 first pieces with early stops: about <b>O(n²)</b>."], ["Trước khi thử mọi cách, hỏi: <b>cái gì thật sự được chọn?</b>", "Before trying everything, ask <b>what is really a free choice</b>."], { P: answer ? best.P : [], ok: true, lines: [answer ? 4 : 1] });
    return { answer, steps, s: sm ? s : "", n, sm, answer };
  },

  draw(st, g, { s, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(40, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yc = y + 34, P = st.P || [], C = ["g0", "g1", "g3", "g4", "g2"], own = {}; P.forEach(([a, b], q) => { for (let i = a; i < b; i++) own[i] = q; }); const end = P.length ? P[P.length - 1][1] : 0; [...s].forEach((c, i) => { const q = own[i]; g.box("d" + i, X(i), yc, u - (u < 20 ? 2 : 5), 38, { t: c, size: Math.max(11.5, Math.min(20, u - 5)), bold: q != null, r: u < 20 ? 3 : 6, c: q != null ? C[q % 5] : P.length ? "red" : "g0", fill: q != null ? "tint" : "pane" }); }); P.forEach(([a, b], q) => { const v = s.slice(a, b).replace(/^0+(?=.)/, ""), x = (X(a) + X(b - 1)) / 2; g.line("u" + q, X(a) - u / 2 + 3, yc + 27, X(b - 1) + u / 2 - 3, yc + 27, { c: C[q % 5], w: 3 }); if (v.length * 8 <= (b - a) * u + 10) g.text("v" + q, x, yc + 42, v, { size: 15, bold: true, c: C[q % 5] }); if (q) g.line("c" + q, X(a) - u / 2, yc - 26, X(a) - u / 2, yc + 26, { c: "ink", w: 2, dash: true, layer: 2 }); }); y = yc + 62; if (st.need != null) { const t = st.need.length > 12 ? st.need.slice(0, 11) + "…" : st.need; chips("n", [[`cần: ${t}`, `need: ${t}`]], () => "red", { size: 14, h: 28 }); } }
    if (st.done) ans(answer ? ["cắt được", "true"] : ["không cắt được", "false"]);
    g.text("floor", 0, y, "");
  },
};
