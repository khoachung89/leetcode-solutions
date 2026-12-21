public class Solution
{
    public int MaxDifference(string s, int k)
    {
        int n = s.Length;
        const int INF = int.MaxValue / 2;
        int ans = int.MinValue;
        for (int a = 0; a < 5; a++)
        {
            for (int b = 0; b < 5; b++)
            {
                if (a == b) continue;
                // best[pa * 2 + pb]: smallest (countA - countB) over usable left prefixes with those parities
                var best = new[] { INF, INF, INF, INF };
                int ca = 0, cb = 0, la = 0, lb = 0, left = -1;
                for (int right = 0; right < n; right++)
                {
                    int d = s[right] - '0';
                    if (d == a) ca++;
                    else if (d == b) cb++;
                    // a left prefix is usable once the window is long enough and holds b at least twice
                    while (right - left >= k && cb - lb >= 2)
                    {
                        int key = (la & 1) * 2 + (lb & 1);
                        if (la - lb < best[key]) best[key] = la - lb;
                        left++;
                        int e = s[left] - '0';
                        if (e == a) la++;
                        else if (e == b) lb++;
                    }
                    int cand = best[((ca & 1) ^ 1) * 2 + (cb & 1)];
                    if (cand != INF) ans = Math.Max(ans, ca - cb - cand);
                }
            }
        }
        return ans;
    }
}
