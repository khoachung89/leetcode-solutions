public class Solution
{
    public int MinRotations(int n, string s)
    {
        int total = 0, prev = 0;
        foreach (char ch in s)
        {
            total += Dist(prev, ch - '0');
            prev = ch - '0';
        }
        // Reversing s[k..] only changes the step into the suffix: prev -> s[k] becomes prev -> s[n-1].
        int last = s[n - 1] - '0', bestChange = 0;
        prev = 0;
        for (int k = 0; k < n; k++)
        {
            int d = s[k] - '0';
            bestChange = Math.Min(bestChange, Dist(prev, last) - Dist(prev, d));
            prev = d;
        }
        return total + bestChange;
    }

    private static int Dist(int a, int b)
    {
        int d = Math.Abs(a - b);
        return Math.Min(d, 10 - d);
    }
}
