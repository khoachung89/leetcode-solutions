public class Solution
{
    public bool IsPossible(int[] nums)
    {
        var left = new Dictionary<int, int>(); // values not yet placed in any run
        var ends = new Dictionary<int, int>(); // ends[v] = number of runs (length >= 3) ending at v
        foreach (int x in nums) left[x] = left.GetValueOrDefault(x) + 1;
        foreach (int x in nums)
        {
            if (left.GetValueOrDefault(x) == 0) continue; // already used by a run started earlier
            left[x]--;
            if (ends.GetValueOrDefault(x - 1) > 0)
            {
                // Greedy: extend an existing run rather than start a new one.
                ends[x - 1]--;
                ends[x] = ends.GetValueOrDefault(x) + 1;
            }
            else if (left.GetValueOrDefault(x + 1) > 0 && left.GetValueOrDefault(x + 2) > 0)
            {
                // Start a new run x, x+1, x+2 right away so it is never too short.
                left[x + 1]--;
                left[x + 2]--;
                ends[x + 2] = ends.GetValueOrDefault(x + 2) + 1;
            }
            else
            {
                return false;
            }
        }
        return true;
    }
}
