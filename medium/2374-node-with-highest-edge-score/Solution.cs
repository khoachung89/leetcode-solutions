public class Solution
{
    public int EdgeScore(int[] edges)
    {
        int n = edges.Length;
        var score = new long[n]; // a score can exceed 32 bits
        for (int i = 0; i < n; i++) score[edges[i]] += i;
        int best = 0;
        for (int v = 1; v < n; v++)
        {
            if (score[v] > score[best]) best = v; // strict: ties keep the smaller index
        }
        return best;
    }
}
