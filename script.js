async function fetchData() {
    const response = await fetch('data.csv');
    const data = await response.text();
    const rows = data.split('\n').slice(1); // Skip header row
    let totalSales = 0;

    rows.forEach(row => {
        const columns = row.split(',');
        const sales = parseFloat(columns[1]); // Assuming sales is in the second column
        if (!isNaN(sales)) {
            totalSales += sales;
        }
    });

    document.querySelector("#total-sales").textContent = totalSales.toFixed(2);
}

document.addEventListener('DOMContentLoaded', () => {
    fetchData();
});