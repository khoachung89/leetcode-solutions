public class Solution
{
    public long MinDamage(int power, int[] damage, int[] health)
    {
        int n = damage.Length;
        // seconds needed to kill each enemy
        var times = new long[n];
        for (int i = 0; i < n; i++) times[i] = (health[i] + power - 1) / power;
        var order = Enumerable.Range(0, n).ToArray();
        // exchange argument: a goes before b when damage[a] * times[b] > damage[b] * times[a]
        Array.Sort(order, (a, b) => (damage[b] * times[a]).CompareTo(damage[a] * times[b]));
        long total = 0, elapsed = 0;
        foreach (int i in order)
        {
            elapsed += times[i];
            total += damage[i] * elapsed; // enemy i keeps hitting until it dies
        }
        return total;
    }
}
