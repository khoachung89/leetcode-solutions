public class Solution
{
    public int BestTeamScore(int[] scores, int[] ages)
    {
        int n = scores.Length;
        var order = Enumerable.Range(0, n)
            .OrderBy(i => ages[i]).ThenBy(i => scores[i])
            .ToArray();
        var s = order.Select(i => scores[i]).ToArray(); // scores sorted by age, then by score
        // dp[i]: best total of a team whose last (oldest, highest-scoring) member is player i
        var dp = new int[n];
        int answer = 0;
        for (int i = 0; i < n; i++)
        {
            int best = 0;
            for (int j = 0; j < i; j++)
            {
                if (s[j] <= s[i] && dp[j] > best) best = dp[j];
            }
            dp[i] = best + s[i];
            answer = Math.Max(answer, dp[i]);
        }
        return answer;
    }
}
