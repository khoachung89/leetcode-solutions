public class Solution
{
    public int MinMaxGame(int[] nums)
    {
        var a = (int[])nums.Clone();
        int n = a.Length;
        while (n > 1)
        {
            int half = n / 2;
            for (int i = 0; i < half; i++)
            {
                int x = a[2 * i], y = a[2 * i + 1];
                // even slots keep the smaller of the pair, odd slots the larger
                a[i] = i % 2 == 0 ? Math.Min(x, y) : Math.Max(x, y);
            }
            n = half;
        }
        return a[0];
    }
}
