public class Solution
{
    public int MaxEqualFreq(int[] nums)
    {
        var count = new Dictionary<int, int>(); // value -> how often it appears in the prefix
        var freqCount = new int[nums.Length + 2]; // frequency -> how many values have it
        int maxFreq = 0, best = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            int old = count.TryGetValue(nums[i], out int c) ? c : 0;
            if (old > 0) freqCount[old]--;
            count[nums[i]] = old + 1;
            freqCount[old + 1]++;
            maxFreq = Math.Max(maxFreq, old + 1);

            long length = i + 1;
            if (maxFreq == 1                                                          // every value once
                || (long)freqCount[maxFreq] * maxFreq + 1 == length                   // one extra value seen once
                || (long)freqCount[maxFreq - 1] * (maxFreq - 1) + maxFreq == length)  // one value one too many
            {
                best = (int)length;
            }
        }
        return best;
    }
}
