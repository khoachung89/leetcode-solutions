public class Solution
{
    public int CountDigitOccurrences(int[] nums, int digit)
    {
        int count = 0;
        foreach (int value in nums)
        {
            for (int x = value; x > 0; x /= 10) // every value is at least 1
            {
                if (x % 10 == digit) count++;
            }
        }
        return count;
    }
}
