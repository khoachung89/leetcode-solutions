public class Solution
{
    public int MinZeroArray(int[] nums, int[][] queries)
    {
        int n = nums.Length;
        var diff = new long[n + 1];
        long power = 0; // total decrement available at index i from the queries taken so far
        int k = 0;      // number of queries taken
        for (int i = 0; i < n; i++)
        {
            power += diff[i];
            while (power < nums[i])
            {
                if (k == queries.Length) return -1;
                int l = queries[k][0], r = queries[k][1], val = queries[k][2];
                k++;
                if (r < i) continue; // only touches indexes already handled
                if (l <= i) power += val;
                else diff[l] += val;
                diff[r + 1] -= val;
            }
        }
        return k;
    }
}
