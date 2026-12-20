public class Solution
{
    // value -> every index where it occurs, built once in O(n)
    private readonly Dictionary<int, List<int>> where = new();

    public Solution(int[] nums)
    {
        for (int i = 0; i < nums.Length; i++)
        {
            if (!where.TryGetValue(nums[i], out var idxs)) where[nums[i]] = idxs = new List<int>();
            idxs.Add(i);
        }
    }

    public int Pick(int target)
    {
        var idxs = where[target]; // the target is guaranteed to occur
        return idxs[Random.Shared.Next(idxs.Count)];
    }
}
