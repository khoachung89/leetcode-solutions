public class Solution
{
    public IList<int> ToggleLightBulbs(IList<int> bulbs)
    {
        var on = new bool[101];
        foreach (int b in bulbs) on[b] = !on[b];
        var res = new List<int>();
        for (int i = 1; i <= 100; i++) if (on[i]) res.Add(i);
        return res;
    }
}
