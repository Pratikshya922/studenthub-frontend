document.getElementById("registerForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const user = {
        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        role: document.getElementById("role").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value
    };

    try {

        const response = await fetch("http://localhost:8080/api/users/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const result = await response.text();

        document.getElementById("message").innerText = result;

        if (response.ok) {
            document.getElementById("registerForm").reset();
        }

    } catch (error) {

        document.getElementById("message").innerText =
            "Server connection failed. Make sure IntelliJ application is running.";

        console.error(error);
    }
});