const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3456, Find Special Substring of Length K. A block that cannot be extended on either side is a maximal run of equal letters. Split the string into runs and look for one whose length is exactly k. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 5 to 10 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aabbbbcdd", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaabaaa", 3] },
    ex1: { name: ["Cả chuỗi là một dãy", "The whole string is one run"], input: ["aaaa", 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(5, 10); let s = ""; while (s.length < n) s += "abc"[r(0, 2)].repeat(r(1, 4)); return [s.slice(0, n), r(1, 4)];
  },
  code: [
    "i = 0",
    "while i < len(s):",
    "    j = i",
    "    while j < len(s) and s[j] == s[i]:",
    "        j += 1",
    "    if j - i == k:",
    "        return True",
    "    i = j",
    "return False",
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, runs = []; for (let i = 0; i < n;) { let j = i; while (j < n && s[j] === s[i]) j++; runs.push([i, j - 1, j - i]); i = j; } const at = runs.findIndex((q) => q[2] === k), answer = at >= 0;
    let plain = false, fake = -1; for (let i = 0; i + k <= n; i++) if ([...s.slice(i, i + k)].every((c) => c === s[i])) { if (fake < 0) fake = i; if ((!i || s[i - 1] !== s[i]) && (i + k === n || s[i + k] !== s[i])) plain = true; } if (plain !== answer) throw new Error("recorded run differs from trying every start");
    const z = { seen: -1 }, fin = { seen: answer ? at : runs.length - 1, hit: at }, L = (q) => s[q[0]], fr = runs.findIndex((q) => fake >= q[0] && fake <= q[1]);
    push(0, [`Có khối đúng ${num(k)} chữ giống nhau không?`, `Is there a block of exactly ${numE(k)} equal letter${es(k)}?`], ["Chữ ngay <b>trước</b> và ngay <b>sau</b> khối, nếu có, phải <b>khác</b> chữ trong khối.", "The letter just <b>before</b> and the one just <b>after</b> the block, if any, must be <b>different</b>."], z);
    push(0, answer ? ["Có: true", "Yes: true"] : ["Không có: false", "No: false"], answer ? [`Khối “${L(runs[at]).repeat(k)}” bắt đầu ở ô ${runs[at][0]}.`, `The block “${L(runs[at]).repeat(k)}” starts at cell ${runs[at][0]}.`] : [`Không dãy nào dài đúng ${num(k)}.`, `No run has length exactly ${numE(k)}.`], answer ? fin : { ...fin, len: 1 });
    if (fake >= 0 && !answer) push(1, [`Thấy ${num(k)} chữ giống nhau là đủ?`, `Are ${numE(k)} equal letters enough?`], [`“${s.slice(fake, fake + k)}” ở ô ${fake} trông có vẻ được, nhưng ngay cạnh vẫn là chữ <b>${s[fake]}</b>. Khối này không hợp lệ.`, `“${s.slice(fake, fake + k)}” at cell ${fake} looks fine, but the letter next to it is <b>${s[fake]}</b> again. The block does not count.`], { ...z, win: [fake, fake + k - 1], nb: [fake - 1, fake + k].filter((i) => i >= 0 && i < n && s[i] === s[fake]) });
    else push(1, ["Thử mọi chỗ bắt đầu?", "Try every starting place?"], [`Mỗi chỗ phải xem ${num(k)} chữ rồi xem thêm hai bên: O(n·k). Các lần thử cạnh nhau đọc lại <b>gần như cùng những chữ</b>.`, `Each start reads ${numE(k)} letter${es(k)} and then both sides: O(n·k). Neighbouring tries read <b>nearly the same letters</b> again.`], { ...z, win: [0, Math.min(k, n) - 1], nb: [] });
    push(1, ["Khối không kéo dài thêm được nữa", "A block that cannot grow"], ["Hai bên đều khác chữ nghĩa là khối chính là <b>trọn một dãy</b> chữ giống nhau. Vậy chỉ cần đo độ dài từng dãy.", "Different letters on both sides mean the block is <b>a whole run</b> of equal letters. So just measure each run."], z);
    push(2, ["Bắt đầu từ ô 0", "Start at cell 0"], [`Tìm dãy dài <b>đúng ${num(k)}</b>.`, `Look for a run of length <b>exactly ${numE(k)}</b>.`], { ...z, lines: [0] });
    for (let q = 0; q < runs.length; q++) { const u = runs[q], ok = u[2] === k; push(2, [u[2] === 1 ? `Dãy “${L(u)}”: chỉ có ô ${u[0]}` : `Dãy “${L(u)}”: từ ô ${u[0]} đến ô ${u[1]}`, u[2] === 1 ? `Run of “${L(u)}”: just cell ${u[0]}` : `Run of “${L(u)}”: cell ${u[0]} to cell ${u[1]}`], [u[1] === n - 1 ? "Tới hết chuỗi." : `Ô ${u[1] + 1} là chữ ${s[u[1] + 1]}, khác, nên dãy dừng.`, u[1] === n - 1 ? "It reaches the end of the string." : `Cell ${u[1] + 1} holds ${s[u[1] + 1]}, a different letter, so the run stops.`], { seen: q, now: q, lines: [2, 3, 4] }); push(2, ok ? [`Dài ${u[2]}, đúng bằng ${k}: tìm thấy`, `Length ${u[2]} is exactly ${k}: found`] : [`Dài ${u[2]}, khác ${k}: sang dãy sau`, `Length ${u[2]} is not ${k}: next run`], ok ? ["Dừng ngay, trả về true.", "Stop at once and return true."] : u[2] > k ? ["Dài hơn cũng <b>không được</b>: cắt ra một phần thì chữ bên cạnh vẫn giống.", "Longer is <b>no good either</b>: any part of it has an equal letter beside it."] : ["Quá ngắn.", "Too short."], { seen: q, now: q, cmp: 1, hit: ok ? q : -1, lines: ok ? [5, 6] : [5, 7] }); if (ok) break; }
    if (!answer) push(2, ["Hết chuỗi mà không thấy", "The string ends without a match"], ["Trả về false.", "Return false."], { ...fin, lines: [8] });
    end(answer ? ["<b>true</b>: có một dãy dài đúng yêu cầu.", "<b>true</b>: one run has exactly the right length."] : ["<b>false</b>: không dãy nào dài đúng yêu cầu.", "<b>false</b>: no run has exactly the right length."], ["Mỗi chữ được đọc một lần: <b>O(n)</b>, bộ nhớ O(1).", "Each letter is read once: <b>O(n)</b>, with O(1) memory."], ["Điều kiện “hai bên phải khác”? Hãy chia chuỗi thành <b>các dãy giống nhau dài nhất có thể</b>. Bài 830 cũng vậy.", "“Different on both sides”? Split the string into <b>runs that are as long as possible</b>. Problem 830 works the same way."], fin);
    return { answer, steps, s, k, n, runs };
  },

  draw(st, g, { s, k, n, runs, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const of = (i) => runs.findIndex((q) => i >= q[0] && i <= q[1]), R = cells("a", [...s], (c, i) => { const q = of(i); if (st.win) return i >= st.win[0] && i <= st.win[1] ? "g1#" : st.nb.includes(i) ? "red!" : "g0"; if (q === st.hit) return "g2#"; if (q === st.now) return st.cmp ? "red" : "g1#"; return q <= st.seen ? "soft" : "g0"; }, { max: 48 });
    y += 4; if (st.win) { const a = R.X(st.win[0]), b = R.X(st.win[1]); g.line("wl", a - R.c / 2 + 4, y, b + R.c / 2 - 4, y, { c: "g1", w: 3 }); y += 14; if (st.nb.length) note("nb", ["ô viền đỏ: vẫn cùng một chữ", "red outline: still the same letter"], { c: "red" }); }
    runs.forEach((q, i) => { if (i > st.seen) return; const a = R.X(q[0]) - R.c / 2 + 4, b = R.X(q[1]) + R.c / 2 - 4, c = i === st.hit ? "g2" : i === st.now ? (st.cmp ? "red" : "g1") : "soft"; g.line("r" + i, a, y, b, y, { c, w: 3 }); g.text("l" + i, (a + b) / 2, y + 14, q[2], { size: 16, bold: true, c }); });
    if (!st.win) { y += 30; note("k", [`cần dãy dài đúng ${k}`, `need a run of exactly ${k}`], { size: 14.5, bold: true, c: "g3" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
