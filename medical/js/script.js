
// ==================================
// FUNDRAISING AMOUNT CONFIGURATION
// ==================================

// Change these values whenever you receive donations.

const fundraisingTarget = 3500000;

const collectedAmount = 30000;
       




// ==================================
// UPDATE FUNDRAISING DISPLAY
// ==================================

function updateFundraising() {

    const amountElement =
        document.getElementById("collectedAmount");

    const progressBar =
        document.getElementById("progressBar");

    const percentageElement =
        document.getElementById("progressPercentage");

    const targetElement =
        document.getElementById("targetAmount");


    // Calculate percentage
    const percentage =
        fundraisingTarget > 0
            ? (collectedAmount / fundraisingTarget) * 100
            : 0;

    const displayPercentage = Math.min(percentage, 100);


    // Indian currency format
    const formatAmount = (amount) => {
        return "₹" + amount.toLocaleString("en-IN");
    };


    // Update collected amount
    amountElement.textContent =
        formatAmount(collectedAmount);


    // Update target amount
    targetElement.textContent =
        "Goal: " + formatAmount(fundraisingTarget);


    // Update progress bar
    progressBar.style.width =
        displayPercentage + "%";


    // Update percentage
    percentageElement.textContent =
        percentage.toFixed(1) + "% Completed";

}


// Run when page loads
updateFundraising();
