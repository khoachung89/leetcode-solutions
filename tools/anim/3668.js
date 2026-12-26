const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3668, Restore Finishing Order. Walk the finishing order and keep only the friends. Because the order itself is walked, the friends come out in the order they finished. A set makes each check one step. Viewers play, pause, step or scrub, switch language, change speed and try random races of 4 to 8 runners.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 5, 1, 4, 3], [1, 2, 4, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 2, 5, 4], [1, 3, 4]] },
    ex1: { name: ["Ai cũng là bạn", "Everyone is a friend"], input: [[4, 3, 2, 1], [1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8), o = arr(n, (i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [o[i], o[j]] = [o[j], o[i]]; } const m = r(1, n), f = [...o].sort(() => Math.random() - 0.5).slice(0, m).sort((a, b) => a - b); return [o, f];
  },
  code: [
    "is_friend = set(friends)",
    "result = []",
    "for x in order:",
    "    if x in is_friend:",
    "        result.append(x)",
    "return result",
  ],

  record([O, F]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = O.length, m = F.length, answer = [...F].sort((a, b) => O.indexOf(a) - O.indexOf(b)), S = new Set(F), same = answer.join() === F.join(), out = [];
    push(0, ["Bạn bè về đích theo thứ tự nào?", "In what order did the friends finish?"], ["Hàng trên là thứ tự về đích của <b>mọi người</b>. Hàng dưới là mã số các bạn, xếp <b>từ nhỏ tới lớn</b>.", "The top row is the finishing order of <b>everyone</b>. Below are your friends' numbers, listed <b>from small to large</b>."], { i: -1, out: [] });
    push(0, ["Các bạn, theo thứ tự về đích", "The friends, in finishing order"], [`Người về trước đứng trước: <b>${answer.join(", ")}</b>.`, `Whoever finished earlier comes first: <b>${answer.join(", ")}</b>.`], { i: -1, out: answer, ok: true });
    push(1, ["Trả luôn danh sách bạn?", "Just return the friends list?"], same ? [`Lần này ${F.join(", ")} tình cờ đúng thứ tự về đích, nhưng nói chung thì không.`, `This time ${F.join(", ")} happens to be the finishing order, but in general it is not.`] : [`${F.join(", ")} là thứ tự <b>mã số</b>. Bạn về đích đầu tiên lại là <b>${answer[0]}</b>, nên sai thứ tự.`, `${F.join(", ")} is the order of the <b>numbers</b>. But the first friend to finish was friend <b>${answer[0]}</b>, so the order is wrong.`].map((s, i) => (answer[0] === F[0] ? [`${F.join(", ")} là thứ tự <b>mã số</b>, còn thứ tự về đích là ${answer.join(", ")}.`, `${F.join(", ")} is the order of the <b>numbers</b>, while they finished as ${answer.join(", ")}.`][i] : s)), { i: -1, out: F, bad: !same });
    push(1, ["Đi theo thứ tự về đích rồi lọc", "Walk the finishing order and filter"], ["Duyệt hàng trên từ trái sang phải, chỉ giữ người là bạn. Lọc <b>không làm đổi thứ tự</b>.", "Go along the top row from left to right and keep only friends. Filtering <b>never changes the order</b>."], { i: -1, out: [] });
    push(2, ["Bỏ bạn bè vào tập hợp", "Put the friends into a set"], ["Hỏi “có phải bạn không” chỉ mất một bước, không cần dò cả danh sách.", "Asking “is this a friend” takes one step, with no search through the list."], { i: -1, out: [], lines: [0, 1] });
    O.forEach((x, i) => { const y = S.has(x); if (y) out.push(x); push(2, y ? [`Hạng ${i + 1}: số ${x} là bạn`, `Place ${i + 1}: number ${x} is a friend`] : [`Hạng ${i + 1}: số ${x} không phải bạn`, `Place ${i + 1}: number ${x} is not a friend`], y ? [`Thêm <b>${x}</b> vào cuối kết quả.`, `Add <b>${x}</b> to the end of the result.`] : ["Bỏ qua.", "Skip."], { i, hit: y ? x : 0, out: [...out], lines: y ? [2, 3, 4] : [2, 3] }); });
    if (out.join() !== answer.join()) throw new Error("recorded run differs from sorting by place");
    end([`Các bạn về đích theo thứ tự <b>${answer.join(", ")}</b>.`, `The friends finished in the order <b>${answer.join(", ")}</b>.`], [`Mỗi người được hỏi một lần: <b>O(n + m)</b>, với n người chạy và m bạn. Tập hợp tốn O(m).`, `Each runner is checked once: <b>O(n + m)</b>, for n runners and m friends. The set takes O(m).`], ["Cần giữ thứ tự của dãy nào thì <b>duyệt dãy đó</b>. Dãy kia chỉ dùng để tra cứu, nên bỏ vào <b>tập hợp</b>.", "<b>Walk the list</b> whose order you must keep. The other one is only for lookups, so put it in a <b>set</b>."], { i: n, out: answer, ok: true, lines: [5] });
    return { answer, steps, O, F, S };
  },

  draw(st, g, { O, F, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    note("h1", ["thứ tự về đích, hạng ghi bên dưới", "finishing order, places written below"], { size: 13.5 });
    const R = cells("o", O, (v, i) => (st.i === i ? (S.has(v) ? "g2#" : "g1#") : st.ok && S.has(v) ? "g2" : i < st.i ? (S.has(v) ? "g2" : "line-") : "g0"), { base: 1, max: 48 });
    note("h2", ["bạn bè", "friends"], { size: 13.5 });
    cells("f", F, (v) => (st.hit === v ? "g2#" : "g3"), { idx: false, max: 42, h: 34 });
    note("h3", st.bad ? ["kết quả, sai thứ tự", "result, in the wrong order"] : ["kết quả", "result"], { size: 13.5, c: st.bad ? "red" : undefined });
    cells("r", F.map((_, i) => st.out[i] ?? ""), (v, i) => (v === "" ? "line~" : st.bad ? "red" : st.ok || i === st.out.length - 1 && st.hit ? "g2#" : "g2"), { idx: false, max: 42, h: 34 });
    g.text("floor", 0, y, "");
  },
};
