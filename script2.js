document.querySelectorAll("nav li").forEach(item=>{

    item.addEventListener("click",()=>{

        document.querySelectorAll("nav li")
        .forEach(li=>li.classList.remove("active"));

        item.classList.add("active");

    });

});
/* Background */
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #0b0014;
  color: white;
}

/* Navbar */
.navbar {
  display: flex;
  justify-content: center;
  gap: 40px;
  padding: 20px;
  background: transparent;
}

.navbar a {
  text-decoration: none;
  color: white;
  padding: 10px 20px;
  border-radius: 25px;
  transition: 0.3s;
}

.navbar a.active,
.navbar a:hover {
  background: #ff2e63;
  box-shadow: 0 0 20px #ff2e63;
}

/* Contact Section */
.contact {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 80px;
}

/* Left Side */
.contact-left {
  width: 45%;
}

.contact-left h2 {
  margin-bottom: 10px;
}

.contact-left p {
  color: #ccc;
}

.info p {
  margin: 10px 0;
}

/* Social Icons */
.social-icons span {
  display: inline-block;
  margin-right: 10px;
  padding: 10px;
  border-radius: 50%;
  background: #1a001f;
  cursor: pointer;
  transition: 0.3s;
}

.social-icons span:hover {
  background: #ff2e63;
  box-shadow: 0 0 10px #ff2e63;
}

/* Right Side (Form Box) */
.contact-right {
  width: 40%;
  padding: 30px;
  border-radius: 15px;
  background: #120018;
  box-shadow: 0 0 30px rgba(255, 46, 99, 0.4);
}

/* Inputs */
form input,
form textarea {
  width: 100%;
  margin-bottom: 15px;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: #1a001f;
  color: white;
}

form textarea {
  height: 100px;
  resize: none;
}

/* Button */
button {
  padding: 10px 20px;
  border: none;
  border-radius: 20px;
  background: #ff2e63;
  color: white;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  box-shadow: 0 0 15px #ff2e63;
}