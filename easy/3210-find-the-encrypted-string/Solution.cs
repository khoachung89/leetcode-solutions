public class Solution
{
    public string GetEncryptedString(string s, int k)
    {
        k %= s.Length; // shifting by n changes nothing
        // position i takes the character k steps further on, wrapping around: a left rotation by k
        return s.Substring(k) + s.Substring(0, k);
    }
}
