public class Solution
{
    public long CountBalanced(long low, long high)
    {
        return CountUpto(high) - CountUpto(low - 1);
    }

    // balanced numbers in [1, x]
    private static long CountUpto(long x)
    {
        if (x < 10) return 0;
        int[] digits = x.ToString().Select(c => c - '0').ToArray();
        int n = digits.Length;
        int off = 9 * n; // shift so the alternating sum is a valid index
        // memo[pos, diff] for the non-tight states
        var memo = new long[n, 2 * off + 1];
        for (int i = 0; i < n; i++)
            for (int j = 0; j <= 2 * off; j++) memo[i, j] = -1;

        long Go(int pos, int diff, bool tight)
        {
            if (pos == n) return diff == 0 ? 1 : 0;
            if (!tight && memo[pos, diff + off] >= 0) return memo[pos, diff + off];
            int limit = tight ? digits[pos] : 9;
            int sign = pos % 2 == 0 ? 1 : -1;
            long total = 0;
            for (int d = 0; d <= limit; d++) total += Go(pos + 1, diff + sign * d, tight && d == limit);
            if (!tight) memo[pos, diff + off] = total;
            return total;
        }

        // the count includes 0 (all digits zero); 1..9 never balance
        return Go(0, 0, true) - 1;
    }
}
