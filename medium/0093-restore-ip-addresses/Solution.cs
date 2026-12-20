public class Solution
{
    public IList<string> RestoreIpAddresses(string s)
    {
        var result = new List<string>();
        Backtrack(s, 0, new List<string>(), result);
        return result;
    }

    private static void Backtrack(string s, int start, List<string> parts, List<string> result)
    {
        int left = 4 - parts.Count; // parts still to place
        int remaining = s.Length - start;
        if (left == 0)
        {
            if (remaining == 0) result.Add(string.Join(".", parts));
            return;
        }
        if (remaining < left || remaining > 3 * left) return; // every part needs 1 to 3 digits
        for (int len = 1; len <= 3 && start + len <= s.Length; len++)
        {
            string piece = s.Substring(start, len);
            if ((len > 1 && piece[0] == '0') || int.Parse(piece) > 255) break; // longer pieces fail too
            parts.Add(piece);
            Backtrack(s, start + len, parts, result);
            parts.RemoveAt(parts.Count - 1);
        }
    }
}
