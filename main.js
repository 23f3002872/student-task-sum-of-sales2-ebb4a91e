document.addEventListener("DOMContentLoaded", () => {
    // Set the document title
    document.title = 'Sales Summary';

    // Fetch data when the button is clicked
    document.getElementById('fetch-data').addEventListener('click', fetchSalesData);
});

/**
 * Fetch sales data from a CSV file and calculate the total sales.
 */
async function fetchSalesData() {
    const errorMessageElement = document.getElementById('error-message');
    errorMessageElement.textContent = ''; // Clear previous error messages

    try {
        const response = await fetch('data.csv'); // Fetch the CSV file
        if (!response.ok) throw new Error('Network response was not ok');

        const data = await response.text(); // Get the text from the response
        const totalSales = calculateTotalSales(data); // Calculate total sales
        document.getElementById('total-sales').textContent = totalSales.toFixed(2); // Display total sales
    } catch (error) {
        errorMessageElement.textContent = `Error: ${error.message}`; // Display error message
    }
}

/**
 * Calculate the total sales from the CSV data.
 * @param {string} csvData - The CSV data as a string.
 * @returns {number} - The total sales amount.
 */
function calculateTotalSales(csvData) {
    const rows = csvData.split('\n'); // Split the CSV data into rows
    let total = 0;

    // Iterate through each row, skipping the header
    for (let i = 1; i < rows.length; i++) {
        const columns = rows[i].split(','); // Split the row into columns
        if (columns.length > 1) {
            const sales = parseFloat(columns[1]); // Assuming sales are in the second column
            if (!isNaN(sales)) {
                total += sales; // Add to total if it's a valid number
            }
        }
    }

    return total; // Return the total sales
}

### Explanation of Key Functionality:
1. **HTML Structure**: The HTML file sets up a simple layout with a title, a display area for total sales, and a button to fetch data.
2. **CSS Styling**: Basic styles are applied to enhance the visual appeal, using Bootstrap for responsive design.
3. **JavaScript Functionality**:
   - The `DOMContentLoaded` event ensures that the script runs after the DOM is fully loaded.
   - The `fetchSalesData` function fetches the CSV file, handles errors, and updates the total sales display.
   - The `calculateTotalSales` function processes the CSV data, summing the sales values.
4. **Error Handling**: Errors during the fetch operation are caught and displayed to the user.
5. **Accessibility**: The application uses semantic HTML and includes clear text for screen readers.

### Note:
- You will need to provide a `data.csv` file in the same directory as the HTML file for the application to function correctly. The CSV should have sales data in the second column for the summation to work.