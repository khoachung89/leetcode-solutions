const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3863, Minimum Operations to Sort a String. A sort always leaves the first or the last letter untouched, so only where the smallest and largest letters sit matters; the answer is 0, 1, 2, 3 or −1. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["zebra"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["card"] },
    ex1: { name: ["Một lần là đủ", "Once is enough"], input: ["dog"] },
    ex2: { name: ["Không thể", "Impossible"], input: ["gf"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => "abcdefgh"[r(0, 7)]).join("")];
  },
  code: [
    ["s đã được sắp:   return 0", "s already sorted:   return 0"],
    ["độ dài 2:   return −1", "length 2:   return −1"],
    ["chữ đầu là nhỏ nhất, hoặc chữ cuối là lớn nhất:   return 1", "first letter is the smallest, or last is the largest:   return 1"],
    ["chữ nhỏ nhất có mặt trước vị trí cuối,", "the smallest letter appears before the last place,"],
    ["      hoặc chữ lớn nhất có mặt sau vị trí đầu:   return 2", "      or the largest appears after the first place:   return 2"],
    ["return 3", "return 3"],
  ],

  record([S]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, so = [...S].sort(), F = so.join(""), lo = so[0], hi = so[n - 1], cut = (x, a, b) => x.slice(0, a) + [...x.slice(a, b)].sort().join("") + x.slice(b); let answer, pl;
    const Lm = "R", Rm = "L"; if (S === F) { answer = 0; pl = ""; } else if (n === 2) { answer = -1; pl = ""; } else if (S[0] === lo) { answer = 1; pl = "R"; } else if (S[n - 1] === hi) { answer = 1; pl = "L"; } else if (S.slice(0, -1).includes(lo)) { answer = 2; pl = "LR"; } else if (S.slice(1).includes(hi)) { answer = 2; pl = "RL"; } else { answer = 3; pl = "RLR"; }
    const rows = [{ x: S }]; for (const c of pl) { const a = c === "R" ? 1 : 0, b = c === "R" ? n : n - 1; rows.push({ x: cut(rows.at(-1).x, a, b), a, b }); } const T = `${lo}`, z = answer;
    push(0, ["Sắp một đoạn, nhưng không phải cả chuỗi", "Sort a part, never the whole"], ["Mỗi thao tác chọn một đoạn liền nhau <b>ngắn hơn cả chuỗi</b> rồi sắp nó tăng dần.", "Each operation picks a contiguous part <b>shorter than the whole string</b> and sorts it."], { k: 0 });
    push(0, ["Ít nhất mấy thao tác?", "How few operations?"], z < 0 ? ["Ở đây <b>không thể</b>: −1.", "Here it is <b>impossible</b>: −1."] : [`Để ${S} thành ${F}, cần <b>${z}</b>.`, `To turn ${S} into ${F} takes <b>${z}</b>.`], { k: rows.length - 1 });
    push(1, ["Tìm kiếm mọi chuỗi có thể tạo ra?", "Search every reachable string?"], ["Số chuỗi <b>bùng nổ</b>. Nhưng thử với chuỗi ngắn sẽ thấy đáp án chỉ là 0, 1, 2, 3 hoặc −1.", "Their number <b>explodes</b>. But short strings show that the answer is only ever 0, 1, 2, 3 or −1."], { k: 0 });
    push(1, ["Đoạn càng dài càng tốt", "The longer the part, the better"], ["Vì không được chọn cả chuỗi nên luôn có <b>chữ đầu hoặc chữ cuối đứng yên</b>.", "Since the whole string is not allowed, <b>the first or the last letter always stays put</b>."], { k: 0, ends: true });
    push(2, ["Đã được sắp chưa?", "Is it sorted already?"], !z ? ["Rồi: <b>0</b>.", "Yes: <b>0</b>."] : [`Chưa. Chữ nhỏ nhất là <b>${lo}</b>, lớn nhất là <b>${hi}</b>.`, `No. The smallest letter is <b>${lo}</b>, the largest is <b>${hi}</b>.`], { k: 0, lh: z !== 0, lines: [0] });
    if (z) push(2, ["Độ dài có phải 2?", "Is the length 2?"], n === 2 ? ["Phải. Đoạn cho phép chỉ dài 1, sắp <b>chẳng đổi gì</b>.", "Yes. A legal part has length 1, and sorting it <b>changes nothing</b>."] : ["Không, <b>luôn làm được</b>.", "No, so it is <b>always possible</b>."], { k: 0, lh: true, lines: [1] });
    if (z > 0) push(2, ["Một lần có đủ không?", "Is once enough?"], z === 1 ? (S[0] === lo ? [`Chữ đầu đã là ${lo}, nhỏ nhất. Sắp phần còn lại là <b>xong</b>.`, `The first letter is already ${lo}, the smallest. Sort the rest and it is <b>done</b>.`] : [`Chữ cuối đã là ${hi}, lớn nhất. Sắp phần trước nó là <b>xong</b>.`, `The last letter is already ${hi}, the largest. Sort what precedes it and it is <b>done</b>.`]) : [`Chữ đầu ${S[0]} không phải nhỏ nhất, chữ cuối ${S[n - 1]} không phải lớn nhất. Cả hai đều phải đổi: <b>không đủ</b>.`, `The first letter ${S[0]} is not the smallest and the last ${S[n - 1]} is not the largest. Both must move: <b>not enough</b>.`], { k: 0, lh: true, ends: true, lines: [2] });
    if (z > 1) push(2, ["Hai lần có đủ không?", "Is twice enough?"], z === 2 ? (pl[0] === "L" ? [`Có chữ ${lo} trước vị trí cuối: sắp n − 1 chữ đầu sẽ <b>đưa nó lên đầu</b>.`, `There is ${lo} before the last place: sorting the first n − 1 letters <b>brings it to the front</b>.`] : [`Có chữ ${hi} sau vị trí đầu: sắp n − 1 chữ cuối sẽ <b>đưa nó về cuối</b>.`, `There is ${hi} after the first place: sorting the last n − 1 letters <b>sends it to the end</b>.`]) : [`${hi} chỉ ở đầu, ${lo} chỉ ở cuối. Lần đầu dù chọn sao cũng <b>còn một chữ kẹt</b>: cần 3.`, `${hi} is only first and ${lo} only last. Whatever we sort first, <b>one of them stays stuck</b>: it takes 3.`], { k: 0, lh: true, lines: [3, 4] });
    rows.slice(1).forEach((q, i) => push(2, [`Lần ${i + 1}: sắp vị trí ${q.a}..${q.b - 1}`, `Operation ${i + 1}: sort ${q.a}..${q.b - 1}`], [`${rows[i].x} thành <b>${q.x}</b>${q.x === F ? ", đã sắp xong" : ""}.`, `${rows[i].x} becomes <b>${q.x}</b>${q.x === F ? ", fully sorted" : ""}.`], { k: i + 1, lh: true, lines: [z === 1 ? 2 : z === 2 ? 4 : 5] }));
    end(z < 0 ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Cần <b>${z}</b> thao tác.`, `It takes <b>${z}</b> operation${es(z)}.`], ["Vài lần đọc chuỗi: <b>thời gian tuyến tính</b>.", "A few reads of the string: <b>linear time</b>."], ["Đáp án chỉ có vài giá trị? Đừng tìm kiếm, hãy <b>chia trường hợp</b>.", "Only a few possible answers? Do not search, <b>split into cases</b>."], { k: rows.length - 1, lh: true, lines: [z < 0 ? 1 : !z ? 0 : z === 1 ? 2 : z === 2 ? 4 : 5] });
    return { answer, steps, n, rows, lo, hi, F };
  },

  draw(st, g, { n, rows, lo, hi, F, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const L = (v) => (st.lh ? (v === lo ? "g0" : v === hi ? "g1" : "") : "");
    rows.slice(0, st.k + 1).forEach((q, i) => { note("n" + i, i ? [`sau lần ${i}`, `after operation ${i}`] : ["chuỗi s", "the string s"], { size: 13 }); const c = cells("r" + i, [...q.x], (v, j) => L(v) + (st.ends && i === 0 && (j === 0 || j === n - 1) ? "!" : "") || (q.x === F && i ? "g2" : ""), { max: 48, h: 36, idx: false }); const nx = rows[i + 1]; if (nx && i < st.k) { const a = c.X(nx.a) - c.c / 2 + 4, b = c.X(nx.b - 1) + c.c / 2 - 4, yy = c.y + c.h / 2 + 7; g.box("u" + i, (a + b) / 2, yy, b - a, 5, { r: 3, c: "g3", fill: "solid" }); y += 8; } });
    if (st.lh) note("ln", ["xanh: nhỏ nhất; cam: lớn nhất; vạch tím: đoạn được sắp", "blue: smallest; orange: largest; purple bar: sorted part"], { size: 13 }); if (st.done) { const z = String(answer).replace("-", "−"); ans([`đáp án ${z}`, `answer ${z}`]); }
    g.text("floor", 0, y, "");
  },
};
