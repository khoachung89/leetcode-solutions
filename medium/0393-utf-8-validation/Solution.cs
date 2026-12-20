public class Solution
{
    public bool ValidUtf8(int[] data)
    {
        int pending = 0; // continuation bytes still expected
        foreach (int raw in data)
        {
            int b = raw & 0xFF;
            if (pending > 0)
            {
                if (b >> 6 != 0b10) return false;
                pending--;
            }
            else if (b >> 7 == 0) pending = 0;
            else if (b >> 5 == 0b110) pending = 1;
            else if (b >> 4 == 0b1110) pending = 2;
            else if (b >> 3 == 0b11110) pending = 3;
            else return false;
        }
        return pending == 0;
    }
}
