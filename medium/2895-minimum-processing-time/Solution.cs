public class Solution
{
    public int MinProcessingTime(IList<int> processorTime, IList<int> tasks)
    {
        var procs = processorTime.ToArray();
        Array.Sort(procs);                            // earliest-free first
        var jobs = tasks.ToArray();
        Array.Sort(jobs, (a, b) => b.CompareTo(a));   // longest tasks first
        long ans = 0;
        // processor i gets jobs[4i..4i+3]; its finish time is set by jobs[4i]
        for (int i = 0; i < procs.Length; i++)
        {
            ans = Math.Max(ans, (long)procs[i] + jobs[4 * i]);
        }
        return (int)ans;
    }
}
