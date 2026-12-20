public class Solution
{
    public int NumUniqueEmails(string[] emails)
    {
        var seen = new HashSet<string>();
        foreach (var email in emails)
        {
            int at = email.IndexOf('@');
            string local = email.Substring(0, at);
            int plus = local.IndexOf('+');
            if (plus >= 0) local = local.Substring(0, plus);
            local = local.Replace(".", ""); // rules apply to the local part only
            seen.Add(local + email.Substring(at));
        }
        return seen.Count;
    }
}
