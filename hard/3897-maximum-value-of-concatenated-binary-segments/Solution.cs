public class Solution
{
    public int MaxValue(int[] nums1, int[] nums0)
    {
        const long MOD = 1_000_000_007;
        int n = nums1.Length;
        var order = Enumerable.Range(0, n).ToArray();
        // all-ones segments first, then more ones first, then fewer zeros first
        Array.Sort(order, (a, b) =>
        {
            int za = nums0[a] > 0 ? 1 : 0, zb = nums0[b] > 0 ? 1 : 0;
            if (za != zb) return za - zb;
            if (nums1[a] != nums1[b]) return nums1[b] - nums1[a];
            return nums0[a] - nums0[b];
        });
        long value = 0;
        foreach (int i in order)
        {
            for (int j = 0; j < nums1[i]; j++) value = (value * 2 + 1) % MOD;
            for (int j = 0; j < nums0[i]; j++) value = value * 2 % MOD;
        }
        return (int)value;
    }
}
