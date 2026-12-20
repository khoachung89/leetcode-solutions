public class Solution
{
    public int VideoStitching(int[][] clips, int time)
    {
        // reach[s] = furthest end of any clip that starts at second s
        var reach = new int[time];
        foreach (var clip in clips)
            if (clip[0] < time) reach[clip[0]] = Math.Max(reach[clip[0]], clip[1]);
        int count = 0;
        int covered = 0; // [0, covered] is covered by the clips chosen so far
        int best = 0; // furthest end among clips starting at or before covered
        for (int t = 0; t < time; t++)
        {
            best = Math.Max(best, reach[t]);
            if (t == covered)
            {
                // must pick another clip to go past t
                if (best <= t) return -1; // nothing reaches beyond t: a gap
                count++;
                covered = best;
                if (covered >= time) break;
            }
        }
        return count;
    }
}
