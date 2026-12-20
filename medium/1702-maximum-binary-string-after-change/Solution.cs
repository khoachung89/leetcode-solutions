public class Solution
{
    public string MaximumBinaryString(string binary)
    {
        int first = binary.IndexOf('0');
        if (first == -1) return binary;
        int zeros = 0;
        foreach (char ch in binary) if (ch == '0') zeros++;
        // All zeros gather after `first`; the block of z zeros becomes z - 1 ones and one zero.
        int n = binary.Length;
        int pos = first + zeros - 1;
        return new string('1', pos) + "0" + new string('1', n - pos - 1);
    }
}
