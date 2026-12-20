public class Solution
{
    public int MinImpossibleOR(int[] nums)
    {
        var present = new HashSet<int>(nums);
        int p = 1;
        while (present.Contains(p)) p <<= 1;
        return p;
    }
}
