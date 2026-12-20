public class Solution
{
    public int FindGCD(int[] nums)
    {
        int a = nums.Min(), b = nums.Max();
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
