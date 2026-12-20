public class Solution
{
    public string CategorizeBox(int length, int width, int height, int mass)
    {
        // The volume can reach 10^15, so multiply in 64 bits.
        bool bulky = Math.Max(length, Math.Max(width, height)) >= 10_000
                     || (long)length * width * height >= 1_000_000_000L;
        bool heavy = mass >= 100;
        if (bulky && heavy) return "Both";
        if (bulky) return "Bulky";
        if (heavy) return "Heavy";
        return "Neither";
    }
}
