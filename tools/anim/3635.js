const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3635, Earliest Finish Time for Land and Water Rides II. Fix which kind of ride goes first. Whatever comes second, an earlier finish of the first never hurts, so the first ride is simply the one that ends soonest, and one scan picks the second. Viewers play, pause, step or scrub, switch language, change speed and try random rides.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 6, 1], [4, 1, 9], [3, 8, 1], [5, 2, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 8], [4, 1], [6], [3]] },
    ex1: { name: ["Nước trước tốt hơn", "Water first is better"], input: [[5], [3], [1], [10]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 4), m = r(1, 4); return [arr(n, () => r(1, 9)), arr(n, () => r(1, 8)), arr(m, () => r(1, 9)), arr(m, () => r(1, 8))];
  },
  code: [
    ["tốt nhất(loại đi trước,  loại đi sau):", "best(first kind,  second kind):"],
    ["    xong = min(mở + dài) của loại đi trước", "    done = min(open + length) over the first kind"],
    ["    return min(max(xong, mở) + dài) của loại đi sau", "    return min(max(done, open) + length) over the second kind"],
    ["return min(tốt nhất(cạn, nước),   tốt nhất(nước, cạn))", "return min(best(land, water),   best(water, land))"],
  ],

  record([LS, LD, WS, WD]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const R = [LS.map((s, i) => [s, LD[i]]), WS.map((s, i) => [s, WD[i]])], O = [0, 1].map((f) => { const e = R[f].map(([s, d]) => s + d), dn = Math.min(...e), a = e.indexOf(dn), z = R[1 - f].map(([s, d]) => Math.max(dn, s) + d), t = Math.min(...z); return { f, dn, a, z, t, b: z.indexOf(t) }; }), answer = Math.min(O[0].t, O[1].t), w = O[0].t <= O[1].t ? 0 : 1, big = LS.length + WS.length > 12, nv = ["cạn", "nước"], ne = ["land", "water"], fin = { o: O[w].f, dn: O[w].dn, a: O[w].a, b: O[w].b, up: 99 };
    push(0, ["Chơi một trò cạn và một trò nước", "One land ride and one water ride"], ["Thứ tự tùy ý. Mỗi trò chỉ bắt đầu khi <b>đã mở cửa</b> và trò trước <b>đã xong</b>.", "In either order. A ride starts once it <b>has opened</b> and the previous one <b>is over</b>."], {});
    push(0, [`Xong sớm nhất lúc ${num(answer)}`, `The earliest finish is ${numE(answer)}`], [`Ở đây chơi <b>${nv[w]}</b> trước.`, `Here <b>${ne[w]}</b> goes first.`], fin);
    push(1, ["Thử mọi cặp?", "Try every pair?"], ["50.000 × 50.000 là <b>2,5 tỉ</b> cặp, lại còn hai thứ tự.", "50,000 × 50,000 is <b>2.5 billion</b> pairs, in two orders."], {});
    push(1, ["Chọn trò ngắn nhất?", "Pick the shortest ride?"], ["Trò ngắn có thể <b>mở cửa rất muộn</b>. Cái cần nhìn là lúc nó kết thúc.", "A short ride may <b>open very late</b>. What matters is when it ends."], {});
    push(2, ["Cố định loại đi trước", "Fix which kind goes first"], ["Dù trò sau là gì, trò trước xong <b>càng sớm càng tốt</b>. Vậy chọn trò có lúc kết thúc nhỏ nhất.", "Whatever comes second, finishing the first <b>sooner never hurts</b>. So take the one that ends soonest."], { lines: [0] });
    O.forEach((o) => { push(2, [`${o.f ? "Nước" : "Cạn"} trước: xong lúc ${num(o.dn)}`, `${o.f ? "Water" : "Land"} first: done at ${numE(o.dn)}`], [`Trong các trò ${nv[o.f]}, sớm nhất là <b>${num(o.dn)}</b>.`, `Among the ${ne[o.f]} rides the earliest end is <b>${numE(o.dn)}</b>.`], { o: o.f, dn: o.dn, a: o.a, up: 0, lines: [0, 1] }); if (!big) o.z.forEach((z, j) => { const s = R[1 - o.f][j][0], mn = Math.min(...o.z.slice(0, j + 1)); push(2, [`Trò ${nv[1 - o.f]} thứ ${j + 1}: xong lúc ${num(z)}`, `${o.f ? "Land" : "Water"} ride ${j + 1}: done at ${numE(z)}`], s > o.dn ? [`Phải chờ mở cửa lúc ${num(s)}. Tốt nhất: <b>${num(mn)}</b>.`, `It opens only at ${numE(s)}, so wait. Best: <b>${numE(mn)}</b>.`] : [`Bắt đầu ngay lúc ${num(o.dn)}. Tốt nhất: <b>${num(mn)}</b>.`, `It starts right at ${numE(o.dn)}. Best: <b>${numE(mn)}</b>.`], { o: o.f, dn: o.dn, a: o.a, up: j + 1, cur: j, b: o.z.indexOf(mn), lines: [2] }); }); });
    end([`min(${num(O[0].t)}, ${num(O[1].t)}) = <b>${num(answer)}</b>.`, `min(${numE(O[0].t)}, ${numE(O[1].t)}) = <b>${numE(answer)}</b>.`], ["Vài lượt quét: <b>O(n + m)</b>.", "A few scans: <b>O(n + m)</b>."], ["Hai lựa chọn dính nhau? Xem lựa chọn đầu có <b>luôn tốt nhất theo một tiêu chí</b> không.", "Two linked choices? Check whether the first has <b>one criterion that always wins</b>."], { ...fin, lines: [3] });
    return { answer, steps, R, big };
  },

  draw(st, g, { R, big, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (big) { note("b", ["(quá nhiều trò để vẽ)", "(too many rides to draw)"]); }
    else { const on = st.o != null, all = [], sw = 58; [0, 1].forEach((q) => { const k = on ? (q ? 1 - st.o : st.o) : q; R[k].forEach(([s, d], i) => { const sec = on && k !== st.o, a = sec ? Math.max(st.dn, s) : s, sh = !sec || i < st.up; all.push({ k, i, s, d, a, sec, sh, first: i === 0 }); }); });
    const mx = Math.max(...all.map((q) => q.a + q.d)), x0 = sw, w = W - sw - 24, X = (t) => x0 + (t / mx) * w, h = 22, y0 = y + 6; let yy = y0; all.forEach((q) => { if (q.first && q.k !== all[0].k) yy += 12; const c = yy + h / 2, sel = on && (q.sec ? st.b === q.i && (st.up >= 1) : st.a === q.i), key = `r${q.k}_${q.i}`; g.text(key + "t", x0 / 2 - 2, c, [`${q.k ? "nước" : "cạn"} ${q.i + 1}`, `${q.k ? "water" : "land"} ${q.i + 1}`], { size: 13, c: "ink" }); g.line(key + "l", X(0), c, X(mx), c, { c: "line", w: 1 }); const A = q.sh ? q.a : q.s; if (A > q.s) g.line(key + "w", X(q.s), c, X(A), c, { c: q.k ? "g0" : "g1", w: 2, dash: true }); const ln = X(A + q.d) - X(A); g.box(key, X(A) + ln / 2, c, ln, h - 4, { r: 5, ...look((q.k ? "g0" : "g1") + (sel || (q.sec && st.cur === q.i) ? "!" : on ? "-" : "")) }); g.text(key + "e", X(A + q.d) + 12, c, A + q.d, { size: 13, bold: sel, c: sel ? "ink" : undefined }); yy += h + 4; });
    if (on) g.line("dn", X(st.dn), y0 - 6, X(st.dn), yy + 2, { c: "red", w: 2.5, dash: true, layer: 2 }); y = yy + 6; note("n", on ? [`vạch đỏ: trò đầu xong lúc ${st.dn}`, `red line: the first ride ends at ${st.dn}`] : ["số bên phải: lúc kết thúc nếu vào ngay", "right: the end if you enter at opening"], { size: 13 }); }
    if (st.done) ans([`xong lúc ${answer}`, `done at ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
