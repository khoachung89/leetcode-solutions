public class Solution
{
    public bool[] IsArraySpecial(int[] nums, int[][] queries)
    {
        var bad = new int[nums.Length];
        for (int i = 1; i < nums.Length; i++)
            bad[i] = bad[i - 1] + (((nums[i] ^ nums[i - 1]) & 1) == 0 ? 1 : 0);
        var result = new bool[queries.Length];
        for (int q = 0; q < queries.Length; q++)
            result[q] = bad[queries[q][1]] == bad[queries[q][0]];
        return result;
    }
}
