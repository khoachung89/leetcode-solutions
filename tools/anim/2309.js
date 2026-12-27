const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2309, Greatest English Letter in Upper and Lower Case. Put every character in a set, then try the letters from Z down to A and stop at the first one that is there in both cases. Viewers play, pause, step or scrub, switch language, change speed and try random words of 5 to 9 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["arRAzFif"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["lEeTcOdE"] },
    ex1: { name: ["Không chữ nào đủ đôi", "No letter has both"], input: ["AbCdE"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => "abdkrxzABDKRXZ"[r(0, 13)]).join("")];
  },
  code: [
    "seen = set(s)",
    "for c in range(ord(\"Z\"), ord(\"A\") - 1, -1):",
    "    if chr(c) in seen and chr(c + 32) in seen:",
    "        return chr(c)",
    "return \"\"",
  ],

  record([s]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", set = new Set(s), lo = (c) => c.toLowerCase(); let plain = "";
    for (const a of s) for (const b of s) if (a !== b && a === a.toUpperCase() && b === a.toLowerCase() && a > plain) plain = a;
    const top = [...s].map((c) => c.toUpperCase()).sort().at(-1), topOnly = !(set.has(top) && set.has(lo(top)));
    push(0, ["Chữ lớn nhất có cả HOA lẫn thường", "The greatest letter in both cases"], ["Chữ càng gần <b>Z</b> càng lớn. Tìm chữ lớn nhất xuất hiện ở <b>cả hai dạng</b> trong chuỗi, trả về dạng hoa.", "Letters closer to <b>Z</b> are greater. Find the greatest one that appears in <b>both forms</b>, and return it in upper case."], {});
    push(0, plain ? [`Đáp án: ${plain}`, `Answer: ${plain}`] : ["Không có chữ nào", "There is no such letter"], plain ? [`Chuỗi có cả <b>${plain}</b> lẫn <b>${lo(plain)}</b>, và không chữ nào lớn hơn được như thế.`, `The string has both <b>${plain}</b> and <b>${lo(plain)}</b>, and no greater letter does.`] : ["Mỗi chữ chỉ có một dạng, nên trả về chuỗi rỗng.", "Every letter has only one form, so return the empty string."], { hit: plain || null });
    push(1, [`Lấy luôn chữ lớn nhất là ${top}?`, `Just take the greatest letter, ${top}?`], topOnly ? [`Trong chuỗi chỉ có <b>${set.has(top) ? top : lo(top)}</b>, thiếu <b>${set.has(top) ? lo(top) : top}</b>. Lớn nhất chưa chắc đã đủ đôi.`, `The string only has <b>${set.has(top) ? top : lo(top)}</b>, and <b>${set.has(top) ? lo(top) : top}</b> is missing. The greatest letter need not have both forms.`] : ["Lần này thì đúng, nhưng chữ lớn nhất chưa chắc đã có <b>đủ hai dạng</b>.", "This time it works, but the greatest letter need not have <b>both forms</b>."], topOnly ? { look: top } : { hit: top });
    push(1, ["Ghi lại những gì có, rồi hỏi từ Z xuống", "Note what is there, then ask from Z down"], ["Có một <b>tập hợp</b> thì hỏi “có chữ này không?” được trả lời ngay. Đi từ lớn xuống nhỏ thì chữ <b>đầu tiên</b> đủ đôi chính là đáp án.", "With a <b>set</b>, “is this letter there?” is answered at once. Going from great to small, the <b>first</b> letter with both forms is the answer."], {});
    push(2, [`Cho ${s.length} ký tự vào tập hợp`, `Put the ${s.length} characters into a set`], [`Có ${set.size} ký tự khác nhau. Mỗi cột là một chữ: hoa ở trên, thường ở dưới.`, `There ${set.size === 1 ? "is 1 different character" : `are ${set.size} different characters`}. Each column is one letter: upper case above, lower case below.`], { tab: true, at: 26, lines: [0] });
    let answer = "", i = 25;
    while (i >= 0 && !answer) { const c = AZ[i], U = set.has(c), L = set.has(lo(c)); if (U && L) { answer = c; push(2, [`${c}: có cả ${c} và ${lo(c)}`, `${c}: both ${c} and ${lo(c)} are there`], ["Đủ đôi. Mọi chữ lớn hơn đều đã bị loại, nên <b>dừng ngay</b>.", "Both forms. All greater letters have been ruled out, so <b>stop here</b>."], { tab: true, at: i, end: i, hit: c, lines: [1, 2, 3] }); break; }
      if (U || L) { push(2, [`${c}: chỉ có ${U ? c : lo(c)}`, `${c}: only ${U ? c : lo(c)} is there`], [`Thiếu <b>${U ? lo(c) : c}</b>, đi tiếp.`, `<b>${U ? lo(c) : c}</b> is missing, move on.`], { tab: true, at: i, end: i, lines: [1, 2] }); i--; continue; }
      let j = i; while (j > 0 && !set.has(AZ[j - 1]) && !set.has(lo(AZ[j - 1]))) j--; push(2, j < i ? [`${c} tới ${AZ[j]}: không có`, `${c} to ${AZ[j]}: not there`] : [`${c}: không có`, `${c}: not there`], j < i ? ["Các chữ này không xuất hiện, bỏ qua cả loạt.", "None of these letters appear, so skip them all."] : ["Chữ này không xuất hiện.", "This letter does not appear."], { tab: true, at: j, end: i, lines: [1, 2] }); i = j - 1; }
    if (answer !== plain) throw new Error("recorded run differs from comparing all pairs");
    end(answer ? [`Chữ lớn nhất có đủ hai dạng: <b>${answer}</b>.`, `The greatest letter with both forms: <b>${answer}</b>.`] : ["Không chữ nào đủ hai dạng: trả về <b>chuỗi rỗng</b>.", "No letter has both forms: return the <b>empty string</b>."], ["Đọc chuỗi một lượt rồi hỏi nhiều nhất 26 chữ: <b>O(n)</b>.", "One pass over the string, then at most 26 letters to ask about: <b>O(n)</b>."], ["Cần thứ <b>lớn nhất</b> thỏa điều kiện, mà chỉ có ít ứng viên? Thử từ lớn xuống và dừng ở cái <b>đầu tiên</b> đạt.", "Need the <b>greatest</b> thing that fits, with few candidates? Try from the top and stop at the <b>first</b> one that works."], { tab: true, at: answer ? AZ.indexOf(answer) : 0, hit: answer || null, lines: answer ? [3] : [4] });
    return { answer, steps, s, AZ };
  },

  draw(st, g, { s, AZ, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const has = new Set(s); y += 4;
    cells("s", [...s], (v) => (st.hit && v.toUpperCase() === st.hit ? "g2#" : st.look && v.toUpperCase() === st.look ? "red#" : "g0"), { max: 44, h: 36, idx: false });
    if (st.tab) { y += 4; const p = Math.min(36, (W - 8) / 13); for (let i = 25; i >= 0; i--) { const k = 25 - i, x = W / 2 + (k % 13 - 6) * p, y0 = y + 14 + (k > 12 ? 70 : 0), c = AZ[i], past = i >= st.at, now = st.end !== undefined && i <= st.end && i >= st.at; [c, c.toLowerCase()].forEach((v, r) => { const on = has.has(v); g.box("t" + v, x, y0 + r * 28, p - 3, 26, { t: v, size: 15, bold: on, r: 5, c: st.hit === c ? "g2" : now ? (on ? "g1" : "line") : on ? (past ? "red" : "g0") : "line", fill: on ? (st.hit === c ? "solid" : "tint") : "none", ink: on ? (st.hit === c ? undefined : "ink") : "soft", on: now, dash: !on, dim: past && !now && st.hit !== c }); }); } y += 138; note("lg", ["ô nét đứt: chữ không có trong chuỗi", "dashed: not in the string"], { size: 13 }); }
    if (st.done) ans(answer || ["chuỗi rỗng", "empty string"]);
    g.text("floor", 0, y, "");
  },
};
