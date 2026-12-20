public class Solution
{
    public int MinimumRecolors(string blocks, int k)
    {
        // White blocks inside the current window of length k.
        int whites = 0;
        for (int i = 0; i < k; i++) if (blocks[i] == 'W') whites++;
        int best = whites;
        for (int i = k; i < blocks.Length; i++)
        {
            if (blocks[i] == 'W') whites++;
            if (blocks[i - k] == 'W') whites--;
            best = Math.Min(best, whites);
        }
        return best;
    }
}
