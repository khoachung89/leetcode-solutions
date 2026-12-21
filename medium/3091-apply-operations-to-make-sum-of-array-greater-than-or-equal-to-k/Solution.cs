public class Solution
{
    public int MinOperations(int k)
    {
        int best = k - 1; // grow the single 1 up to k
        // final value a for every copy: (a - 1) increments, then ceil(k / a) - 1 duplications
        for (int a = 1; a <= k; a++)
        {
            int copies = (k + a - 1) / a;
            best = Math.Min(best, (a - 1) + (copies - 1));
            if (a - 1 > best) break; // increments alone already cost more than the best answer
        }
        return best;
    }
}
