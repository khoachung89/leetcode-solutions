using System.Text;

public class Solution
{
    public string LargestNumber(int[] cost, int target)
    {
        // best[t]: most digits whose costs add up to exactly t (-1 if impossible).
        var best = new int[target + 1];
        Array.Fill(best, -1);
        best[0] = 0;
        for (int t = 1; t <= target; t++)
            foreach (int c in cost)
                if (c <= t && best[t - c] >= 0) best[t] = Math.Max(best[t], best[t - c] + 1);
        if (best[target] < 0) return "0";
        // More digits always wins; then put the largest digit first whenever
        // the rest can still be filled with the right number of digits.
        var sb = new StringBuilder();
        int rest = target;
        while (rest > 0)
        {
            for (int d = 9; d >= 1; d--)
            {
                int c = cost[d - 1];
                if (c <= rest && best[rest - c] == best[rest] - 1)
                {
                    sb.Append((char)('0' + d));
                    rest -= c;
                    break;
                }
            }
        }
        return sb.ToString();
    }
}
