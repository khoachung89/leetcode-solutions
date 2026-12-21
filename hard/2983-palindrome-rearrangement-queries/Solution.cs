public class Solution
{
    private int[,] pre1 = new int[0, 0], pre2 = new int[0, 0];
    private int[] mis = new int[0];

    public bool[] CanMakePalindromeQueries(string s, int[][] queries)
    {
        int n = s.Length, half = n / 2;
        // pre1/pre2: prefix letter counts of the first half and of the reversed second half.
        pre1 = new int[half + 1, 26];
        pre2 = new int[half + 1, 26];
        mis = new int[half + 1];
        for (int i = 0; i < half; i++)
        {
            for (int k = 0; k < 26; k++)
            {
                pre1[i + 1, k] = pre1[i, k];
                pre2[i + 1, k] = pre2[i, k];
            }
            int x = s[i] - 'a', y = s[n - 1 - i] - 'a';
            pre1[i + 1, x]++;
            pre2[i + 1, y]++;
            mis[i + 1] = mis[i] + (x != y ? 1 : 0);
        }
        var res = new bool[queries.Length];
        for (int qi = 0; qi < queries.Length; qi++)
        {
            int a = queries[qi][0], b = queries[qi][1];
            int c = n - 1 - queries[qi][3], d = n - 1 - queries[qi][2]; // reversed-half coordinates
            int outside = mis[half] - Bad(a, b) - Bad(c, d) + Bad(Math.Max(a, c), Math.Min(b, d));
            if (outside > 0) res[qi] = false;
            else if (b < c || d < a)
                res[qi] = Same(Cnt(pre1, a, b), Cnt(pre2, a, b)) && Same(Cnt(pre1, c, d), Cnt(pre2, c, d));
            else if (a <= c && d <= b) res[qi] = Same(Cnt(pre1, a, b), Cnt(pre2, a, b));
            else if (c <= a && b <= d) res[qi] = Same(Cnt(pre1, c, d), Cnt(pre2, c, d));
            else if (a < c)
            {
                var x = Minus(Cnt(pre1, a, b), Cnt(pre2, a, c - 1));
                var y = Minus(Cnt(pre2, c, d), Cnt(pre1, b + 1, d));
                res[qi] = x != null && y != null && Same(x, y);
            }
            else
            {
                var x = Minus(Cnt(pre2, c, d), Cnt(pre1, c, a - 1));
                var y = Minus(Cnt(pre1, a, b), Cnt(pre2, d + 1, b));
                res[qi] = x != null && y != null && Same(x, y);
            }
        }
        return res;
    }

    private int Bad(int l, int r) => l <= r ? mis[r + 1] - mis[l] : 0;

    private static int[] Cnt(int[,] pre, int l, int r)
    {
        var o = new int[26];
        if (l > r) return o;
        for (int k = 0; k < 26; k++) o[k] = pre[r + 1, k] - pre[l, k];
        return o;
    }

    private static bool Same(int[] x, int[] y)
    {
        for (int k = 0; k < 26; k++) if (x[k] != y[k]) return false;
        return true;
    }

    private static int[]? Minus(int[] x, int[] y)
    {
        var o = new int[26];
        for (int k = 0; k < 26; k++)
        {
            o[k] = x[k] - y[k];
            if (o[k] < 0) return null;
        }
        return o;
    }
}
