public class Solution
{
    public int MinOperations(IList<int> nums, int target)
    {
        long sum = 0;
        foreach (int x in nums) sum += x;
        if (sum < target) return -1;
        long[] cnt = new long[64];
        foreach (int x in nums) cnt[System.Numerics.BitOperations.Log2((uint)x)]++;
        int ops = 0;
        for (int i = 0; i < 62; i++)
        {
            if (((long)target >> i & 1) == 1)
            {
                if (cnt[i] > 0)
                {
                    cnt[i]--;
                }
                else
                {
                    // Split the smallest larger power down to 2^i (j - i operations).
                    int j = i + 1;
                    while (cnt[j] == 0) j++;
                    ops += j - i;
                    cnt[j]--;
                    for (int t = i + 1; t < j; t++) cnt[t]++;
                    // One 2^i is used, the other stays.
                    cnt[i]++;
                }
            }
            // Leftover small powers can pair up to serve higher bits.
            cnt[i + 1] += cnt[i] / 2;
        }
        return ops;
    }
}
