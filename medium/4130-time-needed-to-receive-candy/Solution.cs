public class Solution
{
    public int CandyDistribution(int numAdults, int numChildren)
    {
        int adults = numAdults;
        int children = numChildren + 1; // Bob is the last child
        int time = 0;
        while (true)
        {
            // Candies left over by the adults' queue go to the children.
            int childShare = 8 + Math.Max(0, 4 - adults);
            if (children <= childShare) return time; // Bob is within reach of this bag
            int adultShare = 4 + Math.Max(0, 8 - children);
            adults -= Math.Min(adults, adultShare);
            children -= childShare;
            time += 5;
        }
    }
}
