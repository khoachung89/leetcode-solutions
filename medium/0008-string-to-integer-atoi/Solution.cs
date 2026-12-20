public class Solution
{
    public int MyAtoi(string s)
    {
        int i = 0, n = s.Length;
        while (i < n && s[i] == ' ') i++; // 1. skip leading spaces
        int sign = 1;
        if (i < n && (s[i] == '+' || s[i] == '-')) // 2. optional sign
        {
            if (s[i] == '-') sign = -1;
            i++;
        }
        int result = 0;
        while (i < n && s[i] >= '0' && s[i] <= '9') // 3. read digits
        {
            int digit = s[i] - '0';
            // 4. clamp as soon as the next digit would overflow
            if (result > (int.MaxValue - digit) / 10) return sign == 1 ? int.MaxValue : int.MinValue;
            result = result * 10 + digit;
            i++;
        }
        return sign * result;
    }
}
