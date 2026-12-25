const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2349, Design a Number Container System. The slots always tell the truth, and every number has a heap of slots where it was once written. When the top slot no longer holds the number, throw it away and look at the next one. Viewers play, pause, step or scrub, switch language, change speed and try random calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["NumberContainers", "change", "change", "change", "find", "change", "change", "find", "find", "find"], [[], [4, 7], [1, 7], [3, 7], [7], [1, 5], [3, 5], [7], [5], [9]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["NumberContainers", "find", "change", "change", "change", "change", "find", "change", "find"], [[], [10], [2, 10], [1, 10], [3, 10], [5, 10], [10], [1, 20], [10]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = ["NumberContainers"], a = [[]]; for (let q = r(6, 10); q--;) { if (r(0, 2)) { o.push("change"); a.push([r(1, 5), r(1, 3)]); } else { o.push("find"); a.push([r(1, 3)]); } } return [o, a];
  },
  code: [
    ["ô[chỉ số] = số đang chứa,     mỗi số một heap các chỉ số (nhỏ nhất ở đỉnh)", "slot[index] = number stored now,     one heap of indexes per number (smallest on top)"],
    ["change:   ghi vào ô,   đẩy chỉ số vào heap của số mới          (heap của số cũ không sửa)", "change:   write the slot,   push the index on the new number's heap          (leave the old heap)"],
    ["find:   nhìn chỉ số ở đỉnh heap của số đó", "find:   look at the top index of that number's heap"],
    ["    ô này giờ chứa số khác:   vứt đi,   nhìn cái kế tiếp", "    the slot holds another number now:   throw it away,   look at the next"],
    ["    đúng số:   trả về chỉ số.     Heap trống:   −1", "    it holds the number:   return the index.     Empty heap:   −1"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = new Map(), H = new Map(), answer = [], log = [], sn = (x) => ({ S: [...S].sort((x1, x2) => x1[0] - x2[0]).slice(0, 9).map(([i, v]) => [i, v, num(i), numE(i), num(v), numE(v)]), H: [...H].slice(0, 5).map(([v, h]) => [v, num(v), numE(v), h.slice(0, 8).map((i) => [i, num(i), numE(i), S.get(i) === v])]), ...x });
    ops.forEach((op, q) => { const v = args[q], put = (x) => log.length < 18 && log.push(sn({ q, op, v, ...x })); if (!q) { answer.push(null); return; } if (op === "change") { const o = S.get(v[0]); S.set(v[0], v[1]); if (!H.has(v[1])) H.set(v[1], []); const h = H.get(v[1]); h.push(v[0]); h.sort((a, b) => a - b); answer.push(null); put({ i: v[0], x: v[1], old: o }); } else { const h = H.get(v[0]) || []; while (h.length && S.get(h[0]) !== v[0]) { put({ skip: true, x: v[0], i: h[0], now: S.get(h[0]) }); h.shift(); } const a = h.length ? h[0] : -1; answer.push(a); put(a < 0 ? { none: true, x: v[0] } : { hit: true, x: v[0], i: a }); } });
    const e0 = { q: 0, S: [], H: [] };
    push(0, ["Số này nằm ở ô nhỏ nhất nào?", "What is the smallest slot with it?"], ["<b>change</b> ghi một số vào ô, có thể đè lên số cũ. <b>find</b> hỏi ô nhỏ nhất đang chứa một số.", "<b>change</b> writes a number into a slot, maybe over an old one. <b>find</b> asks for the smallest slot holding a number."], e0);
    push(1, ["Mỗi lần hỏi lại dò mọi ô?", "Check every slot each time?"], ["Với 100.000 lệnh thì tới <b>hàng tỉ</b> lượt dò.", "With 100,000 calls that is <b>billions</b> of checks."], e0);
    push(2, ["Mỗi số một heap, xoá lười", "One heap per number, lazy removal"], ["Khi một ô bị ghi đè, chỉ số cũ <b>cứ nằm lại</b> trong heap cũ. Khi nó lên đỉnh, nhìn vào ô là biết.", "When a slot is overwritten, its index <b>stays</b> in the old heap. Once on top, one look at the slot tells."], { ...e0, lines: [0] });
    log.forEach((l) => push(2, l.op === "change" ? [`Ghi ${num(l.x)} vào ô ${num(l.i)}`, `Write ${numE(l.x)} in slot ${numE(l.i)}`] : l.skip ? [`Ô ${num(l.i)} giờ chứa ${num(l.now)}`, `Slot ${numE(l.i)} now holds ${numE(l.now)}`] : l.hit ? [`Số ${num(l.x)}: ô nhỏ nhất là ${num(l.i)}`, `Number ${numE(l.x)}: smallest slot is ${numE(l.i)}`] : [`Số ${num(l.x)}: trả về −1`, `Number ${numE(l.x)}: return −1`], l.op === "change" ? (l.old != null && l.old !== l.x ? [`Đè lên ${num(l.old)}. Heap của ${num(l.old)} <b>không đụng tới</b>.`, `It replaces ${numE(l.old)}. The heap of ${numE(l.old)} is <b>not touched</b>.`] : [`Đẩy ${num(l.i)} vào heap của số ${num(l.x)}.`, `Push ${numE(l.i)} on the heap of ${numE(l.x)}.`]) : l.skip ? [`Không còn là ${num(l.x)} nữa: <b>vứt đi</b>, xem chỉ số kế tiếp.`, `No longer ${numE(l.x)}: <b>throw it away</b> and look at the next.`] : l.hit ? ["Ô ở đỉnh <b>vẫn chứa số này</b>.", "The top slot <b>still holds it</b>."] : ["Heap trống hoặc chưa từng có.", "Its heap is empty or never existed."], { ...l, lines: l.op === "change" ? [1] : l.skip ? [2, 3] : [2, 4] }));
    end(["Mọi lệnh đã có câu trả lời.", "Every call is answered."], ["Mỗi chỉ số vào và ra heap một lần: <b>O(log n)</b> mỗi lệnh.", "Each index enters and leaves once: <b>O(log n)</b> per call."], ["Khó xoá ngay? <b>Để đó</b>, kiểm tra khi cần dùng.", "Hard to delete now? <b>Leave it</b> and check when it is needed."], sn({ q: 99 }));
    return { answer, steps, ops, args, LV: ops.map((o, i) => (!i ? null : o === "change" ? [`ô ${num(args[i][0])} = ${num(args[i][1])}`, `slot ${numE(args[i][0])} = ${numE(args[i][1])}`] : [`${num(args[i][0])}? `, `${numE(args[i][0])}? `])), RV: answer.map((v) => (v == null ? null : [v < 0 ? "−1" : num(v), v < 0 ? "−1" : numE(v)])) };
  },

  draw(st, g, { ops, LV, RV }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const E = [["trống", "empty"]]; note("in", ["ô: số đang chứa", "slot: number stored now"], { size: 13 }); chips("i", st.S.length ? st.S.map((s) => [`ô ${s[2]}: ${s[4]}`, `slot ${s[3]}: ${s[5]}`]) : E, (_, i) => (!st.S.length ? "-" : st.i === st.S[i][0] ? (st.skip ? "red!" : "g2!") : "g2"), { size: 13.5, h: 27 });
    if (!st.H.length) note("h0", ["heap: trống", "heaps: empty"], { size: 13 }); st.H.forEach(([v, a, b, h], z) => { const on = st.x === v; note("hn" + z, [`các ô từng chứa ${a}, đỉnh bên trái`, `slots that held ${b}, top on the left`], { size: 13, c: on ? "g1" : "soft", bold: on }); chips("h" + z, h.length ? h.map((c) => [c[1], c[2]]) : E, (_, i) => (!h.length ? "-" : h[i][3] ? "g0" + (on && !st.skip && h[i][0] === st.i ? "!" : "") : "red~" + (st.skip && on && !i ? "!" : "")), { size: 13.5, h: 26, min: 30 }); }); if (st.H.length) note("hx", ["nét đứt đỏ: ô đã đổi sang số khác", "dashed red: the slot has changed"], { size: 12.5, c: "red" });
    note("cn", ["các lệnh", "the calls"], { size: 13 }); chips("c", LV.slice(1, 13).map((p, i) => { const dn = st.q > i + 1 || (st.q === i + 1 && !st.skip), R = RV[i + 1]; return R && dn ? [p[0] + R[0], p[1] + R[1]] : [p[0].trim(), p[1].trim()]; }), (_, i) => (i + 1 === st.q ? "g3!" : st.q > i + 1 ? "g3" : "-"), { size: 13, h: 25 });
    g.text("floor", 0, y, "");
  },
};
