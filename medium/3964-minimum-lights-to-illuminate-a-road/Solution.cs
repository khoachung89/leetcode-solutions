public class Solution
{
    public int MinLights(int[] lights)
    {
        int n = lights.Length;
        var diff = new int[n + 1];
        for (int i = 0; i < n; i++)
        {
            int v = lights[i];
            if (v > 0)
            {
                diff[Math.Max(0, i - v)]++;
                diff[Math.Min(n - 1, i + v) + 1]--;
            }
        }
        var lit = new bool[n];
        int run = 0;
        for (int i = 0; i < n; i++) { run += diff[i]; lit[i] = run > 0; }
        int bulbs = 0, p = 0;
        while (p < n)
        {
            if (lit[p]) p++;
            else { bulbs++; p += 3; } // new bulb at p + 1 lights p, p + 1, p + 2
        }
        return bulbs;
    }
}
