public class Solution
{
    public int NumberOfAlternatingGroups(int[] colors, int k)
    {
        int n = colors.Length;
        int count = 0;
        int run = 1; // length of the alternating run that ends at position i (positions wrap around)
        for (int i = 1; i < n + k - 1; i++)
        {
            if (colors[i % n] != colors[(i - 1) % n]) run++;
            else run = 1;
            // the window of k tiles ending at i starts at i - k + 1; count each start 0..n-1 once
            if (i >= k - 1 && run >= k) count++;
        }
        return count;
    }
}
