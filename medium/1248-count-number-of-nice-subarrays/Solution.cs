public class Solution
{
    public int NumberOfSubarrays(int[] nums, int k)
    {
        // seen[p] = how many prefixes contain exactly p odd numbers
        var seen = new int[nums.Length + 1];
        seen[0] = 1;
        int odd = 0, total = 0;
        foreach (int x in nums)
        {
            odd += x & 1;
            if (odd >= k) total += seen[odd - k];
            seen[odd]++;
        }
        return total;
    }
}
