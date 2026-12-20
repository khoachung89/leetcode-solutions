public class Solution
{
    public IList<IList<int>> CombinationSum(int[] candidates, int target)
    {
        var nums = (int[])candidates.Clone();
        Array.Sort(nums);
        var result = new List<IList<int>>();
        var path = new List<int>();
        Backtrack(nums, 0, target, path, result);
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
            if (nums[i] > remaining) break; // sorted, so every later candidate is too big as well
            path.Add(nums[i]);
            Backtrack(nums, i, remaining - nums[i], path, result); // i, not i + 1: reuse allowed
            path.RemoveAt(path.Count - 1);
        }
    }
}
