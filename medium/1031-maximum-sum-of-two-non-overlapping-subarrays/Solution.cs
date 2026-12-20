public class Solution
{
    public int MaxSumTwoNoOverlap(int[] nums, int firstLen, int secondLen)
    {
        var prefix = new int[nums.Length + 1];
        for (int i = 0; i < nums.Length; i++) prefix[i + 1] = prefix[i] + nums[i];

        // Best total with a window of size `left` placed before a window of size `right`.
        int Best(int left, int right)
        {
            int result = 0, bestLeft = 0; // bestLeft: best left-window sum ending at or before the split
            for (int end = left + right; end <= nums.Length; end++)
            {
                int split = end - right;
                bestLeft = Math.Max(bestLeft, prefix[split] - prefix[split - left]);
                result = Math.Max(result, bestLeft + prefix[end] - prefix[split]);
            }
            return result;
        }

        return Math.Max(Best(firstLen, secondLen), Best(secondLen, firstLen));
    }
}
