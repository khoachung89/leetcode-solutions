public class Solution
{
    public IList<IList<string>> WordSquares(string[] words)
    {
        // enumerating in sorted order yields sorted output
        var w = (string[])words.Clone();
        Array.Sort(w, string.CompareOrdinal);
        int n = w.Length;
        var result = new List<IList<string>>();
        for (int a = 0; a < n; a++)
        {
            string top = w[a];
            for (int b = 0; b < n; b++)
            {
                if (b == a || w[b][0] != top[0]) continue;
                string left = w[b];
                for (int c = 0; c < n; c++)
                {
                    if (c == a || c == b || w[c][0] != top[3]) continue;
                    string right = w[c];
                    for (int d = 0; d < n; d++)
                    {
                        if (d == a || d == b || d == c) continue;
                        string bottom = w[d];
                        if (bottom[0] == left[3] && bottom[3] == right[3])
                            result.Add(new List<string> { top, left, right, bottom });
                    }
                }
            }
        }
        return result;
    }
}
