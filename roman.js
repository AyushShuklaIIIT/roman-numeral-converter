
const button = document.getElementById("convert-btn");
const output = document.getElementById("output");

const fetch = () => document.getElementById("number").value;

const letters = ["M", "D", "C", "L", "X", "V", "I"];
const numbers = [1000, 500, 100, 50, 10, 5, 1];

const separateNumber = number => {
    let quantity = [];
    let i = 0;
    while (number > 0) {
        quantity.push(Math.floor(number / numbers[i]));
        quantity.push(0);
        number %= numbers[i];
        i += 2;
    }
    return quantity;
}

const convertRoman = () => {
    let converted = "";
    const number = fetch();
    console.log(number);
    if (number > 3999) {
        output.textContent = "Please enter a number less than or equal to 3999";
        output.classList.add("error");
        return;
    }

    else if (number == "") {
        output.textContent = "Please enter a valid number";
        output.classList.add("error");
        return;
    }

    else if (number < 1) {
        output.textContent = "Please enter a number greater than or equal to 1";
        output.classList.add("error");
        return;
    }

    else {
        const arr = separateNumber(number);
        for (let index = 0; index < arr.length; index+=2) {
            if (arr[index] == 4) {
                converted += letters[index] + letters[index - 1];
            }
            else if(arr[index] < 4) {
                converted += letters[index].repeat(arr[index]);
            }
            else if(arr[index] == 5) {
                converted += letters[index - 1];
            }
            else if(arr[index] == 9) {
                converted += letters[index] + letters[index - 2];
            }
            else {
                converted += letters[index - 1] + letters[index].repeat(arr[index] - 5);
            }
        }
        output.textContent = converted;
        output.classList.add("no-error");
        output.classList.remove("error");
    }
    
}

button.onclick = convertRoman;

