public class Solution
{
    public int CountMatches(IList<IList<string>> items, string ruleKey, string ruleValue)
    {
        int col = ruleKey == "type" ? 0 : ruleKey == "color" ? 1 : 2;
        int count = 0;
        foreach (var item in items) if (item[col] == ruleValue) count++;
        return count;
    }
}
