const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 920, Number of Music Playlists. A table counts playlists by length and by how many distinct songs they use, and each cell adds a new-song part and a replay part. Viewers play, pause, step or scrub, switch language, change speed and try random settings. It reads like a dynamic programming table visualizer.",
  samples: {
    main: { name: ["3 bài, dài 5, cách 1", "3 songs, length 5, gap 1"], input: [3, 5, 1] },
    free: { name: ["2 bài, dài 4, không cách", "2 songs, length 4, no gap"], input: [2, 4, 0] },
    gap: { name: ["4 bài, dài 6, cách 2", "4 songs, length 6, gap 2"], input: [4, 6, 2] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), n = 2 + R(3);
    return [n, n + R(7 - n), R(n)];
  },
  code: [
    ["dp = [1] + [0] * n                  # dp[j]: đã dùng j bài khác nhau", "dp = [1] + [0] * n                  # dp[j]: j distinct songs so far"],
    "for _ in range(goal):",
    "    nxt = [0] * (n + 1)",
    "    for j in range(1, n + 1):",
    ["        new = dp[j-1] * (n - j + 1)         # bài chưa phát", "        new = dp[j-1] * (n - j + 1)         # never played"],
    ["        replay = dp[j] * max(j - k, 0)      # bài đã phát", "        replay = dp[j] * max(j - k, 0)      # played before"],
    "        nxt[j] = (new + replay) % MOD",
    "    dp = nxt",
    "return dp[n]",
  ],

  record([n, goal, k]) {
    const MOD = 1000000007n, steps = [], abc = (i) => String.fromCharCode(65 + i), P = (c, w) => `${c} ${w}${String(c) === "1" ? "" : "s"}`;
    const dp = Array.from({ length: goal + 1 }, () => Array(n + 1).fill(0n));
    dp[0][0] = 1n;
    for (let i = 1; i <= goal; i++) for (let j = 1; j <= n; j++) dp[i][j] = (dp[i - 1][j - 1] * BigInt(n - j + 1) + dp[i - 1][j] * BigInt(Math.max(j - k, 0))) % MOD;
    const ans = dp[goal][n], small = n <= 5 && goal <= 7;
    if (small) {
      let all = 0n;
      const list = [];
      (function go() {
        if (list.length === goal) { if (new Set(list).size === n) all++; return; }
        for (let s = 0; s < n; s++) if (!list.slice(Math.max(0, list.length - k)).includes(s)) { list.push(s); go(); list.pop(); }
      })();
      if (all !== ans) throw new Error("brute force disagrees");
    }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), cyc = (len, j) => Array.from({ length: len }, (_, i) => i % j);
    const shown = [], see = () => shown.map((r) => [...r]);
    push(0, [`Danh sách phát dài ${goal}`, `A playlist of ${goal}`], [`Có ${n} bài hát. Lập danh sách <b>${goal} lượt phát</b> sao cho <b>bài nào cũng xuất hiện</b> ít nhất một lần.`, `There are ${P(n, "song")}. Make a playlist of <b>${goal} plays</b> in which <b>every song appears</b> at least once.`], { list: cyc(goal, n) });
    const ex = cyc(Math.min(goal, Math.max(n, k + 1)), n).slice(0, goal);
    push(0, ["Luật phát lại", "The replay rule"], k ? [`Muốn phát lại một bài thì phải có ít nhất <b>${k} bài khác</b> chen giữa. Bài đang bị chặn là ${k === 1 ? "bài vừa phát" : `${k} bài vừa phát`}.`, `To replay a song, at least <b>${P(k, "other song")}</b> must come in between. So the last ${k === 1 ? "song is" : `${k} songs are`} blocked.`] : ["Ở ví dụ này k = 0: phát lại <b>ngay lập tức</b> cũng được.", "In this example k = 0: a song may be replayed <b>right away</b>."], { list: ex, block: k, pool: true, used: n });
    push(0, ["Có bao nhiêu danh sách?", "How many playlists?"], ["Đếm số danh sách hợp lệ. Số này lớn rất nhanh nên trả về phần dư cho 1.000.000.007.", "Count the valid playlists. The number grows very fast, so return it modulo 1,000,000,007."], { list: cyc(goal, n) });
    const every = BigInt(n) ** BigInt(goal);
    push(1, ["Thử mọi danh sách?", "Try every playlist?"], [`${small ? `Mỗi lượt có ${n} lựa chọn: ${n} mũ ${goal} = <b>${every}</b> danh sách. ` : ""}Với 100 bài và 100 lượt, con số này có 200 chữ số 0.`, `${small ? `Each play has ${n} choices: ${n} to the power ${goal} = <b>${every}</b> playlists. ` : ""}With 100 songs and 100 plays that number has 200 zeros.`], { list: cyc(goal, n), q: true });
    let wrongly = 1n;
    for (let i = 0; i < n; i++) wrongly *= BigInt(goal - i);
    wrongly *= BigInt(n) ** BigInt(goal - n);
    push(1, ["Đặt mỗi bài một lần rồi điền nốt?", "Place each once, then fill?"], goal > n ? [`Cách này cho <b>${small ? wrongly : "quá nhiều"}</b>, còn đáp án thật là <b>${ans}</b>. Một danh sách bị <b>đếm nhiều lần</b>${k ? ", và luật k cũng bị quên" : ""}.`, `That gives <b>${small ? wrongly : "far too many"}</b>, but the true answer is <b>${ans}</b>. One playlist is <b>counted many times</b>${k ? ", and the rule about k is forgotten" : ""}.`] : ["Ở đây độ dài vừa bằng số bài nên cách này đúng. Nhưng khi dài hơn, một danh sách sẽ bị <b>đếm nhiều lần</b>.", "Here the length equals the number of songs, so it works. With a longer list one playlist would be <b>counted many times</b>."], { list: cyc(goal, n), once: true });

    push(2, ["Chỉ cần nhớ số bài khác nhau", "Remember only how many songs"], ["Dựng danh sách từng lượt. Không cần nhớ đã dùng bài nào, chỉ cần <b>đã dùng j bài khác nhau</b>. Lượt tiếp theo có đúng hai khả năng.", "Build the list one play at a time. We need not remember which songs were used, only <b>how many, j</b>. The next play is one of two kinds."], { list: cyc(Math.min(goal - 1, Math.max(1, n - 1)), Math.max(1, n - 1)), next: true, pool: true, used: Math.max(1, n - 1) && Math.min(goal - 1, Math.max(1, n - 1)), lines: [0] });
    const ju = Math.min(goal - 1, Math.max(1, n - 1)), jr = Math.max(k + 1, Math.min(2, n)), rl = cyc(Math.max(jr, k + 1), jr);
    push(2, ["Khả năng 1: bài chưa phát", "Option 1: a new song"], [`Đã dùng ${ju} bài thì còn <b>${n} − ${ju} = ${n - ju}</b> bài mới để chọn, và số bài khác nhau tăng một.`, `With ${ju} used, there ${n - ju === 1 ? "is" : "are"} <b>${n} − ${ju} = ${n - ju}</b> new to pick from, and the count of distinct songs goes up by one.`], { list: cyc(ju, ju), next: true, pool: true, used: ju, pick: "new", lines: [4] });
    push(2, ["Khả năng 2: phát lại bài cũ", "Option 2: a replay"], [`Đã dùng ${jr} bài. ${k ? `${k === 1 ? "Bài vừa phát" : `${k} bài vừa phát`} bị chặn` : "Không bài nào bị chặn"}, nên còn <b>${jr} − ${k} = ${jr - k}</b> bài được phát lại.`, `With ${jr} used, ${k ? `the last ${k === 1 ? "one is" : `${k} are`} blocked` : "none is blocked"}, so <b>${jr} − ${k} = ${jr - k}</b> can be replayed.`], { list: rl, next: true, pool: true, used: jr, block: k, pick: "old", lines: [5] });
    shown.push(dp[0].map(String));
    push(2, ["Lập bảng đếm", "Set up the table"], ["Hàng là độ dài, cột là số bài khác nhau. Danh sách rỗng có <b>một</b> cách.", "Rows are lengths, columns are numbers of distinct songs. The empty playlist counts as <b>one</b>."], { table: true, rows: see(), cell: [0, 0], lines: [0] });
    let detail = 0;
    if (small) for (let i = 1; i <= goal; i++) {
      shown.push(Array(n + 1).fill(""));
      shown[i][0] = "0";
      for (let j = 1; j <= n; j++) {
        const a = dp[i - 1][j - 1], b = dp[i - 1][j], x = n - j + 1, y = Math.max(j - k, 0), A = a * BigInt(x), B = b * BigInt(y);
        shown[i][j] = String(dp[i][j]);
        if (!dp[i][j]) continue;
        if (++detail > 14 && !(i === goal && j === n)) continue;
        const t = B && A ? [`Bài mới cho <b>${A}</b> cách, phát lại cho <b>${B}</b> cách.`, `New songs give <b>${A}</b>, replays give <b>${B}</b>.`]
          : A ? [`Lượt cuối phải là bài mới. ${b ? "Phát lại thì bị luật k chặn." : `Chưa có danh sách dài ${i - 1} nào dùng ${j} bài để phát lại.`}`, `The last play must be a new song. ${b ? "Replays are blocked by the rule about k." : `No playlist of ${i - 1} with ${j} distinct exists to replay from.`}`]
            : [`Chỉ có thể phát lại, vì không có danh sách dài ${i - 1} nào dùng ${j - 1} bài.`, `Only a replay is possible, as no playlist of ${i - 1} uses ${P(j - 1, "song")}.`];
        push(2, [`Dài ${i}, ${j} bài khác nhau: ${dp[i][j]}`, `Length ${i}, ${j} distinct: ${dp[i][j]}`], t, { table: true, rows: see(), cell: [i, j], calc: [{ c: "g0", t: [`Bài mới: ${a} × ${x} = <strong>${A}</strong>`, `New: ${a} × ${x} = <strong>${A}</strong>`] }, { c: "g1", t: [`Phát lại: ${b} × ${y} = <strong>${B}</strong>`, `Replay: ${b} × ${y} = <strong>${B}</strong>`] }], lines: [4, 5, 6] });
      }
    }
    const full = { table: true, rows: small ? see() : dp.slice(0, 1).map((r) => r.slice(0, 2).map(String)), cell: small ? [goal, n] : undefined, end: true };
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], [`Ô cuối cùng: dài ${goal} và dùng đủ ${n} bài. Có <b>${ans}</b> danh sách${small ? "" : " (lấy phần dư)"}.`, `The last cell: length ${goal}, all ${n} used. The answer is <b>${ans}</b>${small ? "" : " (as a remainder)"}.`], { ...full, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô chỉ cần hai phép nhân: <b>O(goal × n)</b>. Hàng mới chỉ nhìn hàng ngay trên, nên nhớ O(n) số là đủ.", "Each cell takes two multiplications: <b>O(goal × n)</b>. A row looks only at the one above, so O(n) memory is enough."], full);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi các lựa chọn <b>giống hệt nhau về số cách</b>, đừng nhớ đã chọn cái nào. Chỉ cần nhớ <b>đã chọn mấy cái</b> rồi nhân lên.", "When choices are <b>alike for counting</b>, do not remember which ones you took. Remember <b>how many</b>, and multiply."], full);
    return { answer: Number(ans), steps, n, goal, k, abc };
  },

  draw(st, g, { n, goal, abc }) {
    const { W } = g, side = W > 640;
    const cw = Math.min(side ? 100 : 62, (W - 44) / (n + 1)), rh = side ? 34 : 33, top = 44, tx = (W - 44 - cw * (n + 1)) / 2 + 44, H = top + (goal + 1) * rh + 26;
    if (goal <= 7) g.text("floor", 0, Math.max(H, 200), "");
    if (st.table) {
      g.text("hd", tx + cw * (n + 1) / 2, 8, ["Số bài khác nhau", "Distinct songs"], { size: 14 });
      const [ci, cj] = st.cell || [];
      for (let j = 0; j <= n && st.rows[0][j] !== undefined; j++) g.text("cj" + j, tx + (j + .5) * cw, 29, String(j), { size: 15, bold: j === cj });
      const show = Math.max(st.rows.length, Math.min(goal, 7) + 1);
      for (let i = 0; i < show; i++) {
        const y = top + (i + .5) * rh;
        g.text("ri" + i, tx - 14, y, String(i), { size: 15, bold: i === ci });
        for (let j = 0; j <= n && st.rows[0][j] !== undefined; j++) {
          const v = st.rows[i]?.[j] ?? "", now = i === ci && j === cj, src = !st.end && ci > 0 && i === ci - 1 && (j === cj ? "g1" : j === cj - 1 ? "g0" : ""), c = now ? st.end ? "g2" : "red" : src || "line";
          g.box(`c${i}_${j}`, tx + (j + .5) * cw, y, cw - 4, rh - 4, { t: v, size: v.length > 6 ? 14 : 16, c, fill: now || src ? "tint" : v ? "pane" : "none", on: now, dash: !v, bold: now, ink: v === "0" && !src ? "soft" : undefined, dim: !v && .5 });
        }
      }
      g.text("rl", W / 2, H - 9, ["Hàng: độ dài. Xanh: bài mới, cam: phát lại", "Row: length. Blue: new song, orange: replay"], { size: 14 });
      return;
    }
    const slots = st.list.length + (st.next ? 1 : 0), u = Math.min(side ? 58 : 50, (W - 4) / slots), x0 = W / 2 - (slots - 1) * u / 2, y = 44, last = st.list.length;
    st.list.forEach((s, i) => {
      const blocked = st.block && i >= last - st.block, again = st.once && i >= n;
      g.box("p" + i, x0 + i * u, y, u - 6, 44, { t: st.q ? "?" : abc(s), size: 21, bold: true, c: blocked ? "red" : again ? "red" : "g" + s % 5, fill: "tint", on: blocked || again, dash: st.q });
      g.text("pi" + i, x0 + i * u, y + 35, String(i + 1), { size: 14 });
    });
    if (st.next) {
      g.box("nx", x0 + last * u, y, u - 6, 44, { t: "?", size: 21, c: st.pick === "new" ? "g0" : st.pick ? "g1" : "ink", dash: true, fill: st.pick ? "tint" : "none", on: !!st.pick });
      g.text("nxi", x0 + last * u, y + 35, String(last + 1), { size: 14 });
    }
    if (st.block) g.text("bl", W / 2, y - 36, ["Viền đỏ: đang bị chặn", "Red: blocked now"], { size: 14, c: "red" });
    if (st.once) g.text("bl", W / 2, y - 36, goal > n ? ["Viền đỏ: các chỗ điền tùy ý", "Red: slots filled freely"] : ["Không còn chỗ trống nào", "No slot is left over"], { size: 14, c: goal > n ? "red" : "soft" });
    if (st.pool) {
      const py = 140, pu = Math.min(side ? 100 : 78, (W - 4) / n), px = W / 2 - (n - 1) * pu / 2, tail = st.block ? st.list.slice(-st.block) : [];
      g.text("pl", W / 2, py - 36, ["Kho bài hát", "The songs"], { size: 14, bold: true });
      for (let s = 0; s < n; s++) {
        const used = s < st.used, stop = tail.includes(s), hot = st.pick === "new" ? !used : st.pick === "old" ? used && !stop : false;
        g.box("s" + s, px + s * pu, py, 44, 36, { t: abc(s), size: 19, bold: true, r: 18, c: stop ? "red" : "g" + s % 5, fill: "tint", on: hot, dim: st.pick && !hot && .45 });
        g.text("sl" + s, px + s * pu, py + 32, stop ? ["bị chặn", "blocked"] : used ? st.pick || st.block !== undefined ? ["được", "allowed"] : ["đã phát", "played"] : ["chưa phát", "new"], { size: 14, c: stop ? "red" : hot ? "ink" : "soft", bold: hot });
      }
    }
  },
};
