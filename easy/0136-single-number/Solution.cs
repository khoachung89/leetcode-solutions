public class Solution
{
    public int SingleNumber(int[] nums)
    {
        int result = 0;
        foreach (int x in nums) result ^= x; // pairs cancel out: a ^ a = 0
        return result;
    }
}
