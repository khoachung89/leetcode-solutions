public class Solution
{
    public int[][] GenerateSchedule(int n)
    {
        if (n < 5) return Array.Empty<int[]>();
        var schedule = new List<int[]>();
        for (int d = 2; d <= n - 2; d++)
            for (int i = 0; i < n; i++)
                schedule.Add(new[] { i, (i + d) % n });
        List<int> first, second;
        if (n % 2 == 1)
        {
            first = new List<int>();
            for (int k = 0; k < n; k++) first.Add(2 * k % n);
            second = first;
        }
        else
        {
            var evens = new List<int>();
            var odds = new List<int>();
            for (int e = 0; e < n; e++) (e % 2 == 0 ? evens : odds).Add(e);
            first = evens.Concat(odds).ToList();
            second = evens.Skip(1).Append(evens[0]).Concat(odds.Skip(1)).Append(odds[0]).ToList();
        }
        foreach (int e in first) schedule.Add(new[] { e, (e + 1) % n });
        foreach (int e in second) schedule.Add(new[] { (e + 1) % n, e });
        return schedule.ToArray();
    }
}
