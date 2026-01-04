let countryOne = document.querySelector("#countryOne");
let countryTwo = document.querySelector("#countryTwo");
let amount = document.querySelector("#amount");
let btn = document.querySelector("#btn");
output = document.querySelector('#output');
let arr = [];


async function fetchData() {
    let response = await fetch('Please update with your api');
    let value = await response.json();
    console.log(value)
    var currentValues = value.conversion_rates;
    console.log(currentValues);
    arr = currentValues;
    fillDetails(currentValues);
}
fetchData();

//takes the access of keys and creates option element and creates a drop-down on screen
function fillDetails(currentValues) {
    let keys = Object.keys(currentValues);
    for (let i = 0; i < keys.length; i++) {
        let option1 = document.createElement('option');
        let option2 = document.createElement('option');
        option1.innerText = keys[i];
        option2.innerText = keys[i];
        countryOne.appendChild(option1);
        countryTwo.appendChild(option2);

    }

}
function calculateConversion() {
    let country1 = countryOne.value;
    let country2 = countryTwo.value;
    console.log(country1, country2);
    calculatedValue = amount.value * (arr[country2] / arr[country1]);
    console.log(calculatedValue);

    output.innerText = `${amount.value} ${country1} = ${calculatedValue} ${country2}`
}

btn.addEventListener('click', calculateConversion);



