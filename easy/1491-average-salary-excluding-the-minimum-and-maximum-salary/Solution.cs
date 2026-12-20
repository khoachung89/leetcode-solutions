public class Solution
{
    public double Average(int[] salary)
    {
        long total = 0;
        int lo = salary[0], hi = salary[0];
        foreach (int s in salary)
        {
            total += s;
            lo = Math.Min(lo, s);
            hi = Math.Max(hi, s);
        }
        return (double)(total - lo - hi) / (salary.Length - 2);
    }
}
