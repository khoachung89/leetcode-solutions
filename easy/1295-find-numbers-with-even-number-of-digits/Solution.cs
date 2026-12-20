public class Solution
{
    public int FindNumbers(int[] nums)
    {
        int count = 0;
        foreach (int num in nums)
        {
            int x = num, digits = 0;
            while (x > 0) // count digits by repeated division (x >= 1)
            {
                x /= 10;
                digits++;
            }
            if (digits % 2 == 0) count++;
        }
        return count;
    }
}
