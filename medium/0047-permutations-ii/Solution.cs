public class Solution
{
    public IList<IList<int>> PermuteUnique(int[] nums)
    {
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted); // equal values become neighbours
        var result = new List<IList<int>>();
        Backtrack(sorted, new bool[sorted.Length], new List<int>(), result);
        return result;
    }

    private static void Backtrack(int[] nums, bool[] used, List<int> path, List<IList<int>> result)
    {
        if (path.Count == nums.Length)
        {
            result.Add(new List<int>(path));
            return;
        }
        for (int i = 0; i < nums.Length; i++)
        {
            if (used[i]) continue;
            // Among equal values, always place them in index order; anything else repeats a permutation.
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            path.Add(nums[i]);
            Backtrack(nums, used, path, result);
            path.RemoveAt(path.Count - 1);
            used[i] = false;
        }
    }
}
