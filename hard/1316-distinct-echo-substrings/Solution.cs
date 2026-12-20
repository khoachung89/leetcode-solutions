public class Solution
{
    public int DistinctEchoSubstrings(string text)
    {
        int n = text.Length;
        // lcp(i, j) = length of the common prefix of text[i:] and text[j:].
        // Row i of the lcp table depends only on row i + 1, so we keep two rows.

        // Pass 1: best[p] = max over q < p of lcp(q, p). A substring starting
        // at p with length m is the first occurrence of its text iff best[p] < m.
        var best = new int[n];
        var prev = new int[n + 1];
        var cur = new int[n + 1];
        for (int i = n - 1; i >= 0; i--)
        {
            Array.Clear(cur, 0, cur.Length);
            char c = text[i];
            for (int j = i + 1; j < n; j++)
            {
                if (text[j] == c)
                {
                    int v = prev[j + 1] + 1;
                    cur[j] = v;
                    if (v > best[j]) best[j] = v;
                }
            }
            (prev, cur) = (cur, prev);
        }

        // Pass 2: text[i:i+2L] is an echo iff lcp(i, i + L) >= L.
        int count = 0;
        prev = new int[n + 1];
        cur = new int[n + 1];
        for (int i = n - 1; i >= 0; i--)
        {
            Array.Clear(cur, 0, cur.Length);
            char c = text[i];
            for (int j = i + 1; j < n; j++)
                if (text[j] == c) cur[j] = prev[j + 1] + 1;
            for (int half = 1; i + 2 * half <= n; half++)
                if (cur[i + half] >= half && best[i] < 2 * half) count++;
            (prev, cur) = (cur, prev);
        }
        return count;
    }
}
