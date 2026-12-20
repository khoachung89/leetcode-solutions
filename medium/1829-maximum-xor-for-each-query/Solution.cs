public class Solution
{
    public int[] GetMaximumXor(int[] nums, int maximumBit)
    {
        int mask = (int)((1L << maximumBit) - 1);
        int total = 0;
        foreach (int x in nums) total ^= x;
        var answer = new int[nums.Length];
        for (int i = nums.Length - 1, j = 0; i >= 0; i--, j++)
        {
            answer[j] = total ^ mask; // flip every low bit: the best k
            total ^= nums[i]; // drop the last element for the next query
        }
        return answer;
    }
}
