public class Cashier
{
    private readonly int n;
    private readonly int discount;
    private readonly Dictionary<int, int> price = new(); // product id -> unit price
    private int count = 0; // customers served so far

    public Cashier(int n, int discount, int[] products, int[] prices)
    {
        this.n = n;
        this.discount = discount;
        for (int i = 0; i < products.Length; i++) price[products[i]] = prices[i];
    }

    public double GetBill(int[] product, int[] amount)
    {
        count++;
        long bill = 0;
        for (int i = 0; i < product.Length; i++) bill += (long)price[product[i]] * amount[i];
        if (count % n == 0) return bill * (100 - discount) / 100.0; // every n-th customer
        return bill;
    }
}
