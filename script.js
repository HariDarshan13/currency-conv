const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const fromFlag = document.getElementById('from-flag');
const toFlag = document.getElementById('to-flag');
const amountInput = document.getElementById('amount');
const output = document.getElementById('output');
const swapBtn = document.getElementById('swap');
const copyBtn = document.getElementById('copy-btn');
const convertBtn = document.getElementById('convert');

const currencyList = {
    "USD": "us",
    "INR": "in",
    "EUR": "eu",
    "GBP": "gb",
    "JPY": "jp",
    "AUD": "au",
    "CAD": "ca",
    "SGD": "sg",
    "CNY": "cn",
    "NZD": "nz"
};

// Populate dropdowns
for (let code in currencyList) {
    let option1 = `<option value="${code}">${code}</option>`;
    let option2 = `<option value="${code}">${code}</option>`;
    fromCurrency.innerHTML += option1;
    toCurrency.innerHTML += option2;
}

fromCurrency.value = "USD";
toCurrency.value = "INR";

// Change flag
function updateFlag(element, flagImg) {
    let countryCode = currencyList[element.value];
    flagImg.src = `https://flagcdn.com/48x36/${countryCode}.png`;
}

fromCurrency.addEventListener('change', () => updateFlag(fromCurrency, fromFlag));
toCurrency.addEventListener('change', () => updateFlag(toCurrency, toFlag));

// Swap currencies
swapBtn.addEventListener('click', () => {
    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    updateFlag(fromCurrency, fromFlag);
    updateFlag(toCurrency, toFlag);
});

// Convert currency
async function convertCurrency() {
    let amount = amountInput.value;
    if (amount <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    let from = fromCurrency.value;
    let to = toCurrency.value;

    let res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    let data = await res.json();
    let rate = data.rates[to];
    let result = (amount * rate).toFixed(2);

    output.innerText = `${amount} ${from} = ${result} ${to}`;
}

convertBtn.addEventListener('click', convertCurrency);

// Copy result
copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(output.innerText);
    alert("Copied: " + output.innerText);
});

// Initial conversion
convertCurrency();
