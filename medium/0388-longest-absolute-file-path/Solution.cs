public class Solution
{
    public int LengthLongestPath(string input)
    {
        // prefix[d] = length of the path to the current directory at depth d,
        // including the trailing slash.
        var prefix = new List<int> { 0 };
        int best = 0;
        foreach (string line in input.Split('\n'))
        {
            int depth = 0;
            while (depth < line.Length && line[depth] == '\t') depth++;
            int len = line.Length - depth;
            if (line.IndexOf('.', depth) != -1)
            {
                best = Math.Max(best, prefix[depth] + len);
            }
            else
            {
                prefix.RemoveRange(depth + 1, prefix.Count - depth - 1);
                prefix.Add(prefix[depth] + len + 1);
            }
        }
        return best;
    }
}
