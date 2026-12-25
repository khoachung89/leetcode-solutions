const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3433, Count Mentions Per User. Replay the log in time order, with going offline handled before messages of the same moment. Instead of scheduling a return, remember for each user the time they are back. Viewers play, pause, step or scrub, switch language, change speed and try random event logs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, [["MESSAGE", "71", "HERE"], ["MESSAGE", "10", "id1 id0 id1"], ["OFFLINE", "11", "0"], ["MESSAGE", "30", "HERE"], ["MESSAGE", "40", "ALL"], ["OFFLINE", "71", "2"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, [["MESSAGE", "10", "id1 id0"], ["OFFLINE", "11", "0"], ["MESSAGE", "71", "HERE"]]] },
    ex1: { name: ["Gọi tên ba lần", "Named three times"], input: [1, [["MESSAGE", "5", "id0 id0 id0"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 4), bk = Array(n).fill(0), o = []; let t = 0; for (let q = r(4, 6); q--;) { t += r(5, 30); if (r(0, 2)) { const z = r(0, 2); o.push(["MESSAGE", String(t), z === 0 ? "ALL" : z === 1 ? "HERE" : arr(r(1, 3), () => "id" + r(0, n - 1)).join(" ")]); } else { const u = r(0, n - 1); if (bk[u] <= t) { bk[u] = t + 60; o.push(["OFFLINE", String(t), String(u)]); } else o.push(["MESSAGE", String(t), "HERE"]); } } for (let i = o.length - 1; i; i--) { const j = r(0, i); [o[i], o[j]] = [o[j], o[i]]; } return [n, o];
  },
  code: [
    ["sắp xếp theo giờ,   cùng giờ thì OFFLINE trước MESSAGE", "sort by time,   at equal times OFFLINE before MESSAGE"],
    ["trở_lại[u] = 0,   nhắc[u] = 0 với mọi người", "back[u] = 0,   mentions[u] = 0 for everyone"],
    ["với mỗi sự kiện lúc t:", "for each event at time t:"],
    ["    OFFLINE u:   trở_lại[u] = t + 60", "    OFFLINE u:   back[u] = t + 60"],
    ["    ALL:   nhắc mọi người += 1", "    ALL:   everyone's mentions += 1"],
    ["    HERE:   nhắc những người có trở_lại[u] ≤ t", "    HERE:   mention those with back[u] ≤ t"],
    ["    danh sách id:   mỗi lần ghi tên là một lần nhắc", "    list of ids:   each occurrence is one mention"],
    ["trả về nhắc", "return mentions"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const O = E.map((e, i) => i).sort((a, b) => E[a][1] - E[b][1] || (E[a][0] === "MESSAGE") - (E[b][0] === "MESSAGE") || a - b), bk = Array(n).fill(0), answer = Array(n).fill(0), T = [], sm = n <= 6 && E.length <= 8; O.forEach((x, q) => { const [k, ts, d] = E[x], t = +ts, hit = Array(n).fill(0); if (k === "OFFLINE") bk[+d] = t + 60; else if (d === "ALL") hit.fill(1); else if (d === "HERE") bk.forEach((b, u) => (hit[u] = b <= t ? 1 : 0)); else d.split(" ").forEach((z) => hit[+z.slice(2)]++); hit.forEach((h, u) => (answer[u] += h)); if (sm) T.push({ q, t, k, d, hit, bk: [...bk], c: [...answer], off: bk.filter((b) => b > t).length }); });
    push(0, ["Đếm số lần mỗi người được nhắc", "Count how often each user is mentioned"], ["Tin nhắn có thể gọi <b>từng id</b>, gọi <b>ALL</b> (tất cả) hoặc <b>HERE</b> (ai đang trực tuyến).", "A message may name <b>ids</b>, <b>ALL</b> (everyone) or <b>HERE</b> (whoever is online)."], { raw: true });
    push(0, ["Ngoại tuyến kéo dài 60", "Being offline lasts 60"], ["Sau <b>60 đơn vị thời gian</b> người đó tự trực tuyến lại.", "After <b>60 time units</b> the user is back online."], { raw: true });
    push(1, ["Đọc các sự kiện theo thứ tự cho sẵn?", "Read the events as given?"], ["Không được, chúng <b>chưa xếp theo thời gian</b>.", "No, they are <b>not in time order</b>."], { raw: true });
    push(1, ["Cùng một lúc thì ai trước?", "At the same moment, who goes first?"], ["<b>OFFLINE trước</b>, rồi mới tới tin nhắn.", "<b>OFFLINE first</b>, then the message."], { raw: true });
    push(2, ["Sắp xếp theo thời gian", "Sort by time"], ["Với mỗi người chỉ cần nhớ một số: <b>giờ trở lại</b>.", "For each user keep just one number: <b>the time they are back</b>."], { c: Array(n).fill(0), bk: Array(n).fill(0), t: 0, q: -1, lines: [0, 1] });
    T.forEach((t) => push(2, t.k === "OFFLINE" ? [`Lúc ${num(t.t)}: người ${t.d} ngoại tuyến`, `At ${numE(t.t)}: user ${t.d} goes offline`] : t.d === "ALL" ? [`Lúc ${num(t.t)}: ALL`, `At ${numE(t.t)}: ALL`] : t.d === "HERE" ? [`Lúc ${num(t.t)}: HERE`, `At ${numE(t.t)}: HERE`] : [`Lúc ${num(t.t)}: gọi tên`, `At ${numE(t.t)}: by name`], t.k === "OFFLINE" ? [`Sẽ trở lại lúc ${num(t.t)} + 60 = <b>${num(t.t + 60)}</b>.`, `Back at ${numE(t.t)} + 60 = <b>${numE(t.t + 60)}</b>.`] : t.d === "ALL" ? ["Mọi người đều được nhắc, <b>kể cả người ngoại tuyến</b>.", "Everyone is mentioned, <b>offline users too</b>."] : t.d === "HERE" ? (t.off ? [`Bỏ qua ${num(t.off)} người có giờ trở lại <b>sau ${num(t.t)}</b>.`, `Skip ${numE(t.off)} user${es(t.off)} whose return is <b>after ${numE(t.t)}</b>.`] : ["Không ai đang ngoại tuyến, nên tất cả được nhắc.", "Nobody is offline, so everyone is mentioned."]) : ["Ghi tên bao nhiêu lần thì <b>tính bấy nhiêu lần</b>, dù đang ngoại tuyến.", "Each time a name is written <b>it counts</b>, online or not."], { ...t, lines: t.k === "OFFLINE" ? [2, 3] : t.d === "ALL" ? [2, 4] : t.d === "HERE" ? [2, 5] : [2, 6] })); if (!sm) push(2, ["Phát lại từng sự kiện", "Replay every event"], ["Cập nhật giờ trở lại hoặc số lần nhắc.", "Update return times or mention counts."], { lines: [2, 3, 4, 5, 6] });
    end(n <= 8 ? [`[${answer.map((v) => num(v)).join("; ")}]`, `[${answer.map((v) => numE(v)).join("; ")}]`] : ["Đã đếm xong mọi người.", "Everyone is counted."], ["Sắp xếp E sự kiện, mỗi HERE xét U người: <b>O(E log E + E · U)</b>.", "Sort E events, each HERE checks U users: <b>O(E log E + E · U)</b>."], ["Trạng thái tự hết hạn? Lưu <b>thời điểm hết hạn</b>, khỏi hẹn giờ.", "A state that expires? Store <b>when it ends</b>; no timers needed."], sm ? { c: [...answer], bk: [...bk], t: 1e9, q: 99, lines: [7] } : { lines: [7] });
    return { answer, steps, n, E, O, sm };
  },

  draw(st, g, { n, E, O, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(nhật ký quá dài để vẽ)", "(log too long to draw)"]); else { note("un", ["mỗi người: số lần được nhắc", "each user: mentions so far"], { size: 13 }); const c = Math.min(76, (W - 8) / n); for (let u = 0; u < n; u++) { const x = W / 2 + (u - (n - 1) / 2) * c, of = st.bk && st.bk[u] > st.t, h = st.hit && st.hit[u]; g.box("u" + u, x, y + 22, 42, 42, { t: st.c ? st.c[u] : 0, size: 19, bold: true, r: 21, ...look(of ? "red~" + (h || (st.k === "OFFLINE" && +st.d === u) ? "!" : "") : st.c ? "g2" + (h ? "!" : "") : "") }); g.text("ul" + u, x, y + 53, `id${u}`, { size: 13, bold: true }); g.text("ub" + u, x, y + 69, of ? [`về lúc ${st.bk[u]}`, `back ${st.bk[u]}`] : h ? `+${h}` : " ", { size: 12.5, c: of ? "red" : "g2", bold: true }); } y += 84;
    note("en", st.raw ? ["nhật ký như đề cho:", "the log as given:"] : ["nhật ký theo thời gian:", "the log in time order:"], { size: 13 }); const ord = st.raw ? E.map((_, i) => i) : O, w = Math.min(W - 16, 300); ord.forEach((x, q) => { const [k, t, d] = E[x], v = y + 13 + q * 28, of = k === "OFFLINE"; g.box("e" + x, W / 2, v, w, 25, { t: of ? [`${t}: người ${d} ngoại tuyến`, `${t}: user ${d} goes offline`] : [`${t}: nhắc ${d.length > 22 ? d.slice(0, 20) + "…" : d}`, `${t}: mention ${d.length > 22 ? d.slice(0, 20) + "…" : d}`], size: 14, bold: true, r: 6, ...look((of ? "red" : "g0") + (st.q === q ? "!" : st.q != null && q > st.q && !st.done ? "-" : "")) }); }); y += E.length * 28 + 4; }
    if (st.done) ans(n <= 8 ? [`[${answer.join(", ")}]`, `[${answer.join(", ")}]`] : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
