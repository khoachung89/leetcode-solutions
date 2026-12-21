public class Solution
{
    public long MaxProduct(int[] nums)
    {
        int mx = nums.Max();
        int bits = 0;
        while ((1 << bits) <= mx) bits++;
        int size = 1 << bits, full = size - 1;
        // best[mask] = largest value of nums whose bits all lie inside mask (0 if none)
        var best = new int[size];
        foreach (int x in nums) if (x > best[x]) best[x] = x;
        for (int b = 1; b < size; b <<= 1)
            for (int mask = 0; mask < size; mask++)
                if ((mask & b) != 0 && best[mask ^ b] > best[mask]) best[mask] = best[mask ^ b];
        long ans = 0;
        foreach (int x in nums) ans = Math.Max(ans, (long)x * best[full ^ x]);
        return ans;
    }
}
