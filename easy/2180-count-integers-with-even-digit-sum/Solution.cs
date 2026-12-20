public class Solution
{
    public int CountEven(int num)
    {
        int count = 0;
        for (int x = 1; x <= num; x++)
        {
            int s = 0;
            for (int y = x; y > 0; y /= 10) s += y % 10;
            if (s % 2 == 0) count++;
        }
        return count;
    }
}
