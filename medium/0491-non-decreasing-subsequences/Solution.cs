public class Solution
{
    public IList<IList<int>> FindSubsequences(int[] nums)
    {
        var result = new List<IList<int>>();
        Backtrack(nums, 0, new List<int>(), result);
        return result;
    }

    private static void Backtrack(int[] nums, int start, List<int> path, List<IList<int>> result)
    {
        if (path.Count >= 2) result.Add(new List<int>(path));
        var used = new HashSet<int>(); // values already placed at this position of the path
        for (int i = start; i < nums.Length; i++)
        {
            if ((path.Count > 0 && nums[i] < path[^1]) || !used.Add(nums[i])) continue;
            path.Add(nums[i]);
            Backtrack(nums, i + 1, path, result);
            path.RemoveAt(path.Count - 1);
        }
    }
}
