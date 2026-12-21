public class Solution
{
    public bool HasTrailingZeros(int[] nums)
    {
        int even = 0;
        foreach (int x in nums)
            if (x % 2 == 0 && ++even >= 2) return true;
        return false;
    }
}
