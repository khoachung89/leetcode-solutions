public class Solution
{
    public long DividePlayers(int[] skill)
    {
        var s = (int[])skill.Clone();
        Array.Sort(s);
        int n = s.Length;
        int target = s[0] + s[n - 1];
        long chemistry = 0;
        for (int i = 0; i < n / 2; i++)
        {
            int a = s[i], b = s[n - 1 - i];
            if (a + b != target) return -1;
            chemistry += (long)a * b;
        }
        return chemistry;
    }
}
