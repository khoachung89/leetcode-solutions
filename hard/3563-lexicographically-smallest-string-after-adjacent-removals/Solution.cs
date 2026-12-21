public class Solution
{
    public string LexicographicallySmallestString(string s)
    {
        int n = s.Length;
        bool Adjacent(int i, int j)
        {
            int d = Math.Abs(s[i] - s[j]);
            return d == 1 || d == 25;
        }
        // gone[i, j]: s[i..j] can be removed completely; gone[i, i-1] is the empty range.
        var gone = new bool[n + 1, n + 1];
        for (int i = 0; i <= n; i++)
            for (int j = 0; j < i; j++) gone[i, j] = true;
        for (int length = 2; length <= n; length += 2)
        {
            for (int i = 0; i + length - 1 < n; i++)
            {
                int j = i + length - 1;
                // s[i] is removed together with some s[k]; the inside goes first, the rest on its own.
                for (int k = i + 1; k <= j; k += 2)
                {
                    if (Adjacent(i, k) && gone[i + 1, k - 1] && gone[k + 1, j])
                    {
                        gone[i, j] = true;
                        break;
                    }
                }
            }
        }
        // best[i]: smallest string reachable from the suffix s[i:].
        var best = new string[n + 1];
        best[n] = "";
        for (int i = n - 1; i >= 0; i--)
        {
            string cand = s[i] + best[i + 1];
            for (int j = i + 1; j < n; j += 2)
                if (gone[i, j] && string.CompareOrdinal(best[j + 1], cand) < 0) cand = best[j + 1];
            best[i] = cand;
        }
        return best[0];
    }
}
