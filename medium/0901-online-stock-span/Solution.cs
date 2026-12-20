public class StockSpanner
{
    // (price, span), prices strictly decreasing from bottom to top
    private readonly Stack<(int price, int span)> stack = new Stack<(int price, int span)>();

    public StockSpanner() { }

    public int Next(int price)
    {
        int span = 1;
        while (stack.Count > 0 && stack.Peek().price <= price)
            span += stack.Pop().span; // absorb the days that price covered
        stack.Push((price, span));
        return span;
    }
}
