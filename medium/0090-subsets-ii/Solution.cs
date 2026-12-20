public class Solution
{
    public IList<IList<int>> SubsetsWithDup(int[] nums)
    {
        Array.Sort(nums); // equal values become neighbours
        var result = new List<IList<int>>();
        var path = new List<int>();
        Backtrack(nums, 0, path, result);
        return result;
    }

    private static void Backtrack(int[] nums, int start, List<int> path, List<IList<int>> result)
    {
        result.Add(new List<int>(path)); // every partial choice is a subset
        for (int i = start; i < nums.Length; i++)
        {
            if (i > start && nums[i] == nums[i - 1]) continue; // same value already tried here
            path.Add(nums[i]);
            Backtrack(nums, i + 1, path, result);
            path.RemoveAt(path.Count - 1);
        }
    }
}
