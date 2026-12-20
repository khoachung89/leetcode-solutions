public class Solution
{
    private const int MOD = 1_000_000_007;

    // numbers in [0, s] whose digit sum lies in [minSum, maxSum]
    private static long Upto(string s, int minSum, int maxSum)
    {
        var free = new long[maxSum + 1]; // prefixes already below s, by digit sum
        int tight = 0; // digit sum of the prefix equal to s
        foreach (char ch in s)
        {
            int d = ch - '0';
            var nxt = new long[maxSum + 1];
            for (int t = 0; t <= maxSum; t++)
            {
                if (free[t] == 0) continue;
                for (int e = 0; e <= 9 && t + e <= maxSum; e++) nxt[t + e] = (nxt[t + e] + free[t]) % MOD;
            }
            for (int e = 0; e < d; e++) // leave the tight path with a smaller digit
            {
                if (tight + e <= maxSum) nxt[tight + e] = (nxt[tight + e] + 1) % MOD;
            }
            free = nxt;
            tight += d;
        }
        long result = 0;
        for (int t = minSum; t <= maxSum; t++) result = (result + free[t]) % MOD;
        if (tight >= minSum && tight <= maxSum) result = (result + 1) % MOD; // s itself
        return result;
    }

    public int Count(string num1, string num2, int min_sum, int max_sum)
    {
        int own = num1.Sum(ch => ch - '0');
        long extra = own >= min_sum && own <= max_sum ? 1 : 0;
        long ans = (Upto(num2, min_sum, max_sum) - Upto(num1, min_sum, max_sum) + extra) % MOD;
        return (int)((ans + MOD) % MOD);
    }
}
