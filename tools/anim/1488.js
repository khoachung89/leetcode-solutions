const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1488, Avoid Flood in The City. On a dry day, do not decide yet. Only when rain falls on a lake that is already full do you know what was needed: look back for the earliest unused dry day after that lake last filled. Viewers play, pause, step or scrub, switch language, change speed and try random rain plans.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 0, 2, 3, 0, 0, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 0, 0, 2, 1]] },
    ex1: { name: ["Không tránh được", "Cannot be avoided"], input: [[1, 2, 0, 1, 2]] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => (r(0, 9) < 4 ? 0 : r(1, 4)))];
  },
  code: [
    ["ngày khô:     cứ để trống, chưa quyết", "dry day:     leave it open, decide later"],
    ["mưa xuống hồ x:", "rain on lake x:"],
    ["    x đang đầy từ ngày d:", "    x is already full since day d:"],
    ["        tìm ngày khô còn trống sớm nhất sau d và trước hôm nay", "        find the earliest open dry day after d and before today"],
    ["        không có:   trả về []          (lũ)", "        none:   return []          (flood)"],
    ["        ngày khô đó dùng để rút hồ x", "        use that dry day for lake x"],
    ["    ghi lại:     hồ x đầy từ hôm nay", "    note:     lake x is full since today"],
    ["ngày khô còn trống:     rút hồ nào cũng được", "dry days still open:     any lake will do"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, nx = A.map((v, i) => (v ? i + 1 : i)).concat([n]), fd = (i) => { let q = i; while (nx[q] !== q) q = nx[q]; while (nx[i] !== q) { const z = nx[i]; nx[i] = q; i = z; } return q; }, P = A.map((v) => (v ? -1 : 0)), L = new Map(), T = [], sm = n <= 10 && A.every((v) => v < 100); let bad = -1; for (let i = 0; i < n && bad < 0; i++) { const x = A[i]; if (!x) { if (sm) T.push({ i, t: 0, P: [...P] }); continue; } if (L.has(x)) { const d = L.get(x), q = fd(d + 1); if (q >= i) { bad = i; if (sm) T.push({ i, t: 3, x, d, P: [...P] }); break; } P[q] = x; nx[q] = q + 1; const op = A.slice(d + 1, i).filter((v, z) => !v && (P[d + 1 + z] === 0 || d + 1 + z === q)).length; if (sm) T.push({ i, t: 2, x, d, q, op, P: [...P] }); } else if (sm) T.push({ i, t: 1, x, P: [...P] }); L.set(x, i); } const answer = bad >= 0 ? [] : P.map((v) => (v === 0 ? 1 : v)); if (bad < 0) { const f = new Set(); A.forEach((x, i) => { if (x) { if (f.has(x)) throw new Error("flood"); f.add(x); } else f.delete(answer[i]); }); }
    const old = (() => { const f = []; for (let i = 0; i < n; i++) { if (A[i]) { if (f.includes(A[i])) return i; f.push(A[i]); } else if (f.length) f.shift(); } return -1; })(), txt = n <= 12 ? `[${answer.map((v) => String(v).replace("-", "−")).join(", ")}]` : "[…]", free = bad < 0 ? P.map((v, i) => (v === 0 ? i : -1)).filter((v) => v >= 0) : [], PF = P.map((v) => (v === 0 && bad < 0 ? 1 : v));
    push(0, ["Giữ cho không hồ nào bị lũ", "Keep every lake from flooding"], ["Số khác 0: hôm đó mưa làm <b>đầy hồ mang số đó</b>. Số 0: trời khô, được rút cạn <b>một</b> hồ. Mưa xuống hồ đang đầy là lũ. Mỗi ngày khô nên rút hồ nào?", "A number other than 0: rain <b>fills that lake</b>. A 0: dry day, you may drain <b>one</b> lake. Rain on a full lake floods. Which lake should each dry day drain?"], {});
    push(0, bad < 0 ? ["Một kế hoạch được", "A plan that works"] : ["Không tránh được lũ", "A flood cannot be avoided"], bad < 0 ? [`${txt}: ngày mưa ghi −1, ngày khô ghi hồ được rút.`, `${txt}: −1 on rainy days, the drained lake on dry days.`] : ["Trả về mảng rỗng [].", "Return the empty array []."], bad < 0 ? { P: PF, all: 1 } : {});
    push(1, ["Ngày khô thì rút hồ đầy lâu nhất?", "On a dry day, drain the longest-full lake?"], old >= 0 && bad < 0 ? [`Làm vậy thì ngày ${old + 1} mưa xuống hồ ${A[old]} vẫn đang đầy: <b>lũ</b>. Lúc trời khô ta chưa biết hồ nào sắp bị mưa.`, `Then on day ${old + 1} rain hits lake ${A[old]}, still full: <b>flood</b>. On a dry day we cannot tell which lake rain hits next.`] : ["Lúc trời khô ta <b>chưa biết</b> hồ nào sắp bị mưa, nên rút như vậy có thể sai.", "On a dry day we <b>cannot tell</b> which lake rain hits next, so that may be wrong."], old >= 0 && bad < 0 ? { hot: old } : {});
    push(2, ["Hoãn lại, chưa quyết vội", "Wait before deciding"], ["Ngày khô cứ <b>để trống</b>. Tới khi mưa xuống một hồ đang đầy mới quay lại dùng ngày khô phù hợp.", "Leave dry days <b>open</b>. Only when rain falls on a full lake, go back and use a fitting dry day."], { k: 0, P: A.map((v) => (v ? -1 : 0)), lines: [0] });
    if (sm) T.forEach((t) => push(2, t.t === 0 ? [`Ngày ${t.i + 1}: khô, để trống`, `Day ${t.i + 1}: dry, left open`] : t.t === 1 ? [`Ngày ${t.i + 1}: hồ ${t.x} đầy`, `Day ${t.i + 1}: lake ${t.x} fills`] : t.t === 2 ? [`Ngày ${t.i + 1}: hồ ${t.x} đang đầy!`, `Day ${t.i + 1}: lake ${t.x} is full!`] : [`Ngày ${t.i + 1}: hồ ${t.x} đầy, hết cách`, `Day ${t.i + 1}: lake ${t.x} is full, no way out`], t.t === 0 ? ["Chưa cần biết rút hồ nào.", "No need to know which lake yet."] : t.t === 1 ? ["Lần đầu mưa xuống hồ này, chưa sao.", "First rain on this lake, no danger."] : t.t === 2 ? [`Nó đầy từ ngày ${t.d + 1}. Dùng ngày khô <b>${t.q + 1}</b> ở giữa để rút nó.${t.op > 1 ? " Lấy ngày <b>sớm nhất</b>, để dành ngày muộn cho hồ khác." : ""}`, `Full since day ${t.d + 1}. Use dry day <b>${t.q + 1}</b> in between to drain it.${t.op > 1 ? " Take the <b>earliest</b> one and keep later days for other lakes." : ""}`] : [`Nó đầy từ ngày ${t.d + 1}, mà ở giữa không còn ngày khô nào trống. <b>Lũ</b>.`, `Full since day ${t.d + 1}, with no open dry day in between. <b>Flood</b>.`], { k: t.i + 1, P: t.P, i: t.i, d: t.d, q: t.q, bad: t.t === 3, lines: t.t === 0 ? [0] : t.t === 1 ? [1, 6] : t.t === 2 ? [1, 2, 3, 5, 6] : [1, 2, 3, 4] })); else push(2, ["Đi qua từng ngày một lượt", "Go through the days once"], ["Mỗi lần mưa xuống hồ đầy thì tìm một ngày khô còn trống.", "Each rain on a full lake looks for an open dry day."], { lines: [0, 1, 2, 3, 5, 6] });
    if (bad < 0 && free.length && sm) push(2, [`Còn dư ${free.length} ngày khô`, `${free.length} dry day${es(free.length)} left over`], ["Rút hồ nào cũng vô hại, ghi đại hồ 1.", "Draining any lake is harmless, write lake 1."], { k: n, P: PF, fr: free, lines: [7] });
    end(bad < 0 ? [`<b>${txt}</b>`, `<b>${txt}</b>`] : ["Không tránh được: <b>[]</b>.", "Cannot be avoided: <b>[]</b>."], ["Tìm ngày khô trống kế tiếp bằng con trỏ có nén đường: <b>gần O(n)</b>.", "Finding the next open dry day with compressed links: <b>almost O(n)</b>."], ["Chưa đủ thông tin thì <b>hoãn quyết định</b>, tới lúc cần mới quay lại dùng.", "When you lack information, <b>postpone the choice</b> and settle it once it is needed."], { ...(bad < 0 ? { P: PF, all: 1 } : { P, bad: 1, i: bad, d: L.get(A[bad]), k: bad + 1 }), lines: [bad < 0 ? 7 : 4] });
    return { answer, steps, A: sm ? A : [], n, sm, txt, answer };
  },

  draw(st, g, { A, n, sm, txt, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều ngày để vẽ)", "(too many days to draw)"]); else { const u = Math.min(46, (W - 20) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y0 = y + 66, y1 = y0 + 50; A.forEach((v, i) => { const cur = st.i === i || st.hot === i, use = st.q === i, src = st.d === i; g.text("dy" + i, X(i), y0 - 27, String(i + 1), { size: 12, c: "soft" }); g.box("a" + i, X(i), y0, u - 7, 36, { t: v ? String(v) : "0", size: 17, bold: !!v, r: 7, c: (cur && (st.bad || st.hot === i)) ? "red" : v ? "g0" : "g1", fill: v ? "tint" : "pane", dash: !v, dim: st.k != null && !st.all && i >= st.k && !st.fr, on: cur || src }); if (st.P && !v) { const w = st.P[i], fr = st.fr && st.fr.includes(i); g.box("p" + i, X(i), y1, u - 7, 32, { t: w > 0 ? String(w) : "?", size: 16, bold: true, r: 7, c: use || fr ? "g2" : w > 0 ? "g2" : "line", fill: w > 0 ? "tint" : "pane", dash: !(w > 0), on: use || !!fr }); } }); if (st.d != null) g.line("ar", X(st.d), y0 - 34, X(st.i), y0 - 34, { c: st.bad ? "red" : "g1", w: 2.6, bend: 10 + (st.i - st.d) * 2.5, arrow: true }); y = y1 + 22; if (st.P) note("lg", ["hàng dưới: ngày khô rút hồ nào", "bottom row: lake drained on dry days"], { size: 13 }); else y = y0 + 26; }
    if (st.done) ans(answer.length ? [txt.length < 34 ? txt : "✓", txt.length < 34 ? txt : "✓"] : ["[]", "[]"]);
    g.text("floor", 0, y, "");
  },
};
