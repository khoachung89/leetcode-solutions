public class Solution
{
    public int MaximumGroups(int[] grades)
    {
        // Sorted groups of sizes 1, 2, ..., k always work; the values never matter.
        int n = grades.Length;
        int k = 0;
        while ((k + 1) * (k + 2) / 2 <= n) k++;
        return k;
    }
}
