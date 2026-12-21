public class Solution
{
    public long GoodIntegers(long l, long r, int k)
    {
        return CountUpto(r, k) - CountUpto(l - 1, k);
    }

    // Good integers in [1, x].
    private static long CountUpto(long x, int k)
    {
        if (x <= 0) return 0;
        var digits = x.ToString().Select(c => c - '0').ToArray();
        int L = digits.Length;
        // ways[len, d]: good digit strings of length len starting with digit d
        var ways = new long[L + 1, 10];
        for (int d = 0; d < 10; d++) ways[1, d] = 1;
        for (int len = 2; len <= L; len++)
            for (int d = 0; d < 10; d++)
                for (int e = 0; e < 10; e++)
                    if (Math.Abs(d - e) <= k) ways[len, d] += ways[len - 1, e];
        long total = 0;
        for (int len = 1; len < L; len++) for (int d = 1; d < 10; d++) total += ways[len, d];
        int prev = -1;
        for (int i = 0; i < L; i++)
        {
            for (int d = i == 0 ? 1 : 0; d < digits[i]; d++)
                if (prev == -1 || Math.Abs(d - prev) <= k) total += ways[L - i, d];
            if (prev != -1 && Math.Abs(digits[i] - prev) > k) return total;
            prev = digits[i];
        }
        return total + 1; // x itself is good
    }
}
