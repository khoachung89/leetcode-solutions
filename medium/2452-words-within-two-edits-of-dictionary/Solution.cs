public class Solution
{
    public IList<string> TwoEditWords(string[] queries, string[] dictionary)
    {
        static bool Close(string a, string b)
        {
            int diff = 0;
            for (int i = 0; i < a.Length; i++)
                if (a[i] != b[i] && ++diff > 2) return false;
            return true;
        }

        var result = new List<string>();
        foreach (var q in queries)
            if (dictionary.Any(w => Close(q, w))) result.Add(q);
        return result;
    }
}
