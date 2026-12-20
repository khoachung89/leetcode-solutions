public class Solution
{
    public int MagicalString(int n)
    {
        var s = new List<int> { 1, 2, 2 };
        int read = 2; // s[read] says how long the next group is
        while (s.Count < n)
        {
            int next = 3 - s[^1]; // groups alternate between 1s and 2s
            for (int c = 0; c < s[read]; c++) s.Add(next);
            read++;
        }
        int ones = 0;
        for (int i = 0; i < n; i++) if (s[i] == 1) ones++;
        return ones;
    }
}
