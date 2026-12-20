public class Solution
{
    public int MinSubarray(int[] nums, int p)
    {
        long need = 0;
        foreach (int x in nums) need = (need + x) % p; // the removed part must have this remainder
        if (need == 0) return 0;
        var last = new Dictionary<long, int> { [0] = -1 }; // prefix remainder -> latest index
        int n = nums.Length;
        int best = n;
        long prefix = 0;
        for (int i = 0; i < n; i++)
        {
            prefix = (prefix + nums[i]) % p;
            long want = (prefix - need + p) % p;
            if (last.TryGetValue(want, out int j)) best = Math.Min(best, i - j);
            last[prefix] = i;
        }
        return best < n ? best : -1;
    }
}
