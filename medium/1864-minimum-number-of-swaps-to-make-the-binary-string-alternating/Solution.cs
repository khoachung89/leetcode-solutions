public class Solution
{
    public int MinSwaps(string s)
    {
        int ones = 0;
        foreach (char ch in s) if (ch == '1') ones++;
        int zeros = s.Length - ones;
        if (Math.Abs(ones - zeros) > 1) return -1;

        int best = int.MaxValue;
        if (zeros >= ones) best = Math.Min(best, Swaps(s, '0'));
        if (ones >= zeros) best = Math.Min(best, Swaps(s, '1'));
        return best;
    }

    private static int Swaps(string s, char first)
    {
        char other = first == '0' ? '1' : '0';
        int wrong = 0;
        for (int i = 0; i < s.Length; i++)
        {
            char expected = i % 2 == 0 ? first : other;
            if (s[i] != expected) wrong++;
        }
        return wrong / 2; // each swap fixes one misplaced '0' and one misplaced '1'
    }
}
