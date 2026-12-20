public class Solution
{
    public IList<int> PowerfulIntegers(int x, int y, int bound)
    {
        // Powers of a base >= 2 up to bound are only about log2(bound) many;
        // a base of 1 has the single power 1.
        var found = new HashSet<int>();
        for (long a = 1; a <= bound; a *= x)
        {
            for (long b = 1; a + b <= bound; b *= y)
            {
                found.Add((int)(a + b));
                if (y == 1) break;
            }
            if (x == 1) break;
        }
        return found.ToList();
    }
}
