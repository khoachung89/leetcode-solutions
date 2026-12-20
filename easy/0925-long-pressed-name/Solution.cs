public class Solution
{
    public bool IsLongPressedName(string name, string typed)
    {
        int i = 0; // next character of name to match
        for (int j = 0; j < typed.Length; j++)
        {
            if (i < name.Length && name[i] == typed[j]) i++;
            else if (j == 0 || typed[j] != typed[j - 1]) return false;
        }
        return i == name.Length;
    }
}
