public class Solution
{
    public string RestoreString(string s, int[] indices)
    {
        var output = new char[s.Length];
        for (int k = 0; k < s.Length; k++) output[indices[k]] = s[k]; // the character goes straight to its target slot
        return new string(output);
    }
}
