public class Solution
{
    public IList<int> SplitIntoFibonacci(string num)
    {
        var seq = new List<int>();
        return Dfs(num, 0, seq) ? seq : new List<int>();
    }

    private static bool Dfs(string num, int i, List<int> seq)
    {
        if (i == num.Length) return seq.Count >= 3;
        long val = 0;
        for (int j = i; j < num.Length; j++)
        {
            if (j > i && num[i] == '0') break; // a piece longer than one digit may not start with 0
            val = val * 10 + (num[j] - '0');
            if (val > int.MaxValue) break;
            if (seq.Count >= 2)
            {
                long need = (long)seq[^1] + seq[^2];
                if (val < need) continue; // read more digits
                if (val > need) break; // longer pieces only grow
            }
            seq.Add((int)val);
            if (Dfs(num, j + 1, seq)) return true;
            seq.RemoveAt(seq.Count - 1);
        }
        return false;
    }
}
