const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2447, Number of Subarrays With GCD Equal to K. Each row fixes a start and stretches right, updating the greatest common divisor as it goes. It can only shrink to one of its own divisors, so once k no longer divides it, that row is finished. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 6, 9, 4, 3, 15], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[9, 3, 1, 2, 6, 3], 3] },
    ex1: { name: ["Không bao giờ xuống tới k", "Never down to k"], input: [[4, 8, 12], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 7), () => [2, 3, 4, 6, 8, 9, 12, 18, 3, 6][r(0, 9)]), [1, 2, 3, 6, 3, 2][r(0, 5)]];
  },
  code: [
    ["đếm = 0", "count = 0"],
    ["với mỗi đầu i:   g = 0", "for each start i:   g = 0"],
    ["    với j từ i tới cuối:   g = ước chung lớn nhất của g và A[j]", "    for j from i to the end:   g = gcd of g and A[j]"],
    ["        g không chia hết cho k:   dừng hàng này", "        g is not a multiple of k:   stop this row"],
    ["        g = k:   đếm += 1", "        g = k:   count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const gc = (a, b) => (b ? gc(b, a % b) : a), n = A.length, sm = n <= 9 && A.every((v) => v < 10000), T = []; let answer = 0; for (let i = 0; i < n; i++) { let m = 0; const q = []; let bad = false, c = 0; for (let j = i; j < n; j++) { m = gc(m, A[j]); q.push(m); if (m % k) { bad = true; break; } if (m === k) c++; } answer += c; if (sm) T.push({ i, q, bad, c, a: answer }); }
    const Z = T.map((t) => t.q), hit = T.find((t) => t.c);
    push(0, [`Đoạn có ước chung lớn nhất bằng ${num(k)}`, `Stretches whose greatest common divisor is ${numE(k)}`], ["Đếm các đoạn liền nhau như vậy.", "Count such contiguous stretches."], {});
    push(0, [`Có ${num(answer)} đoạn`, `${numE(answer)} stretch${answer === 1 ? "" : "es"}`], hit ? [`Ví dụ <b>${A.slice(hit.i, hit.i + hit.q.indexOf(k) + 1).join(", ")}</b>.`, `For example <b>${A.slice(hit.i, hit.i + hit.q.indexOf(k) + 1).join(", ")}</b>.`] : sm ? ["Không đoạn nào vừa đúng.", "No stretch fits."] : ["Ước chung lớn nhất chia hết mọi số trong đoạn.", "The greatest common divisor divides every number inside."], hit ? { w: [hit.i, hit.i + hit.q.indexOf(k)] } : {});
    push(1, ["Tính lại cho từng đoạn?", "Recompute for every stretch?"], ["Có O(n²) đoạn, mỗi đoạn lại đi hết các số: <b>O(n³)</b>.", "There are O(n²) stretches, each rescanned: <b>O(n³)</b>."], {});
    push(2, ["Kéo dài thì chỉ có thể nhỏ đi", "Stretching can only shrink it"], [`Giá trị mới luôn là ước của giá trị cũ. Nếu nó <b>không còn chia hết cho ${num(k)}</b> thì dừng ngay.`, `The new value always divides the old one. Once it is <b>no longer a multiple of ${numE(k)}</b>, stop.`], { u: -1, lines: [0] });
    T.forEach((t) => push(2, [`Từ vị trí ${t.i}: thêm ${t.c} đoạn`, `From position ${t.i}: ${t.c} more`], t.bad ? [`Tới ${num(t.q[t.q.length - 1])} thì không chia hết cho ${num(k)}: <b>dừng</b>. Đếm được ${t.a}.`, `At ${numE(t.q[t.q.length - 1])}, not a multiple of ${numE(k)}: <b>stop</b>. Count ${t.a}.`] : [`Đi được tới cuối. Đếm được <b>${t.a}</b>.`, `It reaches the end. Count <b>${t.a}</b>.`], { u: t.i, lines: t.bad ? [1, 2, 3, ...(t.c ? [4] : [])] : [1, 2, ...(t.c ? [4] : [])] })); if (!sm) push(2, ["Thử từng đầu trái", "Try every start"], ["Mỗi bước chỉ một phép tính ước chung.", "One gcd per step."], { lines: [1, 2, 3, 4] });
    end([`Số đoạn: <b>${num(answer)}</b>.`, `Stretches: <b>${numE(answer)}</b>.`], ["Mỗi đầu trái đi nhiều nhất n bước: <b>O(n² log M)</b>.", "Each start walks at most n steps: <b>O(n² log M)</b>."], ["Ước chung lớn nhất <b>chỉ giảm</b> khi đoạn dài ra, nên dừng sớm được.", "A gcd <b>only falls</b> as the stretch grows, so you can stop early."], { u: n - 1, lines: [5] });
    return { answer, steps, A, k0: k, n, sm, Z, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, k0, n, sm, Z, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng hay số quá lớn để vẽ)", "(array or numbers too large to draw)"]); else if (st.u == null) { const C = cells("a", A, (_, i) => (!st.w ? "g0" : i >= st.w[0] && i <= st.w[1] ? "g2!" : "-"), { max: 44 }); note("k", [`k = ${k0}`, `k = ${k0}`], { size: 13.5, bold: true }); } else { note("h", [`hàng: đầu i, cột: cuối j, k = ${k0}`, `rows: start i, columns: end j, k = ${k0}`], { size: 12.5 }); table("t", A.map((_, i) => A.map((_, j) => { if (j < i) return null; const v = Z[i][j - i]; return i > st.u || v == null ? "" : String(v); })), (v, i, j) => { if (i > st.u) return "~"; if (v === "") return "-"; const x = Z[i][j - i], on = i === st.u && !st.done ? "!" : ""; return x === k0 ? "g2" + on : x % k0 ? "red" + on : "g0" + on; }, { top: A.map(String), side: A.map((_, i) => String(i)), sw: 20, max: 42, h: 28, size: 14 }); }
    if (st.done) ans([`${out} đoạn`, `${outE} stretch${answer === 1 ? "" : "es"}`]);
    g.text("floor", 0, y, "");
  },
};
