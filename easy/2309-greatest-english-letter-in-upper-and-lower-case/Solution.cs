public class Solution
{
    public string GreatestLetter(string s)
    {
        var seen = new HashSet<char>(s);
        for (char c = 'Z'; c >= 'A'; c--) // from the greatest letter down
        {
            if (seen.Contains(c) && seen.Contains(char.ToLower(c))) return c.ToString();
        }
        return "";
    }
}
