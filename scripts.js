


const convertButton = document.querySelector('.convert-button')
const currencySelect = document.querySelector('.currency-select')
const inputCurrency = document.querySelector('.input-currency')

const currencyValueToConvert = document.querySelector('.currency-value-to-convert')
const currencyValueConverted = document.querySelector('.currency-value-converted')

const currencyName = document.getElementById('currency-name')
const currencyImage = document.querySelector('.currency-image')



function convertValues() {

    const inputValue = Number(inputCurrency.value)

    const dolarToday = 5.42
    const euroToday = 6.18
    const bitcoinToday = 570000
    const poundToday = 7.30

    currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(inputValue)

    let convertedValue

    if (currencySelect.value === 'USD') {
        convertedValue = inputValue / dolarToday

        currencyName.innerHTML = 'Dólar Americano'
        currencyImage.src = './assets/EUA.png'

        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(convertedValue)
    }

    if (currencySelect.value === 'EUR') {
        convertedValue = inputValue / euroToday

        currencyName.innerHTML = 'Euro'
        currencyImage.src = './assets/Euro.png'

        currencyValueConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(convertedValue)
    }

    if (currencySelect.value === 'BTC') {
        convertedValue = inputValue / bitcoinToday

        currencyName.innerHTML = 'Bitcoin'
        currencyImage.src = './assets/Bitcoin.png'

        currencyValueConverted.innerHTML = convertedValue.toFixed(8) + ' BTC'
    }

    if (currencySelect.value === 'GBP') {
        convertedValue = inputValue / poundToday

        currencyName.innerHTML = 'Libra'
        currencyImage.src = './assets/Libra.png'

        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(convertedValue)
    }
}

convertButton.addEventListener('click', convertValues)

currencySelect.addEventListener('change', convertValues)    
