public class Solution
{
    public string ToHex(int num)
    {
        if (num == 0) return "0";
        const string digits = "0123456789abcdef";
        uint x = unchecked((uint)num); // 32-bit two's complement view
        var out_ = new char[8];
        int pos = 8;
        while (x != 0)
        {
            out_[--pos] = digits[(int)(x & 15)];
            x >>= 4;
        }
        return new string(out_, pos, 8 - pos);
    }
}
