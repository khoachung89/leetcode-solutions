public class Solution
{
    public char FindKthBit(int n, int k)
    {
        // S_n = S_{n-1} + "1" + reverse(invert(S_{n-1})), length 2^n - 1
        bool flip = false;
        while (n > 1)
        {
            int mid = 1 << (n - 1);
            if (k == mid) return flip ? '0' : '1';
            if (k > mid)
            {
                k = (1 << n) - k; // mirror into the left half
                flip = !flip;
            }
            n--;
        }
        return flip ? '1' : '0'; // S_1 = "0"
    }
}
