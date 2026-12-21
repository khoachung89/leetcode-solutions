public class Solution
{
    public int MaxFrequency(int[] nums, int k)
    {
        int baseCount = nums.Count(x => x == k);
        int bestGain = 0;
        foreach (int v in nums.Distinct())
        {
            if (v == k) continue;
            // Kadane: turning v into k inside a subarray gains +1 per v and loses -1 per k.
            int cur = 0;
            foreach (int x in nums)
            {
                if (x == v) cur++;
                else if (x == k) cur--;
                if (cur < 0) cur = 0;
                if (cur > bestGain) bestGain = cur;
            }
        }
        return baseCount + bestGain;
    }
}
