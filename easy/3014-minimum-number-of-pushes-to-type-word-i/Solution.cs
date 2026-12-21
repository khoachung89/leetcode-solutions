public class Solution
{
    public int MinimumPushes(string word)
    {
        // all letters are distinct: 8 keys get one letter each at cost 1, then 8 more at cost 2, ...
        int total = 0;
        for (int i = 0; i < word.Length; i++) total += i / 8 + 1;
        return total;
    }
}
