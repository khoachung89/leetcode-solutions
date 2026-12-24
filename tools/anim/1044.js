const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1044, Longest Duplicate Substring. A binary search picks a length and a rolling hash slides a window to see whether any piece of that length repeats. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a binary search and Rabin-Karp visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abracadabra"] },
    overlap: { name: ["Hai đoạn chồng nhau", "Overlapping copies"], input: ["cocococa"] },
    none: { name: ["Không lặp", "No repeat"], input: ["planet"] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), k = 2 + R(3); return [Array.from({ length: 7 + R(5) }, () => "abcd"[R(k)]).join("")]; },
  code: [
    "lo, hi = 1, n - 1",
    "while lo <= hi:",
    "    mid = (lo + hi) // 2",
    "    start = find(mid)",
    "    if start >= 0: best = (start, mid); lo = mid + 1",
    "    else: hi = mid - 1",
    "def find(length):",
    ["    h = hash_of(s[:length]); seen = {h: [0]}", "    h = hash_of(s[:length]); seen = {h: [0]}"],
    "    for start in range(1, n - length + 1):",
    ["        h = h * 26 + new - old * 26 ** length   # % MOD", "        h = h * 26 + new - old * 26 ** length   # % MOD"],
    ["        if h in seen and same_text: return start", "        if h in seen and same_text: return start"],
    "        seen.setdefault(h, []).append(start)",
    "    return -1",
  ],

  record([str]) {
    const n = str.length, MOD = 1000000007, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, code = [...str].map((c) => c.charCodeAt(0) - 97);
    const find = (L) => { let h = 0, high = 1; for (let i = 0; i < L; i++) { h = (h * 26 + code[i]) % MOD; high = high * 26 % MOD; } const list = [h], seen = new Map([[h, [0]]]); for (let i = 1; i + L <= n; i++) { h = (((h * 26 + code[i + L - 1] - code[i - 1] * high) % MOD) + MOD) % MOD; list.push(h); const w = str.slice(i, i + L), old = (seen.get(h) || []).find((p) => str.startsWith(w, p)); if (old !== undefined) return { a: old, b: i, list }; if (!seen.has(h)) seen.set(h, []); seen.get(h).push(i); } return { b: -1, list }; };
    let lo = 1, hi = n - 1, best = { a: 0, b: 0, L: 0 }; const tries = [];
    while (lo <= hi) { const L = (lo + hi) >> 1, f = find(L); tries.push({ L, lo, hi, ...f }); if (f.b >= 0) { best = { a: f.a, b: f.b, L }; lo = L + 1; } else hi = L - 1; }
    const answer = str.slice(best.b, best.b + best.L);
    if (n <= 60) { let top = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { let k = 0; while (j + k < n && str[i + k] === str[j + k]) k++; top = Math.max(top, k); } if (top !== answer.length) throw new Error("comparing all pairs gives length " + top); }
    const state = {}, mark = () => ({ ...state }), pair = best.L ? { pair: [best.a, best.b, best.L] } : {}, f0 = tries[0];

    push(0, ["Một chuỗi chữ cái", "A string of letters"], [`Chuỗi có <b>${n} chữ</b>.`, `The string has <b>${n} letters</b>.`], {});
    push(0, ["Đoạn dài nhất xuất hiện hai lần", "The longest piece seen twice"], best.L ? [`Tìm đoạn <b>dài nhất</b> có mặt ít nhất hai chỗ. Ở đây là <b>${answer}</b>. Hai chỗ được phép chồng lên nhau.`, `Find the <b>longest</b> piece present in at least two places. Here it is <b>${answer}</b>. The two may overlap.`] : ["Tìm đoạn <b>dài nhất</b> có mặt ít nhất hai chỗ. Không có thì trả về chuỗi rỗng.", "Find the <b>longest</b> piece present in at least two places, or return an empty string."], pair);
    push(1, ["So mọi cặp vị trí?", "Compare every pair of places?"], [`Với ${n} chữ đã có ${n * (n - 1) / 2} cặp điểm đầu, mỗi cặp lại so từng chữ. Chuỗi 30 000 chữ sẽ có <b>450 triệu cặp</b>.`, `${n} letters already give ${s(n * (n - 1) / 2, "pair", "pairs")} of starts, each compared letter by letter. 30,000 letters give <b>450 million pairs</b>.`], pair);
    push(2, ["Dài lặp được thì ngắn cũng lặp được", "If long repeats, short repeats"], best.L > 1 ? [`<b>${answer}</b> lặp thì bỏ chữ cuối còn <b>${answer.slice(0, -1)}</b> cũng lặp. Vậy có thể <b>tìm nhị phân theo độ dài</b>, từ 1 tới ${n - 1}.`, `<b>${answer}</b> repeats, so without its last letter <b>${answer.slice(0, -1)}</b> repeats too. We can <b>binary search the length</b> from 1 to ${n - 1}.`] : [`Đoạn dài lặp thì bỏ chữ cuối nó vẫn lặp. Vậy có thể <b>tìm nhị phân theo độ dài</b>, từ 1 tới ${n - 1}.`, `If a piece repeats, so does it without its last letter. We can <b>binary search the length</b> from 1 to ${n - 1}.`], { lens: mark(), range: [1, n - 1], lines: [0, 1] });
    push(2, [`Kiểm tra một độ dài: ${f0.L}`, `Check one length: ${f0.L}`], [`Trượt khung ${f0.L} chữ và đổi mỗi khung thành <b>một con số</b> (mã băm). Khung đầu ${str.slice(0, f0.L)} có mã ${f0.list[0]}.`, `Slide a window of ${s(f0.L, "letter", "letters")} and turn each into <b>one number</b>, its hash. The first, ${str.slice(0, f0.L)}, hashes to ${f0.list[0]}.`], { lens: mark(), range: [1, n - 1], mid: f0.L, win: 0, lines: [2, 3, 6, 7] });
    if (f0.list.length > 1) push(2, ["Trượt sang một chữ", "Slide by one letter"], [`Bỏ <b>${str[0]}</b>, thêm <b>${str[f0.L]}</b>: tính mã mới từ mã cũ chỉ bằng <b>vài phép tính</b>, không đọc lại cả khung.`, `Drop <b>${str[0]}</b>, add <b>${str[f0.L]}</b>: the new hash comes from the old one in <b>a few operations</b>, without rereading the window.`], { lens: mark(), range: [1, n - 1], mid: f0.L, win: 1, slide: true, calc: [{ t: `${f0.list[0]}`, c: "soft" }, { t: `→ ${f0.list[1]}`, c: "g1" }], lines: [8, 9] });
    tries.forEach((t) => {
      const { L } = t, hit = t.b >= 0, from = mark(); for (let v = t.lo; v <= t.hi; v++) if (hit ? v <= L : v >= L) state[v] = hit ? 1 : -1;
      const w = str.slice(t.b, t.b + L), left = hit ? [L + 1, t.hi] : [t.lo, L - 1], more = left[0] <= left[1];
      push(2, hit ? [`Độ dài ${L}: có lặp`, `Length ${L}: repeats`] : [`Độ dài ${L}: không lặp`, `Length ${L}: no repeat`], hit ? [`Hai khung trùng mã, so lại chữ đúng là <b>${w}</b>. ${more ? "Thử <b>dài hơn</b>." : "Không còn độ dài nào để thử."}`, `Two windows share a hash, and the letters agree: <b>${w}</b>. ${more ? "Try <b>longer</b>." : "No length is left to try."}`] : [`${t.list.length} khung có <b>${t.list.length} đoạn khác nhau</b>. Dài hơn càng không thể${more ? ", thử <b>ngắn hơn</b>" : ""}.`, `The ${s(t.list.length, "window holds", "windows hold")} <b>${s(t.list.length, "different piece", "different pieces")}</b>. Longer is hopeless${more ? ", so try <b>shorter</b>" : ""}.`], { lens: mark(), range: left, mid: L, was: from, ...(hit ? { pair: [t.a, t.b, L] } : { none: true }), lines: hit ? [10, 4] : [12, 5] });
    });
    push(3, best.L ? [`Kết quả: ${answer}`, `Result: ${answer}`] : ["Kết quả: chuỗi rỗng", "Result: empty string"], best.L ? [`Độ dài lớn nhất còn lặp là <b>${best.L}</b>, với đoạn <b>${answer}</b>.`, `The greatest length that still repeats is <b>${best.L}</b>, with <b>${answer}</b>.`] : ["Ngay cả <b>một chữ</b> cũng không lặp lại.", "Not even <b>a single letter</b> repeats."], { ...pair, lens: mark(), done: best.L, lines: [1, 4] });
    push(3, ["Chi phí", "Cost"], ["Mỗi độ dài quét chuỗi một lần, và chỉ thử log n độ dài: thời gian trung bình <b>O(n log n)</b>, bộ nhớ <b>O(n)</b>.", "Each length scans the string once and only log n lengths are tried: <b>O(n log n)</b> expected time and <b>O(n)</b> memory."], { ...pair, lens: mark(), done: best.L });
    push(3, ["Điều nên nhớ", "What to remember"], ["Thấy tính chất <b>“dài được thì ngắn cũng được”</b> thì tìm nhị phân theo độ dài. Mã băm chỉ để <b>lọc nhanh</b>, trùng mã vẫn phải so lại chữ.", "When <b>“long works, so short works”</b> holds, binary search the length. A hash only <b>filters quickly</b>: equal hashes still need a letter check."], { ...pair, lens: mark(), done: best.L });
    return { answer, steps, str, n };
  },

  draw(st, g, { str, n }) {
    const { W } = g, side = W > 640, cx = W / 2, w = Math.min(side ? 48 : 42, (W - 8) / n), X = (i) => cx + (i - (n - 1) / 2) * w, row = (key, y, from, len, c, extra = () => ({})) => { for (let i = 0; i < n; i++) { const on = i >= from && i < from + len; g.box(key + i, X(i), y, w - 5, 38, { t: str[i], size: 19, bold: on, c: on ? c : "ink", fill: on ? "tint" : "pane", ...extra(i) }); } };
    g.text("floor", 0, 262, "");
    if (st.pair) {
      const [a, b, L] = st.pair; row("a", 34, a, L, "g0"); row("b", 92, b, L, "g2");
      g.line("m1", X(a) - w / 2 + 3, 55, X(b) - w / 2 + 3, 71, { c: "g2", w: 2 }); g.line("m2", X(a + L - 1) + w / 2 - 3, 55, X(b + L - 1) + w / 2 - 3, 71, { c: "g2", w: 2 });
    } else if (st.win !== undefined) {
      const L = st.mid; row("a", 34, st.win, L, "g1", (i) => st.slide && i === 0 ? { c: "red", dash: true } : st.slide && i === L ? { on: true } : {});
      g.line("bar", X(st.win) - w / 2 + 4, 64, X(st.win + L - 1) + w / 2 - 4, 64, { c: "g1", w: 4 }); g.text("wn", (X(st.win) + X(st.win + L - 1)) / 2, 82, [`khung ${L} chữ`, `window of ${L}`], { size: 15, c: "g1", bold: true });
    } else row("a", 34, 0, 0, "ink");
    if (st.none) g.text("no", cx, 82, ["Mọi khung đều khác nhau", "All windows differ"], { size: 16, bold: true, c: "red" });
    if (st.lens) {
      const k = n - 1, u = Math.min(side ? 48 : 42, (W - 8) / k); g.text("ln", cx, 146, ["Độ dài đoạn", "Length of the piece"], { size: 15 });
      for (let v = 1; v <= k; v++) { const q = st.lens[v], mid = st.mid === v, inR = st.range && v >= st.range[0] && v <= st.range[1], best = st.done === v; g.box("L" + v, cx + (v - 1 - (k - 1) / 2) * u, 178, u - 5, 36, { t: v, size: 17, bold: mid || best, c: q > 0 ? "g2" : q < 0 ? "red" : mid ? "g1" : inR ? "ink" : "line", fill: q || mid ? "tint" : "pane", on: mid || best }); }
      g.text("lg", cx, 222, ["xanh: có lặp · đỏ: không lặp", "green: repeats · red: does not"], { size: 14 });
    }
  },
};
