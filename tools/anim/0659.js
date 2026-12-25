const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 659, Split Array into Consecutive Subsequences. Going from small to large, always lengthen a run that is waiting for this number. Only if there is none start a new run, and take its next two numbers at once so it can never stay too short. Viewers play, pause, step or scrub, switch language, change speed and try random up to eleven sorted numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 5, 6, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 3, 4, 5]] },
    ex1: { name: ["Thiếu một số", "One number missing"], input: [[1, 2, 3, 4, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const A = []; for (let q = r(1, 3); q--;) { const s = r(1, 5), l = r(3, 4); for (let i = 0; i < l; i++) A.push(s + i); } if (r(0, 2) === 0) A.splice(r(0, A.length - 1), 1); if (r(0, 3) === 0) A.push(r(1, 8)); return [A.sort((a, b) => a - b)];
  },
  code: [
    ["còn[v] = số bản v chưa dùng,     cuối[v] = số dãy đang kết thúc ở v", "left[v] = unused copies of v,     ends[v] = runs ending at v"],
    ["với từng x từ nhỏ tới lớn,     còn[x] = 0 thì bỏ qua:", "for each x from small to large,     skip if left[x] = 0:"],
    ["    cuối[x − 1] > 0:     nối x vào dãy đó", "    ends[x − 1] > 0:     add x to that run"],
    ["    còn cả x + 1 và x + 2:     mở dãy mới x, x + 1, x + 2", "    x + 1 and x + 2 are left:     start a run x, x + 1, x + 2"],
    ["    không thì trả về false", "    otherwise return false"],
    ["trả về true", "return true"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 14 && A.at(-1) - A[0] <= 13; const play = (fresh, log) => { const at = Array(n).fill(-1), R = [], C = {}, E = {}, O = {}; A.forEach((v, i) => { C[v] = (C[v] || 0) + 1; (O[v] ??= []).push(i); }); const take = (v, q) => { C[v]--; if (log) { const i = O[v].find((j) => at[j] < 0); at[i] = q; return i; } }; for (let i = 0; i < n; i++) { const x = A[i]; if (log ? at[i] >= 0 : !C[x]) continue; const can = C[x + 1] > 0 && C[x + 2] > 0, ext = E[x - 1] > 0, op = fresh ? can : !ext && can; if (!op && !ext) { log?.push({ i, t: "no", at: [...at] }); return { ok: false, at }; } if (op) { const q = R.length; R.push(x + 2); if (log) at[i] = q; C[x]--; take(x + 1, q); take(x + 2, q); E[x + 2] = (E[x + 2] || 0) + 1; log?.push({ i, t: "new", q, at: [...at] }); } else { E[x - 1]--; E[x] = (E[x] || 0) + 1; C[x]--; let q = 0; if (log) { q = R.indexOf(x - 1); R[q] = x; at[i] = q; } log?.push({ i, t: "ext", q, at: [...at] }); } } return { ok: true, at }; }; const S = [], res = play(false, sm ? S : null), answer = res.ok, nl = [], nv = play(true, sm ? nl : null), rs = sm ? Math.max(0, ...res.at, ...nv.at) + 1 : 0, em = Array(n).fill(-1), nr = sm ? Math.max(-1, ...res.at) + 1 : 0;
    push(0, ["Chia thành các dãy liền nhau?", "Split into consecutive runs?"], ["Mỗi dãy gồm các số <b>liên tiếp</b> như 4, 5, 6 và dài <b>ít nhất 3</b>. Mọi số đều phải được dùng, mỗi số đúng một lần.", "Each run has <b>consecutive</b> numbers such as 4, 5, 6 and <b>at least 3</b> of them. Every number must be used exactly once."], { at: em });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? [sm ? `Chia thành ${nr} dãy.` : "Chia được hết.", sm ? `Split into ${nr} run${es(nr)}.` : "Everything fits."] : ["Cách nào cũng thừa ra số lẻ loi.", "Some number is always left alone."], { at: sm && answer ? res.at : em });
    push(1, answer && !nv.ok ? ["Cứ đủ ba số thì mở dãy mới?", "Start a new run whenever three fit?"] : ["Thử mọi cách chia?", "Try every split?"], answer && !nv.ok ? [`Sẽ kẹt${sm ? ` ở số <b>${num(A[nl.at(-1).i])}</b>` : ""}: các số phía sau đã bị lấy mất. Dãy mới luôn <b>nợ thêm hai số</b>.`, `We get stuck${sm ? ` at <b>${numE(A[nl.at(-1).i])}</b>` : ""}: the numbers after it are already taken. A new run always <b>owes two more numbers</b>.`] : ["Mỗi số có thể nối vào dãy cũ hoặc mở dãy mới, nên số cách <b>nhân lên theo từng số</b>.", "Each number may join an old run or start a new one, so the ways <b>multiply with every number</b>."], answer && !nv.ok && sm ? { at: nv.at, bad: nl.at(-1).i } : { at: em });
    push(2, ["Nối được thì luôn nối", "If it can be joined, join it"], ["Đi từ số nhỏ tới lớn. Nối vào dãy cũ <b>không gây nợ</b> gì. Chỉ khi không dãy nào chờ mới mở dãy mới, và <b>lấy luôn hai số tiếp theo</b> cho đủ 3.", "Go from small to large. Joining an old run <b>owes nothing</b>. Only when no run is waiting start a new one, and <b>take the next two numbers at once</b> to make 3."], { at: em, lines: [0] });
    if (sm) S.forEach((t) => { const x = A[t.i], x1 = num(x), x2 = numE(x); push(2, t.t === "ext" ? [`${x1}: nối vào dãy ${t.q + 1}`, `${x2}: join run ${t.q + 1}`] : t.t === "new" ? [`${x1}: mở dãy ${t.q + 1}`, `${x2}: start run ${t.q + 1}`] : [`${x1}: không có chỗ`, `${x2}: no place`], t.t === "ext" ? [`Dãy ${t.q + 1} đang kết thúc ở ${num(x - 1)}.`, `Run ${t.q + 1} ends at ${numE(x - 1)}.`] : t.t === "new" ? [`Không dãy nào kết thúc ở ${num(x - 1)}. Lấy luôn <b>${x1}, ${num(x + 1)}, ${num(x + 2)}</b>.`, `No run ends at ${numE(x - 1)}. Take <b>${x2}, ${numE(x + 1)}, ${numE(x + 2)}</b> together.`] : [`Không dãy nào chờ ${x1}, mà cũng không còn đủ ${num(x + 1)} và ${num(x + 2)}: <b>false</b>.`, `No run waits for ${x2}, and ${numE(x + 1)} and ${numE(x + 2)} are not both left: <b>false</b>.`], { at: t.at, cur: t.i, bad: t.t === "no" ? t.i : -1, lines: t.t === "ext" ? [1, 2] : t.t === "new" ? [1, 3] : [4] }); }); else push(2, ["Đi qua từng số", "Go through the numbers"], [`${num(n)} số.`, `${numE(n)} numbers.`], { at: em, lines: [1, 2, 3, 4] });
    end(answer ? ["Được: <b>true</b>.", "Yes: <b>true</b>."] : ["Không được: <b>false</b>.", "No: <b>false</b>."], ["Hai bảng đếm, mỗi số một lần: <b>O(n)</b>.", "Two count tables, each number once: <b>O(n)</b>."], ["Có hai lựa chọn thì lấy cái <b>không tạo thêm nợ</b>.", "Of two choices take the one that <b>creates no new debt</b>."], { at: sm ? res.at : em, bad: answer || !sm ? -1 : S.at(-1).i });
    return { answer, steps, A: sm ? A : [], nm: sm ? A.map((v) => num(v)) : [], n, rs, sm, answer };
  },

  draw(st, g, { A, nm, n, rs, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const lo = A[0], V = A.at(-1) - lo + 1, cw = Math.min(38, (W - 12) / n), x0 = (W - n * cw) / 2, cv = Math.min(38, (W - 70) / V), xv = (W + 50 - V * cv) / 2, G = ["g0", "g1", "g2", "g3", "g4"], t0 = y + 18, r0 = t0 + 48, h = 28; for (let i = 0; i < n; i++) g.box("p" + i, x0 + (i + 0.5) * cw, t0, cw - 4, h, { t: "", r: 6, c: "line", fill: "none", dash: true, layer: 0 }); for (let q = 0; q < rs; q++) { g.text("r" + q, xv - 8, r0 + q * 36, [`dãy ${q + 1}`, `run ${q + 1}`], { size: 12.5, a: "end", c: st.at.includes(q) ? G[q % 5] : "soft", bold: st.at.includes(q) }); } A.forEach((v, i) => { const q = st.at[i], bad = st.bad === i, cur = st.cur === i, w = q < 0 ? cw - 4 : cv - 4; g.box("n" + i, q < 0 ? x0 + (i + 0.5) * cw : xv + (v - lo + 0.5) * cv, q < 0 ? t0 : r0 + q * 36, w, h, { t: nm[i], size: Math.max(11, Math.min(16, (w - 2) / (Math.max(2, nm[i].length) * 0.56))), bold: true, r: 6, c: bad ? "red" : q < 0 ? "soft" : G[q % 5], fill: bad || cur ? "solid" : "tint", on: bad || cur, layer: 1 }); }); y = r0 + Math.max(0, rs - 1) * 36 + 26; }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
