public class Solution
{
    private static long C2(long x) => x * (x - 1) / 2;
    private static long Comb(long x, int r) => r == 0 ? 1 : r == 1 ? x : C2(x);

    public int SubsequencesWithMiddleMode(int[] nums)
    {
        const long Mod = 1_000_000_007;
        int n = nums.Length;
        var left = new Dictionary<int, long>();
        var right = new Dictionary<int, long>();
        foreach (int x in nums) right[x] = right.GetValueOrDefault(x) + 1;

        long ans = 0;
        for (int i = 0; i < n; i++)
        {
            int v = nums[i];
            right[v]--;
            long L = i, R = n - 1 - i;
            long lv = left.GetValueOrDefault(v), rv = right[v];
            long part = 0;
            // v appears at least 3 times in total: always the unique mode
            for (int a = 0; a <= 2; a++)
                for (int b = 0; b <= 2; b++)
                    if (a + b >= 2) part += Comb(lv, a) * Comb(L - lv, 2 - a) * Comb(rv, b) * Comb(R - rv, 2 - b);
            // v appears exactly twice: the other three picks must all have different values
            long ml = L - lv, mr = R - rv; // non-v elements on each side
            long pairsLeft = C2(ml), pairsRight = C2(mr);
            foreach (var (u, c) in left) if (u != v) pairsLeft -= C2(c);
            foreach (var (u, c) in right) if (u != v) pairsRight -= C2(c);
            if (lv > 0)
            {
                // one v and one x on the left, two distinct non-v values on the right, none equal to x
                long s = ml * pairsRight;
                foreach (var (u, p) in left)
                {
                    if (u != v && p > 0)
                    {
                        long q = right.GetValueOrDefault(u);
                        s -= p * q * (mr - q);
                    }
                }
                part += lv * s;
            }
            if (rv > 0)
            {
                long s = mr * pairsLeft;
                foreach (var (u, q) in right)
                {
                    if (u != v && q > 0)
                    {
                        long p = left.GetValueOrDefault(u);
                        s -= q * p * (ml - p);
                    }
                }
                part += rv * s;
            }
            ans = (ans + part % Mod) % Mod;
            left[v] = lv + 1;
        }
        return (int)ans;
    }
}
