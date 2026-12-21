public class Solution
{
    public int MakeStringGood(string s)
    {
        var cnt = new int[26];
        foreach (char ch in s) cnt[ch - 'a']++;
        const int Inf = int.MaxValue / 2;
        int best = s.Length; // delete everything
        int maxCount = cnt.Max();
        for (int t = 1; t <= maxCount; t++)
        {
            // previous letter became 0 (zero*) or became t (t*): cost so far and deleted surplus
            int zeroCost = 0, zeroSur = 0; // imaginary letter before 'a'
            int tCost = Inf, tSur = 0;
            foreach (int c in cnt)
            {
                int nz = 0, nzs = 0, nt = 0, nts = 0;
                for (int g = 0; g < 2; g++)
                {
                    int goal = g == 0 ? 0 : t;
                    int cost;
                    if (c >= goal)
                    {
                        cost = Math.Min(zeroCost, tCost) + c - goal;
                    }
                    else
                    {
                        int need = goal - c;
                        // shifting a deleted surplus char of the previous letter here saves one insert
                        cost = Math.Min(zeroCost + need - Math.Min(zeroSur, need),
                                        tCost + need - Math.Min(tSur, need));
                    }
                    int surplus = c > goal ? c - goal : 0;
                    if (g == 0) { nz = cost; nzs = surplus; }
                    else { nt = cost; nts = surplus; }
                }
                zeroCost = nz; zeroSur = nzs; tCost = nt; tSur = nts;
            }
            best = Math.Min(best, Math.Min(zeroCost, tCost));
        }
        return best;
    }
}
