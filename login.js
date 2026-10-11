document.getElementById("loginForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const user = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    try {

        const response = await fetch("http://localhost:8080/api/users/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const result = await response.text();

        document.getElementById("message").innerText = result;

    } catch (error) {

        document.getElementById("message").innerText =
            "Server connection failed.";

        console.error(error);
    }
});