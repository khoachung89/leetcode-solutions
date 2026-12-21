public class Solution
{
    public int MinOperations(int[] nums, int[] target)
    {
        var wrong = new HashSet<int>();
        for (int i = 0; i < nums.Length; i++)
            if (nums[i] != target[i]) wrong.Add(nums[i]);
        return wrong.Count;
    }
}
