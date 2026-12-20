public class Solution
{
    public int AddRungs(int[] rungs, int dist)
    {
        int added = 0;
        int prev = 0; // start on the floor at height 0
        foreach (int h in rungs)
        {
            // A gap of g needs ceil(g / dist) - 1 = (g - 1) / dist extra rungs (g >= 1).
            added += (h - prev - 1) / dist;
            prev = h;
        }
        return added;
    }
}
