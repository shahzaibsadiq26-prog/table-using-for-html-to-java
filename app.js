let num = prompt("Enter a number");

if (num === "" || num === null || isNaN(num)) {
    console.log("Invalid input! Please enter a valid number.");
} else {
    num = Number(num);

    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}