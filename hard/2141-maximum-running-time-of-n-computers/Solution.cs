public class Solution
{
    public long MaxRunTime(int n, int[] batteries)
    {
        var b = (int[])batteries.Clone();
        Array.Sort(b);
        long total = 0;
        foreach (int x in b) total += x;
        int last = b.Length - 1;
        // A battery larger than the fair share can only power one computer the
        // whole time: give it a computer of its own and drop both.
        while (b[last] > total / n)
        {
            total -= b[last--];
            n--;
        }
        return total / n;
    }
}
