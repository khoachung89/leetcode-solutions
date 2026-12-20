public class Solution
{
    public int CountDigits(int num)
    {
        int count = 0;
        for (int x = num; x > 0; x /= 10)
        {
            if (num % (x % 10) == 0) count++;
        }
        return count;
    }
}
