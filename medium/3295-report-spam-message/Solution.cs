public class Solution
{
    public bool ReportSpam(string[] message, string[] bannedWords)
    {
        var banned = new HashSet<string>(bannedWords);
        int hits = 0;
        foreach (var w in message)
        {
            if (banned.Contains(w) && ++hits == 2) return true;
        }
        return false;
    }
}
