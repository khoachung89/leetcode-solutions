public class Solution
{
    public int CountTriples(int n)
    {
        int count = 0;
        for (int a = 1; a <= n; a++)
        {
            for (int b = 1; b <= n; b++)
            {
                int s = a * a + b * b;
                int c = (int)Math.Round(Math.Sqrt(s));
                if (c <= n && c * c == s) count++;
            }
        }
        return count;
    }
}
