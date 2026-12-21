public class Solution
{
    public int MinimumLevels(int[] possible)
    {
        int total = 0;
        foreach (int p in possible) total += p == 1 ? 1 : -1;
        int alice = 0;
        // Alice takes levels 0..i-1, Bob the rest; both must play at least one level
        for (int i = 1; i < possible.Length; i++)
        {
            alice += possible[i - 1] == 1 ? 1 : -1;
            if (alice > total - alice) return i;
        }
        return -1;
    }
}
