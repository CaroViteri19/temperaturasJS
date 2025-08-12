 function convertir() {
   
    const celsiusInput = document.getElementById('celsius').value;
    const resultadosDiv = document.getElementById('resultados');
    
    if (isNaN(celsiusInput) || celsiusInput === '') {
        resultadosDiv.innerHTML = '<p>Por favor ingrese un número válido</p>';
        return;
    }
    
    const celsius = parseFloat(celsiusInput);
    
    const fahrenheit = (celsius * 9/5) + 32;
    const kelvin = celsius + 273.15;
    
    resultadosDiv.innerHTML = `
        <h3>Resultados:</h3>
        <p>${celsius}°C = ${fahrenheit.toFixed(2)}°F</p>
        <p>${celsius}°C = ${kelvin.toFixed(2)}K</p>
    `;
}