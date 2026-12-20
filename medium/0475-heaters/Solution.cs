public class Solution
{
    public int FindRadius(int[] houses, int[] heaters)
    {
        var hs = (int[])houses.Clone();
        var ht = (int[])heaters.Clone();
        Array.Sort(hs);
        Array.Sort(ht);
        int radius = 0;
        int h = 0; // nearest heater for the current house; it never moves left
        foreach (int x in hs)
        {
            while (h + 1 < ht.Length && Math.Abs(ht[h + 1] - x) <= Math.Abs(ht[h] - x)) h++;
            radius = Math.Max(radius, Math.Abs(ht[h] - x));
        }
        return radius;
    }
}
