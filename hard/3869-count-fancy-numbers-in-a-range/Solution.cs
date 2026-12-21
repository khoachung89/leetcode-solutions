public class Solution
{
    private const int MAXS = 9 * 16; // largest digit sum of a number with at most 16 digits
    private bool[] goodSum = new bool[MAXS + 1];
    private long[,] ways = new long[17, MAXS + 1];

    public long CountFancy(long l, long r)
    {
        for (int t = 0; t <= MAXS; t++) goodSum[t] = IsGood(t);

        // ways[m, t]: strings of m digits (leading zeros allowed) whose digits add up to t
        ways = new long[17, MAXS + 1];
        ways[0, 0] = 1;
        for (int m = 1; m <= 16; m++)
            for (int t = 0; t <= MAXS; t++)
            {
                if (ways[m - 1, t] == 0) continue;
                for (int d = 0; d <= 9 && t + d <= MAXS; d++) ways[m, t + d] += ways[m - 1, t];
            }

        long result = CountGoodSum(r) - CountGoodSum(l - 1);

        // good numbers are few (about a thousand): add those whose digit sum is not good
        var goods = new List<long>();
        for (int d = 1; d <= 9; d++)
        {
            Rising(d, d, goods);
            Falling(d, d, 1, goods);
        }
        foreach (long g in goods)
        {
            if (g < l || g > r) continue;
            int s = 0;
            for (long x = g; x > 0; x /= 10) s += (int)(x % 10);
            if (!goodSum[s]) result++;
        }
        return result;
    }

    // how many integers in [0, n] have a good digit sum
    private long CountGoodSum(long n)
    {
        if (n < 0) return 0;
        string digits = n.ToString();
        long total = 0;
        int prefix = 0;
        for (int i = 0; i < digits.Length; i++)
        {
            int m = digits.Length - i - 1;
            int dig = digits[i] - '0';
            for (int d = 0; d < dig; d++)
            {
                int b = prefix + d;
                for (int t = 0; b + t <= MAXS; t++)
                    if (ways[m, t] != 0 && goodSum[b + t]) total += ways[m, t];
            }
            prefix += dig;
        }
        if (goodSum[prefix]) total++; // n itself
        return total;
    }

    private static void Rising(long x, int last, List<long> goods)
    {
        goods.Add(x);
        for (int d = last + 1; d <= 9; d++) Rising(x * 10 + d, d, goods);
    }

    private static void Falling(long x, int last, int length, List<long> goods)
    {
        if (length >= 2) goods.Add(x); // single digits were already listed by Rising
        for (int d = 0; d < last; d++) Falling(x * 10 + d, d, length + 1, goods);
    }

    private static bool IsGood(long x)
    {
        string s = x.ToString();
        if (s.Length == 1) return true;
        bool inc = true, dec = true;
        for (int i = 0; i + 1 < s.Length; i++)
        {
            if (s[i] >= s[i + 1]) inc = false;
            if (s[i] <= s[i + 1]) dec = false;
        }
        return inc || dec;
    }
}
