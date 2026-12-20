public class Solution
{
    public long KMirror(int k, int n)
    {
        var digits = new int[64];
        bool IsBaseKPalindrome(long v)
        {
            int len = 0;
            while (v > 0) { digits[len++] = (int)(v % k); v /= k; }
            for (int i = 0, j = len - 1; i < j; i++, j--)
                if (digits[i] != digits[j]) return false;
            return true;
        }

        long total = 0;
        int found = 0;
        for (int length = 1; ; length++)
        {
            // Every decimal palindrome of this length, in increasing order, comes from its left half.
            int half = (length + 1) / 2;
            long lo = 1;
            for (int i = 1; i < half; i++) lo *= 10;
            long hi = lo * 10;
            for (long left = lo; left < hi; left++)
            {
                long rest = length % 2 == 1 ? left / 10 : left; // odd length: the middle digit is not mirrored
                long v = left;
                while (rest > 0) { v = v * 10 + rest % 10; rest /= 10; }
                if (IsBaseKPalindrome(v))
                {
                    total += v;
                    if (++found == n) return total;
                }
            }
        }
    }
}
