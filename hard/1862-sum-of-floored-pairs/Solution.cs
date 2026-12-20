public class Solution
{
    public int SumOfFlooredPairs(int[] nums)
    {
        const long MOD = 1_000_000_007;
        int top = nums.Max();
        var count = new int[top + 1]; // count[v]: how many numbers equal v
        foreach (int x in nums) count[x]++;
        var prefix = new int[top + 1]; // prefix[v]: how many numbers are <= v
        prefix[0] = count[0];
        for (int v = 1; v <= top; v++) prefix[v] = prefix[v - 1] + count[v];
        long total = 0;
        for (int d = 1; d <= top; d++)
        {
            if (count[d] == 0) continue;
            // numbers in [k*d, (k+1)*d - 1] give floor(x / d) = k
            for (int k = 1; (long)k * d <= top; k++)
            {
                int lo = k * d, hi = (int)Math.Min((long)(k + 1) * d - 1, top);
                total = (total + (long)count[d] * k * (prefix[hi] - prefix[lo - 1])) % MOD;
            }
        }
        return (int)total;
    }
}
