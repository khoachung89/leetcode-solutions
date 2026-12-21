public class Solution
{
    public string[] ShortestSubstrings(string[] arr)
    {
        // how many strings of arr contain each substring (each string counted once)
        var owners = new Dictionary<string, int>();
        foreach (string w in arr)
        {
            var seen = new HashSet<string>();
            for (int i = 0; i < w.Length; i++)
                for (int j = i + 1; j <= w.Length; j++) seen.Add(w.Substring(i, j - i));
            foreach (string s in seen) owners[s] = owners.GetValueOrDefault(s) + 1;
        }
        var result = new string[arr.Length];
        for (int a = 0; a < arr.Length; a++)
        {
            string w = arr[a], best = "";
            for (int len = 1; len <= w.Length && best == ""; len++)
            {
                for (int i = 0; i + len <= w.Length; i++)
                {
                    string sub = w.Substring(i, len);
                    if (owners[sub] == 1 && (best == "" || string.CompareOrdinal(sub, best) < 0)) best = sub;
                }
            }
            result[a] = best;
        }
        return result;
    }
}
