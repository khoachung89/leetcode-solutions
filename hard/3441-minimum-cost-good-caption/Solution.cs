using System.Text;

public class Solution
{
    public string MinCostGoodCaption(string caption)
    {
        int n = caption.Length;
        if (n < 3) return "";
        const int INF = 1 << 29;
        var s = new int[n];
        for (int i = 0; i < n; i++) s[i] = caption[i] - 'a';
        // f[i, c]: min cost to make caption[i..] good when a run of letter c starts at i
        // (the run has length >= 3 and the next run, if any, uses another letter)
        var f = new int[n + 1, 26];
        for (int i = 0; i <= n; i++) for (int c = 0; c < 26; c++) f[i, c] = INF;
        var m1 = new int[n + 1];
        var m1c = new int[n + 1];
        var m2 = new int[n + 1];
        Array.Fill(m1, INF); Array.Fill(m1c, -1); Array.Fill(m2, INF);
        int OtherMin(int j, int c) => j == n ? 0 : (m1c[j] == c ? m2[j] : m1[j]);
        for (int i = n - 3; i >= 0; i--)
        {
            int a = s[i], b = s[i + 1], d = s[i + 2];
            for (int c = 0; c < 26; c++)
            {
                int extend = Math.Abs(a - c) + f[i + 1, c]; // the run goes on past i + 2
                int close = Math.Abs(a - c) + Math.Abs(b - c) + Math.Abs(d - c) + OtherMin(i + 3, c); // run is i..i+2
                int v = Math.Min(Math.Min(extend, close), INF);
                f[i, c] = v;
                if (v < m1[i]) { m2[i] = m1[i]; m1[i] = v; m1c[i] = c; }
                else if (v < m2[i]) m2[i] = v;
            }
        }
        // rebuild the lexicographically smallest optimal string
        int cur = 0;
        for (int x = 1; x < 26; x++) if (f[0, x] < f[0, cur]) cur = x;
        var sb = new StringBuilder(n);
        int pos = 0;
        while (pos < n)
        {
            int target = f[pos, cur];
            bool canExtend = pos + 1 <= n - 3 && Math.Abs(s[pos] - cur) + f[pos + 1, cur] == target;
            int closeCost = Math.Abs(s[pos] - cur) + Math.Abs(s[pos + 1] - cur) + Math.Abs(s[pos + 2] - cur);
            bool canClose = false;
            int nextC = -1;
            if (pos + 3 == n)
            {
                canClose = closeCost == target;
            }
            else
            {
                int rest = OtherMin(pos + 3, cur);
                if (closeCost + rest == target)
                {
                    canClose = true;
                    for (int x = 0; x < 26; x++) if (x != cur && f[pos + 3, x] == rest) { nextC = x; break; }
                }
            }
            char letter = (char)('a' + cur);
            // extending puts cur at position pos + 3; closing puts nextC there
            if (canClose && (!canExtend || nextC < cur))
            {
                sb.Append(letter, 3);
                pos += 3;
                cur = nextC;
            }
            else
            {
                sb.Append(letter);
                pos += 1;
            }
        }
        return sb.ToString();
    }
}
