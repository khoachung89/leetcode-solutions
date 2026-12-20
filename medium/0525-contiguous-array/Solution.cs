public class Solution
{
    public int FindMaxLength(int[] nums)
    {
        // Count 1 as +1 and 0 as -1; a balanced piece has running-sum difference 0.
        // Sums range over [-n, n], so an array indexed by sum + n replaces the map.
        int n = nums.Length;
        var first = new int[2 * n + 1];
        Array.Fill(first, -1);
        first[n] = 0; // the empty prefix has sum 0
        int bal = 0, best = 0;
        for (int i = 1; i <= n; i++)
        {
            bal += nums[i - 1] == 1 ? 1 : -1;
            if (first[bal + n] >= 0) best = Math.Max(best, i - first[bal + n]);
            else first[bal + n] = i;
        }
        return best;
    }
}
