const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3998, Transform Binary String Using Subsequence Sort. Sorting a subsequence only moves 1s to the right, so a pattern works when it can have as many 1s and never gets ahead of s in any prefix; the last question marks take the 1s. Viewers play, pause, step or scrub, switch language, change speed and try random bits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["10110", ["0?1?1", "11??0", "00?0?"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["101", ["1?1", "0?1", "0?0"]] },
    ex1: { name: ["Đẩy hết số 1 sang phải", "All 1s to the right"], input: ["111000", ["000111", "1?0?1?"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 7), one = () => "01"[r(0, 1)]; return [arr(n, one).join(""), arr(r(1, 4), () => arr(n, () => "01??"[r(0, 3)]).join(""))];
  },
  code: [
    ["tính số chữ số 1 trong mọi đoạn đầu của s", "count the 1s in every prefix of s"],
    ["với mỗi mẫu t:", "for each pattern t:"],
    ["    cần = (số 1 của s) − (số 1 của t)", "    need = (1s in s) − (1s in t)"],
    ["    nếu cần < 0 hoặc cần > số dấu ?:   sai", "    if need < 0 or need > number of ?:   false"],
    ["    điền 1 vào \"cần\" dấu ? cuối cùng, còn lại điền 0", "    put 1 in the last \"need\" question marks, 0 in the others"],
    ["    đúng nếu mọi đoạn đầu của t có không nhiều số 1 hơn của s", "    true if no prefix of t has more 1s than the same prefix of s"],
  ],

  record([S, Q]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, cnt = (x) => { let c = 0; return [...x].map((v) => (c += v === "1")); }, PS = cnt(S), all = PS[n - 1];
    const log = Q.map((t) => { const have = [...t].filter((c) => c === "1").length, free = [...t].filter((c) => c === "?").length, need = all - have; if (need < 0 || need > free) return { t, have, free, need, ok: false, u: null }; let skip = free - need; const u = [...t].map((c) => (c === "?" ? (skip-- > 0 ? "0" : "1") : c)).join(""), PT = cnt(u), bad = PT.findIndex((v, i) => v > PS[i]); return { t, have, free, need, u, PT, bad, ok: bad < 0 }; }), answer = log.map((l) => l.ok);
    const yes = answer.filter(Boolean).length, ex = [...S].findIndex((c, i) => c === "1" && S.indexOf("0", i) > 0), z = ex >= 0 ? S.indexOf("0", ex) : -1, moved = ex >= 0 ? [...S].map((c, i) => (i === ex ? "0" : i === z ? "1" : c)).join("") : S;
    push(0, ["Chọn vài chữ số rồi sắp tăng", "Pick some digits and sort them"], ex >= 0 ? [`Chẳng hạn chọn hai vị trí ${ex} và ${z} của ${S}: "10" thành "01", được <b>${moved}</b>.`, `For example take places ${ex} and ${z} of ${S}: "10" becomes "01", giving <b>${moved}</b>.`] : [`${S} đã tăng dần sẵn, nên sắp kiểu gì cũng <b>không đổi</b>.`, `${S} is already sorted, so nothing <b>ever changes</b>.`], { mv: ex >= 0 ? [ex, z] : undefined });
    push(0, ["Mẫu nào đạt tới được?", "Which patterns can be reached?"], [`Mỗi dấu ? là 0 hoặc 1 tùy ta. Có <b>${yes}</b> trong ${Q.length} mẫu đạt được.`, `Each ? may be 0 or 1 as we like. <b>${yes}</b> of ${Q.length} pattern${es(Q.length)} can be reached.`], { res: true });
    push(1, ["Thử mọi cách điền dấu ?", "Try every way to fill the ?"], ["2.000 dấu ? có <b>2²⁰⁰⁰</b> cách điền. Không thể thử hết.", "2,000 question marks have <b>2²⁰⁰⁰</b> fillings. Trying them all is out of the question."], {});
    push(1, ["Chỉ cần đủ số chữ số 1?", "Is having enough 1s sufficient?"], ["Chưa đủ. Số 1 chỉ <b>đi sang phải</b>, nên mẫu có số 1 nằm quá sớm bên trái vẫn không đạt được.", "Not yet. A 1 only <b>moves right</b>, so a pattern with a 1 too far left still cannot be reached."], {});
    push(2, ["Sắp xếp chỉ đẩy số 1 sang phải", "Sorting only pushes 1s right"], ["Số chữ số 1 không đổi, và ở <b>mọi đoạn đầu</b>, số chữ số 1 chỉ có thể giảm đi hoặc giữ nguyên.", "The number of 1s stays, and in <b>every prefix</b> the count of 1s can only drop or stay the same."], { ps: true, lines: [0] });
    push(2, ["Dấu ? nên điền thế nào?", "How should the ? be filled?"], [`Tổng phải là <b>${all}</b> số 1, nên biết trước cần thêm mấy số. Dồn chúng vào <b>các dấu ? cuối</b> là an toàn nhất.`, `The total must be <b>${all}</b>, so we know how many 1s to add. Putting them in <b>the last ?s</b> is the safest.`], { ps: true, lines: [2, 4] });
    log.slice(0, 6).forEach((l, q) => { if (!l.u) { push(2, [`Mẫu ${l.t}: không đủ điều kiện`, `Pattern ${l.t}: impossible count`], l.need < 0 ? [`Mẫu đã có ${l.have} số 1, nhiều hơn ${all} của s. <b>Sai</b>.`, `It already has ${l.have} ones, more than the ${all} in s. <b>False</b>.`] : [`Cần thêm ${l.need} số 1 mà chỉ có ${l.free} dấu ?. <b>Sai</b>.`, `It needs ${l.need} more ones but has only ${l.free} question mark${es(l.free)}. <b>False</b>.`], { ps: true, q, upto: q + 1, lines: [1, 2, 3] }); return; }
      push(2, [`Mẫu ${l.t}: điền thành ${l.u}`, `Pattern ${l.t}: fill to ${l.u}`], l.free ? [`Cần thêm ${l.need} số 1: đặt vào ${l.need} dấu ? cuối, còn lại là 0.`, `${l.need} more one${es(l.need)} needed: use the last ${l.need} question mark${es(l.need)}, the rest become 0.`] : ["Mẫu không có dấu ?, và <b>đủ số chữ số 1</b>.", "No question marks, and <b>the number of 1s fits</b>."], { ps: true, q, fill: true, upto: q, lines: [1, 2, 3, 4] });
      push(2, [`${l.u}: ${l.ok ? "đạt được" : "không đạt được"}`, `${l.u}: ${l.ok ? "reachable" : "not reachable"}`], l.ok ? ["So từng đoạn đầu: chưa bao giờ <b>nhiều số 1 hơn s</b>. Đúng.", "Prefix by prefix, it never has <b>more 1s than s</b>. True."] : [`Đoạn đầu dài ${l.bad + 1} có ${l.PT[l.bad]} số 1, s chỉ có ${PS[l.bad]}. <b>Sai</b>.`, `The prefix of length ${l.bad + 1} has ${l.PT[l.bad]} ones, s only ${PS[l.bad]}. <b>False</b>.`], { ps: true, q, fill: true, cmp: true, upto: q + 1, lines: [5] }); });
    end([`Đạt được ${yes} trong ${Q.length} mẫu.`, `${yes} of ${Q.length} pattern${es(Q.length)} can be reached.`], ["2.000 mẫu × 2.000 ký tự: <b>4 triệu</b> bước.", "2,000 patterns × 2,000 characters: <b>4 million</b> steps."], ["Tìm xem thao tác <b>giữ nguyên gì và chỉ đổi theo chiều nào</b>, rồi kiểm tra đúng điều đó.", "Find what an operation <b>preserves and which way it moves things</b>, then check exactly that."], { res: true, lines: [5] });
    return { answer, steps, S, Q, PS, log };
  },

  draw(st, g, { S, Q, PS, log }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const l = st.q !== undefined ? log[st.q] : null, rows = [[...S]], side = [["s", "s"]], kind = ["s"], add = (r, a, b, k) => { rows.push(r); side.push([a, b]); kind.push(k); };
    if (st.ps) add(PS, "số 1", "ones", "ps"); if (l) add([...l.t], "mẫu", "pattern", "t"); if (l && st.fill) add([...l.u], "điền", "filled", "u"); if (l && st.cmp) add(l.PT, "số 1", "ones", "pt");
    table("t", rows, (v, i, j) => { const k = kind[i]; if (k === "s") return st.mv && st.mv.includes(j) ? "g1!" : v === "1" ? "g0" : ""; if (k === "ps") return st.cmp && j === l.bad ? "g1!" : "g1"; if (k === "t") return v === "?" ? "g3~" : v === "1" ? "g0" : ""; if (k === "u") return l.t[j] === "?" ? "g3!" : v === "1" ? "g0" : ""; return l.bad >= 0 && j === l.bad ? "red!" : l.bad >= 0 && j > l.bad ? "-" : "g2"; }, { side, sw: 54, max: 48, h: 36 });
    if (st.ps) note("pn", ["số 1: đếm từ đầu tới ô đó", "ones: counted from the start to that cell"], { size: 13 });
    const up = st.res ? Q.length : st.upto || 0; chips("q", Q.map((t, i) => (i < up ? `${t} ${log[i].ok ? "✓" : "✗"}` : t)), (v, i) => (i < up ? (log[i].ok ? "g2" : "red") : "") + (i === st.q ? "!" : ""));
    if (st.done) ans([`${log.filter((x) => x.ok).length} mẫu đạt được`, `${log.filter((x) => x.ok).length} reachable`]);
    g.text("floor", 0, y, "");
  },
};
