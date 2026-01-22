# Learncode
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Learn Programming | All-in-One Platform</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <!-- Navigation -->
    <header>
        <h1 class="logo">LearnCode</h1>
        <nav>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#courses">Courses</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
        </nav>
    </header>

    <!-- Home -->
    <section id="home" class="section hero">
        <h2>Learn Programming & Web Development</h2>
        <p>Master C, C++, Python, HTML, JavaScript and Web Security in one platform</p>
        <button>Start Learning</button>
    </section>

    <!-- About -->
    <section id="about" class="section">
        <h2>About This Platform</h2>
        <p>
            This website is designed to provide structured and easy-to-understand
            programming knowledge for students and beginners. It combines theory,
            examples, and practical learning in a single place.
        </p>
    </section>

    <!-- Courses -->
    <section id="courses" class="section">
        <h2>Courses Offered</h2>
        <div class="cards">
            <div class="card">C Programming</div>
            <div class="card">C++ Programming</div>
            <div class="card">Python Programming</div>
            <div class="card">HTML & JavaScript</div>
            <div class="card">Web Security (HTTPS)</div>
        </div>
    </section>

    <!-- Projects -->
    <section id="projects" class="section">
        <h2>Practice & Projects</h2>
        <ul>
            <li>Calculator using JavaScript</li>
            <li>Student Record System in C</li>
            <li>Python Mini Projects</li>
            <li>Responsive Website using HTML & CSS</li>
        </ul>
    </section>

    <!-- Contact -->
    <section id="contact" class="section">
        <h2>Contact Us</h2>
        <form>
            <input type="text" placeholder="Your Name" required>
            <input type="email" placeholder="Your Email" required>
            <textarea placeholder="Your Message"></textarea>
            <button type="submit">Send</button>
        </form>
    </section>

    <!-- Footer -->
    <footer>
        <p>© 2026 LearnCode | All Rights Reserved</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    background: #f4f6f8;
    color: #333;
}

/* Header */
header {
    background: #1f2933;
    color: white;
    padding: 15px 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

nav a {
    color: white;
    margin-left: 20px;
    text-decoration: none;
}

nav a:hover {
    text-decoration: underline;
}

/* Sections */
.section {
    padding: 60px 30px;
    text-align: center;
}

.hero {
    background: #2563eb;
    color: white;
}

.hero button {
    padding: 10px 20px;
    margin-top: 20px;
    background: white;
    color: #2563eb;
    border: none;
    cursor: pointer;
    font-weight: bold;
}

/* Cards */
.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-top: 30px;
}

.card {
    background: white;
    padding: 20px;
    border-radius: 8px;
    font-weight: bold;
}

/* Form */
form {
    max-width: 400px;
    margin: auto;
}

form input, form textarea {
    width: 100%;
    padding: 10px;
    margin: 10px 0;
}

form button {
    padding: 10px;
    width: 100%;
    background: #2563eb;
    color: white;
    border: none;
}

/* Footer */
footer {
    background: #1f2933;
    color: white;
    padding: 15px;
    text-align: center;
}
document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
});
