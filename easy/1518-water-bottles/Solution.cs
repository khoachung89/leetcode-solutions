public class Solution
{
    public int NumWaterBottles(int numBottles, int numExchange)
    {
        int drunk = numBottles;
        int empty = numBottles;
        while (empty >= numExchange)
        {
            int fresh = empty / numExchange;
            drunk += fresh;
            empty = empty % numExchange + fresh;
        }
        return drunk;
    }
}
