public class Solution
{
    public int ArraySign(int[] nums)
    {
        int sign = 1;
        foreach (int x in nums)
        {
            if (x == 0) return 0;
            if (x < 0) sign = -sign;
        }
        return sign;
    }
}
