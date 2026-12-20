public class Solution
{
    public long NumberOfWeeks(int[] milestones)
    {
        long total = 0;
        long biggest = 0;
        foreach (int m in milestones)
        {
            total += m;
            if (m > biggest) biggest = m;
        }
        long rest = total - biggest;
        // the largest project can be interleaved with the others only if
        // it has at most one more milestone than all the others together
        return biggest <= rest + 1 ? total : 2 * rest + 1;
    }
}
