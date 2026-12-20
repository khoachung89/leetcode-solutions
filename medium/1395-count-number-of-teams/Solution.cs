public class Solution
{
    public int NumTeams(int[] rating)
    {
        int n = rating.Length;
        int teams = 0;
        for (int j = 1; j < n - 1; j++)
        {
            int mid = rating[j];
            int lessLeft = 0, lessRight = 0;
            for (int i = 0; i < j; i++) if (rating[i] < mid) lessLeft++;
            for (int k = j + 1; k < n; k++) if (rating[k] < mid) lessRight++;
            int greaterLeft = j - lessLeft; // ratings are distinct
            int greaterRight = n - 1 - j - lessRight;
            // j is the middle soldier of an increasing or a decreasing team.
            teams += lessLeft * greaterRight + greaterLeft * lessRight;
        }
        return teams;
    }
}
