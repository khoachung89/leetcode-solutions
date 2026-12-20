/**
 * @param {string} date
 * @return {string}
 */
var reformatDate = function (date) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const [day, month, year] = date.split(" ");
  const d = parseInt(day.slice(0, -2), 10); // drop the ordinal suffix
  const m = months.indexOf(month) + 1;
  const pad = (x) => String(x).padStart(2, "0");
  return `${year}-${pad(m)}-${pad(d)}`;
};

module.exports = { reformatDate };
