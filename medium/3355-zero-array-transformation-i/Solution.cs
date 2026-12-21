public class Solution
{
    public bool IsZeroArray(int[] nums, int[][] queries)
    {
        int n = nums.Length;
        var diff = new int[n + 1];
        foreach (var q in queries)
        {
            diff[q[0]]++;
            diff[q[1] + 1]--;
        }
        int cover = 0;
        for (int i = 0; i < n; i++)
        {
            cover += diff[i]; // how many queries contain index i
            if (cover < nums[i]) return false;
        }
        return true;
    }
}
