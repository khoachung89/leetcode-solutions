public class Solution
{
    public string FindDifferentBinaryString(string[] nums)
    {
        // Cantor's diagonal: differ from the i-th string at position i
        var chars = new char[nums.Length];
        for (int i = 0; i < nums.Length; i++) chars[i] = nums[i][i] == '0' ? '1' : '0';
        return new string(chars);
    }
}
