public class Solution
{
    public string MakeLargestSpecial(string s)
    {
        var blocks = new List<string>();
        int balance = 0, start = 0;
        for (int i = 0; i < s.Length; i++)
        {
            balance += s[i] == '1' ? 1 : -1;
            if (balance == 0)
            {
                // A top-level block "1" + inner + "0"; improve the inner part recursively.
                blocks.Add("1" + MakeLargestSpecial(s.Substring(start + 1, i - start - 1)) + "0");
                start = i + 1;
            }
        }
        // Any order of the blocks is reachable: take the largest.
        blocks.Sort((x, y) => string.CompareOrdinal(y, x));
        return string.Concat(blocks);
    }
}
