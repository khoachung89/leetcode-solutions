public class Solution
{
    public int EvenNumberBitwiseORs(int[] nums)
    {
        int result = 0;
        foreach (int x in nums)
        {
            if (x % 2 == 0) result |= x;
        }
        return result;
    }
}
