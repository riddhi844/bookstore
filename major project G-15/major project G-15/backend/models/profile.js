const loginUser = async (req, res) => {
    // Simulate user authentication and retrieval (replace with actual DB logic)
    const { email, password } = req.body;

    // Example user data
    const user = {
        id: 1,
        name: "John Doe",
        email: email,
        profilePic: "images/profile.png",
    };

    // Fake password validation (replace with hashed password checks)
    if (password === "password123") {
        res.status(200).json({ user, token: "example-jwt-token" });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
};
