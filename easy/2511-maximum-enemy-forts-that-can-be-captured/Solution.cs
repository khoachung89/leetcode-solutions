public class Solution
{
    public int CaptureForts(int[] forts)
    {
        int best = 0;
        int last = -1; // index of the previous non-zero cell
        for (int i = 0; i < forts.Length; i++)
        {
            if (forts[i] != 0)
            {
                if (last >= 0 && forts[last] == -forts[i]) best = Math.Max(best, i - last - 1);
                last = i;
            }
        }
        return best;
    }
}
