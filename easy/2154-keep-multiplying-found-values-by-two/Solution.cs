public class Solution
{
    public int FindFinalValue(int[] nums, int original)
    {
        var present = new HashSet<int>(nums);
        while (present.Contains(original)) original *= 2;
        return original;
    }
}
