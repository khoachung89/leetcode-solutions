public class Solution
{
    public int NumSubarraysWithSum(int[] nums, int goal)
    {
        // count[p] = how many prefixes seen so far have sum p
        var count = new int[nums.Length + 2];
        count[0] = 1;
        int prefix = 0, result = 0;
        foreach (int x in nums)
        {
            prefix += x;
            int need = prefix - goal; // an earlier prefix with this sum closes a subarray summing to goal
            if (need >= 0) result += count[need];
            count[prefix]++;
        }
        return result;
    }
}
