public class Solution
{
    public int LargestVariance(string s)
    {
        var present = s.Distinct().ToArray();
        const int NEG = -1_000_000_000;
        int best = 0;
        foreach (char a in present)          // counted +1 (should be frequent)
        {
            foreach (char b in present)      // counted -1 (must appear)
            {
                if (a == b) continue;
                // anyEnd: best sum of a substring ending here (empty allowed = 0)
                // withB: best sum of a substring ending here that contains a b
                int anyEnd = 0;
                int withB = NEG;
                foreach (char c in s)
                {
                    if (c == a)
                    {
                        anyEnd += 1;
                        withB += 1;
                    }
                    else if (c == b)
                    {
                        // extend anything (or start fresh) and now it contains b
                        withB = Math.Max(anyEnd, 0) - 1;
                        anyEnd = Math.Max(anyEnd, 0) - 1;
                    }
                    else
                    {
                        continue;
                    }
                    anyEnd = Math.Max(anyEnd, 0);
                    if (withB > best) best = withB;
                }
            }
        }
        return best;
    }
}
