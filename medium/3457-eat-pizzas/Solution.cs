public class Solution
{
    public long MaxWeight(int[] pizzas)
    {
        var a = (int[])pizzas.Clone();
        Array.Sort(a);
        int days = a.Length / 4;
        int odd = (days + 1) / 2, even = days / 2;
        int idx = a.Length - 1;
        long total = 0;
        for (int d = 0; d < odd; d++) total += a[idx--]; // odd days: the heaviest counts
        for (int d = 0; d < even; d++)                   // even days: the second heaviest counts
        {
            idx--;
            total += a[idx--];
        }
        return total;
    }
}
