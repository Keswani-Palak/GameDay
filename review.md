### Code Review: Palak Keswani

Palak, your submission shows a good understanding of how to link JavaScript logic to HTML elements. Your Currency Converter math is solid, and you’ve implemented essential search and sort features in the dashboard. However, your code lacks defensive programming—specifically regarding data types and input validation—and your Java module is missing the core analytical requirements.

**Currency Converter (Web Module)**
Your cross-currency math is correct, but there is a major data integrity risk here.

* **Global Variable Risk:** You are storing the conversion rates in a global `arr` variable. In your `calculateConversion` function, you perform math directly: `amount.value * (arr[country2] / arr[country1])`. This assumes `fetchData()` has finished before the user clicks "Fetch." If the network is slow and the user clicks early, `arr` will be empty and your app will crash.
* **The "CountryOne" Placeholder:** In your HTML, your first option is `<option value="countryOne">From</option>`. If a user doesn't change this, `arr["countryOne"]` will return `undefined`, causing the calculation to result in `NaN` (Not a Number). You should add a check to ensure valid currencies are selected before calculating.
* **API Usage:** You correctly used `Object.keys()` to populate your dropdowns, which keeps your UI dynamic. This is a great practice.

**Student Ranking Dashboard (Web Module)**
You’ve implemented the core requirements, but there are some logic inconsistencies between adding and rendering students.

* **Type Mismatch Bug:** In your `addStudent` function, you take the score directly from the input: `"score": score.value`. HTML inputs return values as **Strings**. When you later try to sort them with `b.score - a.score`, JavaScript might try to coerce them, but it’s best practice to store them as Numbers immediately: `Number(score.value)`.
* **UI Inconsistency:** When you click "Add Student," you manually append a row to the table. But when you sort or search, you use `renderTable()` which wipes the table and redraws it. You should unify this—have `addStudent` simply update the array and call `renderTable()` so the table always stays consistent with your data.
* **Search Limitation:** Your search uses `.includes(searchText)`, which is case-sensitive. If I search for "palak" but the entry is "Palak," it won't show up. Always use `.toLowerCase()` on both sides of the comparison for a better user experience.

**Weather Analysis Engine (Java Module)**
Your Java code is a good start for a file reader, but it stops short of being an "Engine."

* **Missing Analytics:** The prompt required you to find the Hottest Day and calculate the Average Temperature for a target city. You have the logic to skip bad data (like negative humidity and "MISSING" values), but you didn't implement the actual calculations.
* **The WeatherRecord Object:** You missed the requirement to parse valid lines into a custom Java Class. Instead of just printing the raw strings, you should be creating instances of a `WeatherRecord` class.
* **Hardcoded Scanner Close:** You closed the scanner with `sc.close()`, which is good practice. 
* **Naming Convention:** Your class is named `csvFile`. In Java, classes must always start with a capital letter (`CsvFile`).

**Next Steps:**
Unify your Dashboard logic so that the table is always a reflection of your `students` array. In Java, move beyond just printing the lines—create your `WeatherRecord` class and implement the logic to find the highest temperature and the city average. Finally, add `.toLowerCase()` to your JavaScript search to make it more robust.