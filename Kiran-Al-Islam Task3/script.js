function convertTemp() {
    let inputValue = document.getElementById('tempInput').value;
    let unit = document.getElementById('unitSelect').value;
    let resultBox = document.getElementById('resultBox');

    // 1. Input Validation
    if (inputValue === '' || isNaN(inputValue)) {
        resultBox.innerHTML = "<p style='color: #ef4444;'>⚠️ Please enter a valid number!</p>";
        return;
    }

    let temp = parseFloat(inputValue);
    let c, f, k;

    // 2. Absolute Zero Check (Edge Case Handling)
    if (unit === 'celsius' && temp < -273.15) {
        resultBox.innerHTML = "<p style='color: #ef4444;'>❌ Error: Temp cannot be below -273.15°C.</p>";
        return;
    } else if (unit === 'fahrenheit' && temp < -459.67) {
        resultBox.innerHTML = "<p style='color: #ef4444;'>❌ Error: Temp cannot be below -459.67°F.</p>";
        return;
    } else if (unit === 'kelvin' && temp < 0) {
        resultBox.innerHTML = "<p style='color: #ef4444;'>❌ Error: Kelvin cannot be negative.</p>";
        return;
    }

    // 3. Conversion Formulas
    if (unit === 'celsius') {
        c = temp;
        f = (temp * 9/5) + 32;
        k = temp + 273.15;
    } else if (unit === 'fahrenheit') {
        c = (temp - 32) * 5/9;
        f = temp;
        k = c + 273.15;
    } else if (unit === 'kelvin') {
        k = temp;
        c = temp - 273.15;
        f = (c * 9/5) + 32;
    }

    // 4. Display Result with Emojis
    resultBox.innerHTML = `
        <p>🌡️ <strong style="color: #ec4899;">Celsius:</strong> ${c.toFixed(2)} °C</p>
        <p>🔥 <strong style="color: #f59e0b;">Fahrenheit:</strong> ${f.toFixed(2)} °F</p>
        <p>❄️ <strong style="color: #3b82f6;">Kelvin:</strong> ${k.toFixed(2)} K</p>
    `;
}
