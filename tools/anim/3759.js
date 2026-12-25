const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3759, Count Elements With at Least K Greater Values. Sort, and the k-th largest value becomes the border: anything below it has all k largest above it, anything from it up has fewer than k. Count what is strictly below. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 2, 7, 9, 4, 5], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 2], 1] },
    ex1: { name: ["Toàn giá trị bằng nhau", "All values equal"], input: [[5, 5, 5], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(1, 9), () => r(1, 9)); return [A, r(0, A.length)];
  },
  code: [
    ["nếu k = 0:   return n", "if k = 0:   return n"],
    ["sắp nums tăng dần", "sort nums in increasing order"],
    ["mốc = nums[n − k]   (giá trị lớn thứ k)", "pivot = nums[n − k]   (the k-th largest value)"],
    ["return số phần tử nhỏ hơn hẳn mốc", "return how many are strictly smaller than pivot"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = [...A].sort((a, b) => a - b), pv = k ? B[n - k] : null, answer = k ? B.filter((v) => v < pv).length : n, up = (v) => A.filter((x) => x > v).length, ex = A[0], e2 = k ? B.slice(n - k).filter((v) => v === pv).length : 0;
    push(0, ["Có đủ k số lớn hơn mình không?", "Are at least k values larger?"], [`Ví dụ ${num(ex)}: có ${up(ex)} số lớn hơn hẳn, ${up(ex) >= k ? "<b>đủ</b>" : "<b>chưa đủ</b>"} ${k}.`, `Take ${numE(ex)}: ${up(ex)} value${es(up(ex))} ${up(ex) === 1 ? "is" : "are"} strictly larger, ${up(ex) >= k ? "<b>enough</b>" : "<b>not enough</b>"} for ${k}.`], { at: 0 });
    push(0, [`Có ${answer} phần tử đạt`, `${answer} element${es(answer)} qualify`.replace("1 element qualify", "1 element qualifies")], ["Phần tử nào có ít nhất k số lớn hơn thì được đếm.", "Count the elements with at least k larger ones."], { ok: true });
    push(1, ["Đếm riêng cho từng số?", "Count separately for each one?"], ["Mỗi số lại quét cả mảng: 100.000 số là <b>10 tỉ</b> bước.", "Each one scans the array: 100,000 numbers take <b>10 billion</b> steps."], { at: 0 });
    push(1, ["Sắp xong, lấy n − k số đầu?", "Sort, then take the first n − k?"], ["Sai khi có <b>số bằng nhau</b>: bằng thì không tính là lớn hơn.", "Wrong with <b>equal values</b>: equal is not larger."], {});
    if (!k) push(2, ["k = 0: ai cũng đạt", "k = 0: everyone qualifies"], [`Có ít nhất 0 số lớn hơn là điều luôn đúng. Trả về <b>${n}</b>.`, `Having at least 0 larger values is always true. Return <b>${n}</b>.`], { ok: true, lines: [0] });
    else { push(2, ["Sắp tăng dần", "Sort in increasing order"], ["Các số lớn hơn giờ nằm <b>bên phải</b>.", "Larger values now stand <b>to the right</b>."], { so: true, lines: [1] });
    push(2, [`${k} số lớn nhất`, `The ${k} largest`], [`Là ${k} vị trí cuối: <b>${B.slice(n - k).slice(-9).join(", ")}</b>.`, `They fill the last ${k} place${es(k)}: <b>${B.slice(n - k).slice(-9).join(", ")}</b>.`], { so: true, top: true, lines: [2] });
    push(2, [`Mốc = số lớn thứ ${k} = ${num(pv)}`, `Pivot = ${k === 1 ? "the largest" : `largest number ${k}`} = ${numE(pv)}`], ["Đây là <b>ranh giới</b> giữa đạt và không đạt.", "It is <b>the border</b> between passing and failing."], { so: true, top: true, pv: true, lines: [2] });
    push(2, [`Nhỏ hơn ${num(pv)} thì đạt`, `Below ${numE(pv)}: passes`], [`Vì cả <b>${k} số lớn nhất</b> đều lớn hơn nó.`, `Because all <b>${k} largest</b> value${es(k)} ${k === 1 ? "is" : "are"} above it.`.replace("all <b>1 largest</b> value is", "<b>the largest</b> value is")], { so: true, pv: true, lo: true, lines: [3] });
    push(2, [`Từ ${num(pv)} trở lên thì không đạt`, `From ${numE(pv)} up: fails`], [`Số lớn hơn ${num(pv)} chỉ có <b>${up(pv)}</b>, chưa tới ${k}.`, `Only <b>${up(pv)}</b> value${es(up(pv))} exceed${up(pv) === 1 ? "s" : ""} ${numE(pv)}, fewer than ${k}.`], { so: true, pv: true, lo: true, hi: true, lines: [3] }); }
    end([`Đếm được <b>${answer}</b>.`, `The count is <b>${answer}</b>.`], ["Sắp xếp: <b>O(n log n)</b>. Dùng quickselect tìm mốc thì trung bình tuyến tính.", "Sorting: <b>O(n log n)</b>. Quickselect finds the pivot in linear time on average."], ["Điều kiện theo số phần tử lớn hơn? Tìm <b>giá trị ranh giới</b> rồi so sánh.", "A condition on how many are larger? Find <b>the border value</b> and compare."], { so: !!k, pv: !!k, lo: true, hi: true, ok: !k, lines: [k ? 3 : 0] });
    return { answer, steps, A, B, k, pv, n };
  },

  draw(st, g, { A, B, k, pv, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("k", [`k = ${k}`], () => "g3", { size: 14 }); const L = st.so ? B : A, v0 = st.at != null ? A[st.at] : null, cnt = (v) => A.filter((x) => x > v).length;
    const o = bars("b", L, 110, (v, i) => { if (v0 !== null) return i === st.at ? "g0!" : v > v0 ? "g1" : "-"; if (st.ok) return cnt(v) >= k ? "g2" : "-"; if (!st.so) return ""; const pass = v < pv; if (st.lo && pass) return "g2"; if (st.hi && !pass) return "red" + (st.pv && i === n - k ? "!" : ""); if (st.pv && i === n - k) return "g3!"; if (st.top && i >= n - k) return "g1"; return st.lo ? "-" : ""; }, { idx: true, max: 44 });
    if (st.pv && k) { const mx = Math.max(...B), yy = o.base - 110 * pv / mx; const xs = [o.X(0) - o.c / 2, o.X(n - 1) + o.c / 2]; g.line("pl", xs[0], yy, xs[1], yy, { c: "g3", w: 2, dash: true, layer: 2 }); }
    note("n", v0 !== null ? ["xanh dương: đang xét; cam: lớn hơn nó", "blue: this one; orange: larger than it"] : st.pv ? [`nét đứt: mốc ${pv}`, `dashed: pivot ${pv}`] : st.so ? ["đã sắp tăng dần", "sorted"] : ["mảng nums", "nums"], { size: 13 }); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
