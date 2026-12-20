public class Solution
{
    public IList<IList<int>> CombinationSum2(int[] candidates, int target)
    {
        var nums = (int[])candidates.Clone();
        Array.Sort(nums);
        var result = new List<IList<int>>();
        Backtrack(nums, 0, target, new List<int>(), result);
        return result;
    }

    private static void Backtrack(int[] nums, int start, int remaining, List<int> path, List<IList<int>> result)
    {
        if (remaining == 0)
        {
            result.Add(new List<int>(path));
            return;
        }
        for (int i = start; i < nums.Length; i++)
        {
            if (nums[i] > remaining) break;
            // Same value already tried at this position: it would repeat a combination.
            if (i > start && nums[i] == nums[i - 1]) continue;
            path.Add(nums[i]);
            Backtrack(nums, i + 1, remaining - nums[i], path, result); // each element used at most once
            path.RemoveAt(path.Count - 1);
        }
    }
}
