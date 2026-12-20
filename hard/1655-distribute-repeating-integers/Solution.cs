using System.Numerics;

public class Solution
{
    public bool CanDistribute(int[] nums, int[] quantity)
    {
        int m = quantity.Length;
        int size = 1 << m;
        int full = size - 1;
        // need[mask] = total quantity of the customers in mask
        var need = new int[size];
        for (int mask = 1; mask < size; mask++)
        {
            int low = mask & -mask;
            need[mask] = need[mask ^ low] + quantity[BitOperations.TrailingZeroCount(low)];
        }
        // only the m largest counts can matter (each customer uses one value)
        var counts = nums.GroupBy(v => v).Select(g => g.Count())
                         .OrderByDescending(c => c).Take(m).ToList();

        // ok[mask]: the customers in mask can be served by the counts used so far
        var ok = new bool[size];
        ok[0] = true;
        foreach (int c in counts)
        {
            var newOk = (bool[])ok.Clone();
            for (int mask = 1; mask < size; mask++)
            {
                if (newOk[mask]) continue;
                for (int sub = mask; sub > 0; sub = (sub - 1) & mask)
                {
                    // give the customers in sub to this value
                    if (need[sub] <= c && ok[mask ^ sub])
                    {
                        newOk[mask] = true;
                        break;
                    }
                }
            }
            ok = newOk;
            if (ok[full]) return true;
        }
        return ok[full];
    }
}
