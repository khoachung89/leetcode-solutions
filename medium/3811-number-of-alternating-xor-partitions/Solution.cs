public class Solution
{
    public int AlternatingXOR(int[] nums, int target1, int target2)
    {
        const long MOD = 1_000_000_007;
        var ways1 = new Dictionary<int, long>();
        var ways2 = new Dictionary<int, long> { [0] = 1 };
        int prefix = 0;
        long end1 = 0, end2 = 0;
        foreach (int x in nums)
        {
            prefix ^= x;
            end1 = ways2.GetValueOrDefault(prefix ^ target1);
            end2 = ways1.GetValueOrDefault(prefix ^ target2);
            ways1[prefix] = (ways1.GetValueOrDefault(prefix) + end1) % MOD;
            ways2[prefix] = (ways2.GetValueOrDefault(prefix) + end2) % MOD;
        }
        return (int)((end1 + end2) % MOD);
    }
}
