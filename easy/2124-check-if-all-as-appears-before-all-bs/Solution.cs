public class Solution
{
    public bool CheckString(string s)
    {
        // Valid exactly when no 'a' comes right after a 'b'.
        return !s.Contains("ba");
    }
}
