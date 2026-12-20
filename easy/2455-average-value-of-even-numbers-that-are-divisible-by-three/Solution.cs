public class Solution
{
    public int AverageValue(int[] nums)
    {
        int total = 0, count = 0;
        foreach (var x in nums)
        {
            if (x % 6 == 0) // even and divisible by 3 means divisible by 6
            {
                total += x;
                count++;
            }
        }
        return count > 0 ? total / count : 0;
    }
}
