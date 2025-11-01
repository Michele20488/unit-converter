# ⚖️ Metric/Imperial Unit Converter

A simple and responsive unit converter built entirely with **HTML, CSS, and JavaScript**. It takes a single numerical input and instantly displays its conversion across Length, Volume, and Mass in both metric and imperial units.

## ✨ Features

* **Single Input:** Enter one value to convert across all categories simultaneously.
* **Instant Conversion:** Calculates results on button click ("Convert") and also on initial page load.
* **Bi-directional Conversions:** Each category shows both `Metric -> Imperial` and `Imperial -> Metric` (e.g., Meters to Feet | Feet to Meters).
* **Three Categories:** Converts Length (Meters/Feet), Volume (Liters/Gallons), and Mass (Kilos/Pounds).
* **Clean Formatting:** All calculations are rounded to 3 decimal places using `.toFixed(3)` for a clean, readable output.

## 🛠️ Technologies Used

* **HTML5:** Semantic structure for the header, input section, and conversion blocks.
* **CSS3:** Modern styling for layout, colors, and typography (using the Inter external font).
* **JavaScript (Vanilla):** All logic for capturing input, handling the click event, performing calculations, and rendering the results to the DOM.

## 🚀 How to Run the Project

1.  **View and Use Online:**

    ```
    https://unitconverter-preview.netlify.app/
    ```
2.  **Clone the Repository:**
    ```bash
    git clone https://github.com/Michele20488/unit-converter
    ```
3.  **Open in a Browser:**
    * Open the **`index.html`** file directly in your web browser (Chrome, Firefox, etc.) to start the app.
4.  **Start Converting!**

## 💡 Development Notes

This project is a great practical exercise for reinforcing several core JavaScript concepts:

* **DOM Manipulation:** Efficiently grabbing multiple elements by their ID (`document.getElementById`) to use for input and dynamic output.
* **Event Listening:** Using `addEventListener("click", ...)` to capture user interaction and trigger the conversion.
* **Type Conversion:** Explicitly converting the input's `.value` (which is a string) to a number using `Number()`.
* **Functions & Reusability:** A central `render(value)` function is created to handle all calculations and DOM updates, keeping the code clean and DRY (Don't Repeat Yourself).
* **Number Methods:** Using the `.toFixed(3)` method to format the calculation results into user-friendly strings.
* **Template Strings:** Using `` \`...\` `` to build the complex output strings that include both the original value and the calculated conversions.

---

### Author

Michele Lombardi