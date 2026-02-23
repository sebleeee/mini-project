document.getElementById("checkBtn").onclick = function() {

    let budget = Number(prompt("Enter your budget amount:"));
    let price = Number(prompt("Enter the item price:"));
    let savings = Number(prompt("Enter your savings (optional, enter 0 if none):"));

    let totalMoney = budget + savings;

    if (totalMoney >= price) {
        alert("You can afford this item.");
        console.log("Decision: Can buy");
    } else {
        alert("You cannot afford this item.");
        console.log("Decision: Cannot buy");
    }
};