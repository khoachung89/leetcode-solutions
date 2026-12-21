public class Solution
{
    public int[] TransformArray(int[] nums)
    {
        int evens = nums.Count(x => x % 2 == 0);
        var result = new int[nums.Length];
        for (int i = evens; i < nums.Length; i++) result[i] = 1;
        return result;
    }
}
