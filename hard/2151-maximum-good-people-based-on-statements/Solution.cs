public class Solution
{
    public int MaximumGood(int[][] statements)
    {
        int n = statements.Length;
        int best = 0;
        for (int mask = 0; mask < 1 << n; mask++) // bit i set: person i is assumed good
        {
            int good = 0;
            for (int i = 0; i < n; i++) good += (mask >> i) & 1;
            if (good <= best) continue;
            bool ok = true;
            for (int i = 0; i < n && ok; i++)
            {
                if (((mask >> i) & 1) == 0) continue; // a bad person's words prove nothing
                for (int j = 0; j < n; j++)
                {
                    int s = statements[i][j];
                    if (s != 2 && s != ((mask >> j) & 1))
                    {
                        ok = false;
                        break;
                    }
                }
            }
            if (ok) best = good;
        }
        return best;
    }
}
