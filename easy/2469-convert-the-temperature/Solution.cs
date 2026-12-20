public class Solution
{
    public double[] ConvertTemperature(double celsius)
    {
        // Kelvin shifts the zero point; Fahrenheit also rescales the degree (1.8x).
        return new[] { celsius + 273.15, celsius * 1.80 + 32.00 };
    }
}
