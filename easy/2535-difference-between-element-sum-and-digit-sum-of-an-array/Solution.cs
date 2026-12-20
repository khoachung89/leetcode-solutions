public class Solution
{
    public int DifferenceOfSum(int[] nums)
    {
        int elementSum = 0, digitSum = 0;
        foreach (int v in nums)
        {
            elementSum += v;
            for (int x = v; x > 0; x /= 10) digitSum += x % 10;
        }
        // a number is never smaller than the sum of its digits
        return elementSum - digitSum;
    }
}
