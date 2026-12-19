// Get the input fields
const receivedInput = document.getElementById("total-received");
const spentInput = document.getElementById("total-spent");

// Get the balance display
const balanceDisplay = document.getElementById("current-balance");

// Function to calculate balance
function updateBalance() {

    const received = Number(receivedInput.value) || 0;
    const spent = Number(spentInput.value) || 0;

    const balance = received - spent;

    balanceDisplay.textContent =
        "₹" + balance.toLocaleString("en-IN");
        updateSavingsGoal(balance)
}

// Update balance whenever the user types
receivedInput.addEventListener("input", updateBalance);

spentInput.addEventListener("input", updateBalance);

// Calculate initial balance
updateBalance();

let lastMilestone = 0;

function checkSavings() {

    // Get the current balance
    let balance = Number(
        document.getElementById("current-balance").textContent
        .replace("₹", "").replace(",", "")
    );

    // Calculate the milestone
    let milestone = Math.floor(balance / 2000);

    // Check if a new milestone is reached
    if (milestone > lastMilestone) {

        lastMilestone = milestone;

        // Show the popup
        document.getElementById("popup-title").textContent =
            "Congratulations!";

        document.getElementById("popup-message").textContent =
            "Wow! You have saved ₹" + (milestone * 2000) + "!";

        document.getElementById("popup").style.display = "block";
    }
}

checkSavings();

let tips = [
    "Save First, Spend Later!",
    "Avoid Unnecessary Spending!",
    "Track Every Rupee!",
    "Set a Savings Goal!",
    "Compare Prices Before Buying!",
    "Small Savings Make a Big Difference!"
];

let messages = [
    "Save some pocket money before spending.",
    "Think twice before buying something unnecessary.",
    "Write down your daily expenses.",
    "Decide how much money you want to save.",
    "Compare products before purchasing.",
    "Save a little money regularly."
];

function newTip() {

    let number = Math.floor(Math.random() * tips.length);

    document.getElementById("tip-title").textContent = tips[number];

    document.getElementById("tip-text").textContent = messages[number];
}

function updateSavingsGoal(balance) {

    let savingsTarget = 10000;

    let percentage = (balance / savingsTarget) * 100;

    percentage = Math.max(0, Math.min(percentage, 100));

    document.getElementById("saved-amount").textContent =
        "₹" + balance.toLocaleString("en-IN");

    document.getElementById("progress-fill").style.width =
        percentage + "%";

    document.getElementById("progress-text").textContent =
        Math.floor(percentage) + "% completed";
}
