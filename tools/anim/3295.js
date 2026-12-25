const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3295, Report Spam Message. The same question is asked over and over: is this word on the banned list? Put the list into a hash set so each question is instant, and stop at the second hit. Viewers play, pause, step or scrub, switch language, change speed and try random messages and banned words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["get", "gold", "today", "big", "gold", "sale"], ["win", "gold", "free"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["hello", "programming", "fun"], ["world", "programming", "leetcode"]] },
    ex1: { name: ["Cấm lặp lại không tính thêm", "Repeats in the list add nothing"], input: [["spam", "x", "y"], ["spam", "spam"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = ["win", "gold", "free", "sale", "hi", "today", "news", "tea"]; return [arr(r(4, 7), () => w[r(0, 7)]), arr(r(2, 4), () => w[r(0, 7)])];
  },
  code: [
    ["cấm = tập băm chứa mọi từ bị cấm,     đếm = 0", "banned = hash set of the banned words,     count = 0"],
    ["với mỗi từ trong tin nhắn:", "for each word of the message:"],
    ["    từ đó có trong cấm:   đếm += 1", "    the word is in banned:   count += 1"],
    ["        đếm = 2:   trả về đúng", "        count = 2:   return true"],
    ["trả về sai", "return false"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = new Set(B), n = A.length, U = [...S], sm = n <= 9 && U.length <= 6 && [...A, ...U].every((w) => w.length <= 12), T = [], H = []; let answer = false; for (let i = 0; i < n; i++) { const h = S.has(A[i]); if (h) H.push(i); if (sm) T.push({ i, h, H: [...H] }); if (H.length === 2) { answer = true; break; } } const cm = `${num(n)} × ${num(B.length)}`;
    push(0, ["Tin nhắn này có phải spam?", "Is this message spam?"], ["Là spam khi có <b>ít nhất hai từ</b> (lặp lại cũng tính) trùng hẳn với một từ bị cấm.", "It is when <b>at least two words</b>, repeats included, exactly match a banned word."], {});
    push(0, answer ? ["Đúng là spam", "Yes, it is spam"] : ["Không phải spam", "No, it is not"], answer ? [`“${A[H[0]]}” và “${A[H[1]]}” đều bị cấm.`, `“${A[H[0]]}” and “${A[H[1]]}” are both banned.`] : H.length ? [`Chỉ có một từ bị cấm: “${A[H[0]]}”.`, `Only one word is banned: “${A[H[0]]}”.`] : ["Không có từ nào bị cấm.", "None of the words is banned."], { H: [...H], fin: true });
    push(1, ["So từng từ với cả danh sách cấm?", "Compare each word with the whole list?"], ["Hai danh sách tới <b>10⁵</b> từ: 10¹⁰ lần so.", "Both lists reach <b>10⁵</b> words: 10¹⁰ comparisons."], {});
    push(2, ["Bỏ các từ cấm vào một tập băm", "Put the banned words in a hash set"], [S.size < B.length ? "Tra một từ gần như tức thì. Từ lặp trong danh sách <b>tự gộp lại</b>." : "Tra một từ gần như tức thì, dù danh sách dài bao nhiêu.", S.size < B.length ? "Looking up a word is nearly instant. Repeats in the list <b>merge by themselves</b>." : "Looking up a word is nearly instant, however long the list."], { set: true, H: [], lines: [0] });
    T.forEach((t) => push(2, [`“${A[t.i]}”: ${t.h ? "bị cấm" : "không bị cấm"}`, `“${A[t.i]}”: ${t.h ? "banned" : "not banned"}`], t.H.length === 2 ? ["Đủ <b>hai từ</b>, dừng ngay và trả về đúng.", "That makes <b>two</b>; stop right here with true."] : t.h ? ["Mới có <b>một từ</b>, xem tiếp.", "Only <b>one</b> so far; keep looking."] : ["Không có trong tập, đi tiếp.", "Not in the set; move on."], { ...t, set: true, lines: t.h ? (t.H.length === 2 ? [1, 2, 3] : [1, 2]) : [1] })); if (!sm) push(2, ["Tra từng từ của tin nhắn", "Look up each word of the message"], ["Dừng khi đủ hai lần trùng.", "Stop once two match."], { lines: [1, 2, 3] });
    end(answer ? ["Có hai từ bị cấm: <b>đúng</b>.", "Two words are banned: <b>true</b>."] : ["Chưa đủ hai từ bị cấm: <b>sai</b>.", "Fewer than two banned words: <b>false</b>."], ["Mỗi từ được đọc một lần: <b>O(tổng độ dài)</b>.", "Each word is read once: <b>O(total length)</b>."], ["Hỏi “có trong danh sách không” nhiều lần? <b>Dùng tập băm</b>.", "Asking “is it on the list” many times? <b>Use a hash set</b>."], { H: [...H], fin: true, set: true, lines: [answer ? 3 : 4] });
    return { answer, steps, A, B, U, sm };
  },

  draw(st, g, { A, B, U, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(lists too long to draw)"]); else { const H = st.H || []; note("mn", ["tin nhắn:", "message:"], { size: 13 }); chips("m", A, (_, i) => (H.includes(i) ? "red!" : i === st.i ? "g2!" : st.i != null && i < st.i ? "g2" : ""), { size: 15 }); y += 4; note("bn", st.set ? ["tập băm các từ bị cấm:", "hash set of banned words:"] : ["danh sách cấm:", "banned list:"], { size: 13 }); const L = st.set ? U : B; chips("c", L, (w) => (st.i != null && A[st.i] === w ? "red#" : "g4"), { size: 15 }); if (st.set && !st.done) note("ct", [`đếm: ${H.length}`, `count: ${H.length}`], { bold: true }); }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
