/**
 * @param {number} celsius
 * @return {number[]}
 */
var convertTemperature = function (celsius) {
  // Kelvin shifts the zero point; Fahrenheit also rescales the degree (1.8x).
  return [celsius + 273.15, celsius * 1.8 + 32.0];
};

module.exports = { convertTemperature };
