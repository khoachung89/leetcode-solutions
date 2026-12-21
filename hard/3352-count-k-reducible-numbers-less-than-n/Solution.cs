using System.Numerics;

public class Solution
{
    public int CountKReducibleNumbers(string s, int k)
    {
        const int MOD = 1_000_000_007;
        int n = s.Length;
        // steps[c] = operations needed to bring c down to 1
        var steps = new int[n + 1];
        for (int c = 2; c <= n; c++) steps[c] = 1 + steps[BitOperations.PopCount((uint)c)];
        var comb = new int[n + 1, n + 1];
        for (int i = 0; i <= n; i++)
        {
            comb[i, 0] = 1;
            for (int j = 1; j <= i; j++) comb[i, j] = (comb[i - 1, j - 1] + comb[i - 1, j]) % MOD;
        }
        // withOnes[c] = how many numbers below n have exactly c set bits
        var withOnes = new int[n + 1];
        int ones = 0;
        for (int i = 0; i < n; i++)
        {
            if (s[i] == '1')
            {
                int free = n - i - 1;
                for (int j = 0; j <= free; j++) withOnes[ones + j] = (withOnes[ones + j] + comb[free, j]) % MOD;
                ones++;
            }
        }
        int ans = 0;
        for (int c = 1; c <= n; c++) if (1 + steps[c] <= k) ans = (ans + withOnes[c]) % MOD;
        return ans;
    }
}
