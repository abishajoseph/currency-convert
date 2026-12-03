
const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const result = document.getElementById("result");
const rate = document.getElementById("rate");
const message = document.getElementById("message");

const convertBtn = document.getElementById("convert");
const swapBtn = document.getElementById("swap");
const resetBtn = document.getElementById("reset");

// Currency conversion function
async function convertCurrency() {

    const value = Number(amount.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    message.textContent = "";

    if (!Number.isFinite(value) || value <= 0) {
        result.textContent = "Invalid Amount";
        message.textContent = "Please enter an amount greater than zero.";
        return;
    }

    convertBtn.disabled = true;
    convertBtn.textContent = "Loading...";
    result.textContent = "Calculating...";
    rate.textContent = "Fetching exchange rates...";

    try {
        // Fetch latest exchange rates
        const response = await fetch(
            `https://open.er-api.com/v6/latest/${from}`
        );

        if (!response.ok) {
            throw new Error("Unable to connect to the API.");
        }

        const data = await response.json();

        if (data.result !== "success" || !data.rates[to]) {
            throw new Error("Exchange rate not available.");
        }

        // Get the exchange rate
        const exchangeRate = data.rates[to];

        // Calculate converted amount
        const convertedAmount = value * exchangeRate;

        // Display converted result
        result.textContent = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: to
        }).format(convertedAmount);

        rate.textContent =
            `1 ${from} = ${exchangeRate.toFixed(4)} ${to}`;

    } catch (error) {
        result.textContent = "Conversion Failed";
        rate.textContent = "";
        message.textContent = error.message;
    } finally {
        convertBtn.disabled = false;
        convertBtn.textContent = "Convert";
    }
}

// Convert button
convertBtn.addEventListener("click", convertCurrency);

// Swap currencies
swapBtn.addEventListener("click", function () {

    let temp = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    result.textContent = "—";
    rate.textContent = "Click Convert to continue.";
    message.textContent = "";
});

// Reset button
resetBtn.addEventListener("click", function () {

    amount.value = 1;
    fromCurrency.value = "USD";
    toCurrency.value = "INR";

    result.textContent = "₹ —";
    rate.textContent = "Exchange rate will appear here";
    message.textContent = "";
});
