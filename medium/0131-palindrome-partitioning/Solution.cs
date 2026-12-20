public class Solution
{
    private string s;
    private bool[,] pal;
    private List<IList<string>> result;
    private List<string> parts;

    public IList<IList<string>> Partition(string s)
    {
        int n = s.Length;
        this.s = s;
        // pal[i, j]: s[i..j] is a palindrome. Fill from the right so pal[i+1, j-1] is ready.
        pal = new bool[n, n];
        for (int i = n - 1; i >= 0; i--)
            for (int j = i; j < n; j++)
                pal[i, j] = s[i] == s[j] && (j - i < 2 || pal[i + 1, j - 1]);

        result = new List<IList<string>>();
        parts = new List<string>();
        Cut(0);
        return result;
    }

    private void Cut(int start)
    {
        if (start == s.Length)
        {
            result.Add(new List<string>(parts));
            return;
        }
        for (int end = start; end < s.Length; end++)
        {
            if (!pal[start, end]) continue;
            parts.Add(s.Substring(start, end - start + 1)); // take s[start..end] as the next piece
            Cut(end + 1);
            parts.RemoveAt(parts.Count - 1);
        }
    }
}
