public class Solution
{
    public int[] OccurrencesOfElement(int[] nums, int[] queries, int x)
    {
        var positions = new List<int>();
        for (int i = 0; i < nums.Length; i++)
            if (nums[i] == x) positions.Add(i);
        var result = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++)
            result[i] = queries[i] <= positions.Count ? positions[queries[i] - 1] : -1;
        return result;
    }
}
