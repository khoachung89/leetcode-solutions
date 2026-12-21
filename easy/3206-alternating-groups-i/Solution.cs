public class Solution
{
    public int NumberOfAlternatingGroups(int[] colors)
    {
        int n = colors.Length;
        int count = 0;
        for (int i = 0; i < n; i++)
        {
            // tile i is the middle of a group when it differs from both circular neighbours
            if (colors[i] != colors[(i - 1 + n) % n] && colors[i] != colors[(i + 1) % n]) count++;
        }
        return count;
    }
}
