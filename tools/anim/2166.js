const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2166, Design Bitset. Flipping never touches the bits. One flag says how to read them, the real bit is the stored one combined with the flag, and a running count of ones answers the questions at once. Viewers play, pause, step or scrub, switch language, change speed and try random calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["Bitset", "fix", "fix", "flip", "count", "unfix", "fix", "all", "flip", "one", "toString"], [[6], [2], [5], [], [], [0], [1], [], [], [], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["Bitset", "fix", "fix", "flip", "all", "unfix", "flip", "one", "unfix", "count", "toString"], [[5], [3], [1], [], [], [0], [], [], [0], [], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 7), o = ["Bitset"], a = [[n]]; for (let q = r(6, 10); q--;) { const w = ["fix", "fix", "unfix", "flip", "flip", "all", "one", "count", "toString"][r(0, 8)]; o.push(w); a.push(w === "fix" || w === "unfix" ? [r(0, n - 1)] : []); } o.push("toString"); a.push([]); return [o, a];
  },
  code: [
    ["lưu = mảng số 0,     cờ = 0,     số1 = 0          (bit thật = lưu[i] XOR cờ)", "stored = zeros,     flag = 0,     ones = 0          (real bit = stored[i] XOR flag)"],
    ["fix(i):   bit thật là 0 thì đổi lưu[i],   số1 += 1", "fix(i):   if the real bit is 0, toggle stored[i],   ones += 1"],
    ["unfix(i):   bit thật là 1 thì đổi lưu[i],   số1 −= 1", "unfix(i):   if the real bit is 1, toggle stored[i],   ones −= 1"],
    ["flip:   đổi cờ,     số1 = size − số1", "flip:   toggle flag,     ones = size − ones"],
    ["all:   số1 = size,       one:   số1 > 0,       count:   số1", "all:   ones = size,       one:   ones > 0,       count:   ones"],
    ["toString:   ghi ra mọi bit thật", "toString:   write out all real bits"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = args[0][0], B = Array(n).fill(0), answer = [null], log = [], sm = n <= 10; let f = 0, c = 0; const st0 = (x) => ({ B: sm ? [...B] : [], f, c: [num(c), numE(c)], ...x }), e0 = st0({ q: 0 }), nq = [num(n), numE(n)]; const F = [["để nguyên", "read as they are"], ["đọc ngược lại", "read reversed"]];
    ops.forEach((op, q) => { if (!q) return; const i = args[q][0], put = (vi, en, tx, x) => log.length < 20 && log.push([vi, en, tx, st0({ q, ...x })]); let a = null; if (op === "fix" || op === "unfix") { const want = op === "fix" ? 1 : 0, re = B[i] ^ f, ch = re !== want; if (ch) { B[i] ^= 1; c += want ? 1 : -1; } put(`${op}(${i})`, `${op}(${i})`, ch ? [`Bit thật đang là ${re}. Đổi bit <b>lưu</b> thành ${B[i]}${f ? " (vì cờ = 1)" : ""}. Số 1: ${num(c)}.`, `The real bit is ${re}. The <b>stored</b> bit becomes ${B[i]}${f ? " (since flag = 1)" : ""}. Ones: ${numE(c)}.`] : [`Bit thật đã là ${re}: <b>không làm gì</b>.`, `The real bit is already ${re}: <b>do nothing</b>.`], { i, ch, lines: [want ? 1 : 2] }); } else if (op === "flip") { f ^= 1; const p = c; c = n - c; put("flip: chỉ đổi cờ", "flip: only the flag", [`Không đụng bit nào. Số 1 thành ${nq[0]} − ${num(p)} = <b>${num(c)}</b>.`, `No bit is touched. Ones become ${nq[1]} − ${numE(p)} = <b>${numE(c)}</b>.`], { fl: true, lines: [3] }); } else if (op === "toString") { a = B.map((b) => b ^ f).join(""); put("toString", "toString", ["Lúc này mới phải đọc hết: mỗi bit lưu XOR cờ.", "Only now everything is read: each stored bit XOR the flag."], { rd: true, lines: [5] }); } else { a = op === "all" ? c === n : op === "one" ? c > 0 : c; const w = typeof a === "number" ? [num(a), numE(a)] : a ? ["đúng", "true"] : ["sai", "false"]; put(`${op}: ${w[0]}`, `${op}: ${w[1]}`, [`Nhìn số 1 là biết: có ${num(c)} trong ${nq[0]} bit.`, `The count of ones tells: ${numE(c)} of ${nq[1]} bits.`], { ct: true, lines: [4] }); } answer.push(a); });
    push(0, ["Một dãy bit biết tự đảo", "A row of bits that can flip"], ["Bật, tắt một bit, <b>đảo cả dãy</b>, hỏi có mấy bit 1. Mọi lệnh phải nhanh.", "Set or clear a bit, <b>flip them all</b>, ask how many are 1. Every call must be fast."], e0);
    push(1, ["Đảo từng bit thật?", "Really flip every bit?"], [`Mỗi lần flip phải đi hết dãy. `+num(1e5)+` lệnh × `+num(1e5)+` bit là <b>quá chậm</b>.`, "Each flip walks the whole row. 100,000 calls × 100,000 bits is <b>far too slow</b>."], e0);
    push(2, ["Chỉ giữ một cờ và một số đếm", "Just a flag and a count"], ["Bit thật = bit lưu <b>XOR</b> cờ. Cờ bằng 1 thì đọc ngược lại. Số bit 1 được giữ sẵn.", "Real bit = stored <b>XOR</b> flag. With flag 1 everything is read reversed. The number of ones is kept ready."], { ...e0, lines: [0] });
    log.forEach(([vi, en, tx, x]) => push(2, [vi, en], tx, x));
    end(["Mọi lệnh đã có câu trả lời.", "Every call is answered."], ["Mọi lệnh <b>O(1)</b>, trừ toString là O(size).", "Every call is <b>O(1)</b>, except toString at O(size)."], ["Thao tác lên cả dãy? <b>Ghi vào một cờ</b>, đọc tới đâu tính tới đó.", "An operation on everything? <b>Note it in a flag</b>, apply it when reading."], st0({ q: 99 }));
    return { answer, steps, ops, args, n0: n, sm, answer };
  },

  draw(st, g, { ops, args, n0, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const sw = 48, cw = Math.min(40, (W - sw - 6) / n0), x0 = W / 2 - (sw + cw * n0) / 2 + sw, a = y + 32, b = a + 46; g.text("l0", x0 - sw / 2 - 2, a, ["lưu", "stored"], { size: 13, c: "soft" }); g.text("l1", x0 - sw / 2 - 2, b, ["thật", "real"], { size: 13, c: "soft" }); for (let i = 0; i < n0; i++) { const X = x0 + (i + 0.5) * cw, v = st.B[i], w = v ^ st.f, cur = st.i === i; g.text("x" + i, X, a - 24, String(i), { size: 12, c: "soft" }); g.box("s" + i, X, a, cw - 5, 30, { t: String(v), size: 16, bold: true, r: 5, c: v ? "g0" : "line", fill: v ? "tint" : "pane", on: cur && st.ch }); g.box("r" + i, X, b, cw - 5, 34, { t: String(w), size: 18, bold: true, r: 5, c: w ? "g2" : "line", ink: w ? undefined : "soft", fill: w ? "solid" : "pane", on: cur || st.fl || st.rd }); } y = b + 26; }
    chips("f", [[`cờ = ${st.f}`, `flag = ${st.f}`], [`số 1: ${st.c[0]}`, `ones: ${st.c[1]}`]], (_, i) => (i ? "g2" + (st.ct || st.fl ? "!" : "") : (st.f ? "g1" : "") + (st.fl ? "!" : "")), { size: 14, h: 27 });
    note("cn", ["các lệnh", "the calls"], { size: 13 }); chips("c", ops.slice(1, 13).map((o, i) => { const q = i + 1, dn = st.q >= q, v = answer[q], s = args[q].length ? `(${args[q][0]})` : ""; if (!dn || v === null || o === "toString") return o + s; return typeof v === "number" ? `${o}: ${v}` : [`${o}: ${v ? "đúng" : "sai"}`, `${o}: ${v}`]; }), (_, i) => (i + 1 === st.q ? "g3!" : st.q > i + 1 ? "g3" : "-"), { size: 13, h: 25 });
    g.text("floor", 0, y, "");
  },
};
