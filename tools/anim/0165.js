const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 165, Compare Version Numbers. Read both versions one part at a time as whole numbers. Leading zeros vanish, a missing part counts as 0, and the first difference decides. Viewers play, pause, step or scrub, switch language, change speed and try random versions of 1 to 4 parts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1.02.0.10", "1.2"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1.2", "1.10"] },
    ex1: { name: ["Thừa số 0 vẫn bằng nhau", "Extra zeros, still equal"], input: ["1.0", "1.0.0.0"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const z = (v) => (r(0, 3) ? "" : "0") + v, a = arr(r(1, 4), () => r(0, 12)), b = a.slice(0, r(1, a.length)); if (r(0, 2)) b[b.length - 1] = r(0, 12); if (!r(0, 2) && b.length < 4) b.push(r(0, 1)); return [a.map(z).join("."), b.map(z).join(".")];
  },
  code: [
    "i = j = 0",
    "while i < len(v1) or j < len(v2):",
    "    a, i = read_number(v1, i)    # past the end: 0",
    "    b, j = read_number(v2, j)",
    "    if a != b: return -1 if a < b else 1",
    "    i += 1; j += 1    # skip the dot",
    "return 0",
  ],

  record([u, v]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [], read = (s, i) => { let x = 0, k = i; while (k < s.length && s[k] !== ".") x = x * 10 + +s[k++]; return [x, k]; };
    let i = 0, j = 0, answer = 0; while (i < u.length || j < v.length) { const [a, p] = read(u, i), [b, q] = read(v, j); S.push({ a, b, ua: [i, p], vb: [j, q], raw: [u.slice(i, p), v.slice(j, q)] }); if (a !== b) { answer = a < b ? -1 : 1; break; } i = p + 1; j = q + 1; }
    // Independent check: split, pad with zeros, compare as lists.
    { const a = u.split(".").map(Number), b = v.split(".").map(Number); let w = 0; for (let k = 0; k < Math.max(a.length, b.length) && !w; k++) w = Math.sign((a[k] || 0) - (b[k] || 0)); if (w !== answer) throw new Error("differs from splitting"); }
    const toy = u.length <= 16 && v.length <= 16, str = u === v ? 0 : u < v ? -1 : 1, bad = str !== answer; let p = 0; while (p < u.length && u[p] === v[p]) p++;
    const say = (x) => (x < 0 ? ["version1 cũ hơn", "version1 is older"] : x > 0 ? ["version1 mới hơn", "version1 is newer"] : ["hai phiên bản bằng nhau", "the versions are equal"]), at = say(answer);
    push(0, ["Phiên bản nào mới hơn?", "Which version is newer?"], ["So <b>từng phần giữa các dấu chấm</b>, từ trái sang. Trả về −1, 0 hoặc 1.", "Compare <b>part by part between the dots</b>, from the left. Return −1, 0 or 1."]);
    push(0, [`Kết quả ${num(answer)}: ${at[0]}`, `The result is ${numE(answer)}: ${at[1]}`], ["Mỗi phần là một <b>số</b>: 02 cũng là 2. Phần bị thiếu coi như 0.", "Each part is a <b>number</b>: 02 is just 2. A missing part counts as 0."]);
    push(1, ["So như hai chuỗi chữ?", "Compare them as text?"], bad ? (p < u.length && p < v.length ? [`Ký tự khác nhau đầu tiên là “${u[p]}” và “${v[p]}”, nên ra <b>${num(str)}</b>. Sai: máy so mặt chữ, không so giá trị.`, `The first characters that differ are “${u[p]}” and “${v[p]}”, which gives <b>${numE(str)}</b>. Wrong: it compares the letters, not the values.`] : [`Một chuỗi dài hơn nên ra <b>${num(str)}</b>. Sai: phần thừa chỉ toàn số 0.`, `One text is longer, which gives <b>${numE(str)}</b>. Wrong: the extra parts are all 0.`]) : ["Ở đây tình cờ đúng. Với “1.10” và “1.9” thì hỏng: chữ “1” đứng trước “9”, mà <b>10 lớn hơn 9</b>.", "It happens to work here. With “1.10” and “1.9” it fails: “1” comes before “9”, yet <b>10 is larger than 9</b>."], bad ? { p } : {});
    push(1, ["Đọc từng cặp số rồi so", "Read a pair of numbers, then compare"], ["Hai con trỏ cùng đi, mỗi lần đọc một phần. <b>Hết chuỗi thì đọc ra 0</b>, nên không cần bù gì cả.", "Two pointers move along, one part at a time. <b>Past the end they read 0</b>, so no padding is needed."]);
    if (toy) S.forEach((q, k) => {
      const end0 = [], end1 = [], z = q.raw.map((s) => s.length > 1 && s[0] === "0"); if (!q.raw[0] || !q.raw[1]) { const w = q.raw[0] ? 2 : 1; end0.push(`version${w} đã hết, coi như <b>0</b>.`); end1.push(`version${w} has ended, so it counts as <b>0</b>.`); }
      q.raw.forEach((s, t) => { if (z[t]) { end0.push(`“${s}” đọc thành ${num(t ? q.b : q.a)}.`); end1.push(`“${s}” reads as ${numE(t ? q.b : q.a)}.`); } });
      const eq = q.a === q.b; end0.push(eq ? "Bằng nhau, xem tiếp." : "Khác nhau là <b>dừng ngay</b>, không xem phần sau."); end1.push(eq ? "Equal, move on." : "A difference <b>ends it</b>, later parts do not matter.");
      push(2, [`Phần ${num(k + 1)}: ${num(q.a)} ${eq ? "=" : q.a < q.b ? "<" : ">"} ${num(q.b)}`, `Part ${numE(k + 1)}: ${numE(q.a)} ${eq ? "=" : q.a < q.b ? "<" : ">"} ${numE(q.b)}`], [end0.join(" "), end1.join(" ")], { k, ua: q.ua, vb: q.vb, lines: eq ? [1, 2, 3, 5] : [1, 2, 3, 4] });
    });
    else push(2, ["So từng phần", "Compare part by part"], [`${num(S.length)} cặp số.`, `${numE(S.length)} pair${es(S.length)} of numbers.`], { lines: [1, 2, 3, 4, 5] });
    if (!answer && toy) push(2, ["Hết cả hai chuỗi", "Both texts have ended"], ["Không có cặp nào khác nhau.", "No pair was different."], { k: S.length, lines: [1, 6] });
    end([`<b>${num(answer)}</b>: ${at[0]}.`, `<b>${numE(answer)}</b>: ${at[1]}.`], ["Mỗi ký tự đọc một lần: <b>O(n + m)</b> thời gian, <b>O(1)</b> bộ nhớ.", "Each character is read once: <b>O(n + m)</b> time, <b>O(1)</b> memory."], ["Hai dãy dài ngắn khác nhau? Cho dãy đã hết trả về <b>giá trị trung hòa</b>, ở đây là 0. Bài 2 và 415 cũng cộng như vậy.", "Two sequences of different lengths? Let the finished one give a <b>neutral value</b>, here 0. Problems 2 and 415 add numbers the same way."], { k: S.length });
    return { answer, steps, u, v, S, toy };
  },

  draw(st, g, { u, v, S, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(chuỗi dài, không vẽ)", "(texts too long to draw)"]); else {
      const L = Math.max(u.length, v.length), c = Math.min(36, (W - 14) / L), x0 = W / 2 - L * c / 2, size = Math.min(18, c * .62);
      [[u, st.ua, "version1"], [v, st.vb, "version2"]].forEach(([s, seg, name], t) => {
        g.text("n" + t, x0 + 2, y + 9, name, { size: 13, a: "start" });
        [...s].forEach((ch, i) => { const dot = ch === ".", on = seg && i >= seg[0] && i < seg[1], old = seg && i < seg[0]; if (dot) g.text("d" + t + i, x0 + (i + .5) * c, y + 40, "•", { size: 13, bold: true, c: i === st.p ? "red" : "soft" }); else g.box("h" + t + "_" + i, x0 + (i + .5) * c, y + 38, c - 3, 34, { t: ch, size, bold: true, r: Math.min(6, c / 4), ...look(i === st.p ? "red#" : on ? "g1#" : old ? "line" : "g0") }); });
        y += 64;
      });
      y += 4;
      if (st.k !== undefined) {
        const m = S.length, cell = (q, t) => (q.raw[t] ? "" : "~"), T = table("t", [0, 1].map((t) => S.map((q, i) => (i <= st.k ? String(t ? q.b : q.a) : ""))), (x, t, i) => { const q = S[i]; if (x === "") return "line-"; return (q.a !== q.b ? "g3#" : i === st.k ? "g1" : "g0") + cell(q, t); }, { top: S.map((_, i) => i + 1), side: ["version1", "version2"], sw: 66, max: 60, h: 38, size: 17 });
        note("k", ["số đọc được ở từng phần, nét đứt: phần thiếu", "number read in each part, dashed: missing"], { size: 13 });
      }
    }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
