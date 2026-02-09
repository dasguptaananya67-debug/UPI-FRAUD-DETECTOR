document.getElementById("fraudForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const upiId = document.getElementById("upiId").value;
    const amount = document.getElementById("amount").value;
    const result = document.getElementById("result");

    // Simple fraud logic (demo purpose)
    if (amount > 50000 || !upiId.includes("@")) {
        result.style.color = "red";
        result.innerText = "⚠️ High Risk: Possible Fraud Detected!";
    } else {
        result.style.color = "green";
        result.innerText = "✅ Low Risk: Transaction Looks Safe.";
    }
});