public class Solution
{
    public int MaxProfitAssignment(int[] difficulty, int[] profit, int[] worker)
    {
        var jobs = difficulty.Select((d, i) => (d, p: profit[i])).OrderBy(x => x.d).ToArray();
        var workers = (int[])worker.Clone();
        Array.Sort(workers);
        int total = 0;
        int best = 0; // best profit among jobs easy enough for the current worker
        int j = 0;
        foreach (int ability in workers)
        {
            // Workers come in increasing ability, so the pointer only moves forward.
            while (j < jobs.Length && jobs[j].d <= ability)
            {
                best = Math.Max(best, jobs[j].p);
                j++;
            }
            total += best;
        }
        return total;
    }
}
