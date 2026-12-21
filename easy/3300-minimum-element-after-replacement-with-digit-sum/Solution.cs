public class Solution
{
    static int DigitSum(int x)
    {
        int s = 0;
        for (; x > 0; x /= 10) s += x % 10;
        return s;
    }

    public int MinElement(int[] nums)
    {
        int best = int.MaxValue;
        foreach (int x in nums) best = Math.Min(best, DigitSum(x));
        return best;
    }
}
