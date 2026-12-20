public class Solution
{
    private int[] nums = System.Array.Empty<int>();
    private int target;

    public int CountMaxOrSubsets(int[] nums)
    {
        this.nums = nums;
        target = 0;
        foreach (int x in nums) target |= x; // the OR of everything is the largest possible OR
        return Dfs(0, 0);
    }

    private int Dfs(int i, int current)
    {
        // every way of choosing among the rest keeps the OR at target
        if (current == target) return 1 << (nums.Length - i);
        if (i == nums.Length) return 0;
        return Dfs(i + 1, current | nums[i]) + Dfs(i + 1, current);
    }
}
