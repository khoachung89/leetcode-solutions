public class Solution
{
    public long MinimumTotalCost(int[] nums1, int[] nums2)
    {
        int n = nums1.Length;
        var freq = new Dictionary<int, int>();
        int bad = 0;
        long cost = 0;
        for (int i = 0; i < n; i++)
        {
            if (nums1[i] == nums2[i])
            {
                bad++;
                cost += i;
                freq[nums1[i]] = freq.GetValueOrDefault(nums1[i]) + 1;
            }
        }
        // a value filling more than half of the bad slots needs outside helpers
        int dom = 0, f = 0;
        foreach (var kv in freq)
        {
            if (kv.Value > f)
            {
                dom = kv.Key;
                f = kv.Value;
            }
        }
        int need = 2 * f - bad;
        for (int i = 0; need > 0 && i < n; i++)
        {
            if (nums1[i] != nums2[i] && nums1[i] != dom && nums2[i] != dom)
            {
                cost += i;
                need--;
            }
        }
        return need <= 0 ? cost : -1;
    }
}
