public class Solution
{
    public int[] SmallerNumbersThanCurrent(int[] nums)
    {
        // Values are 0..100: count each value, then prefix sums give
        // how many values are strictly smaller than v.
        var count = new int[102];
        foreach (int x in nums) count[x + 1]++;
        for (int v = 1; v < 102; v++) count[v] += count[v - 1];
        var result = new int[nums.Length];
        for (int i = 0; i < nums.Length; i++) result[i] = count[nums[i]];
        return result;
    }
}
