public class Solution
{
    public int MinimizedStringLength(string s)
    {
        // every repeat of a character can be deleted, one copy of each always stays
        return new HashSet<char>(s).Count;
    }
}
