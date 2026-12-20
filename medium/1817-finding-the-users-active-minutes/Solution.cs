public class Solution
{
    public int[] FindingUsersActiveMinutes(int[][] logs, int k)
    {
        var minutes = new Dictionary<int, HashSet<int>>(); // user id -> set of distinct minutes
        foreach (var log in logs)
        {
            if (!minutes.TryGetValue(log[0], out var s))
            {
                s = new HashSet<int>();
                minutes[log[0]] = s;
            }
            s.Add(log[1]);
        }
        var answer = new int[k];
        foreach (var s in minutes.Values) answer[s.Count - 1]++;
        return answer;
    }
}
