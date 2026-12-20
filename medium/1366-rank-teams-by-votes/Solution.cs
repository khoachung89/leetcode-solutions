public class Solution
{
    public string RankTeams(string[] votes)
    {
        int m = votes[0].Length;
        // rank[team, p] = how many voters put the team in position p.
        var rank = new int[26, m];
        foreach (string vote in votes)
            for (int p = 0; p < m; p++) rank[vote[p] - 'A', p]++;
        // More votes at an earlier position wins; ties fall back to the letter.
        var teams = votes[0].ToCharArray();
        Array.Sort(teams, (a, b) =>
        {
            for (int p = 0; p < m; p++)
            {
                int diff = rank[b - 'A', p] - rank[a - 'A', p];
                if (diff != 0) return diff;
            }
            return a.CompareTo(b);
        });
        return new string(teams);
    }
}
