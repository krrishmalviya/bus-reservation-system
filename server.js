const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/busReservation");

const buses = [

{
    id: 1,
    name: "Raj Travels",
    from: "Indore",
    to: "Bhopal",
    type: "AC Sleeper",
    time: "09:00 PM",
    price: 500,
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=1200"
},

{
    id: 2,
    name: "City Express",
    from: "Delhi",
    to: "Jaipur",
    type: "Non AC",
    time: "07:30 AM",
    price: 700,
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200"
},

{
    id: 3,
    name: "Night Rider",
    from: "Mumbai",
    to: "Pune",
    type: "Luxury Volvo",
    time: "10:00 PM",
    price: 1200,
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200"
}

];

const UserSchema = new mongoose.Schema({

    name: String,
    email: String,
    password: String

});

const BookingSchema = new mongoose.Schema({

    passenger: String,
    bus: String,
    type: String,
    from: String,
    to: String,
    seat: String,
    time: String,
    price: String

});

const User = mongoose.model("User", UserSchema);
const Booking = mongoose.model("Booking", BookingSchema);

app.get("/", (req, res) => {

    res.send(`

    <html>

    <head>

    <title>Bus Reservation System</title>

    <link rel="stylesheet" href="/style.css">

    </head>

    <body class="homepage">

    <div class="navbar">

    <h1>Bus Reservation System</h1>

    </div>

    <div class="container">

    <div class="card">

    <h1>Book Your Journey</h1>

    <p>Safe and Smart Bus Ticket Booking</p>

    <br>

    <a href="/register">Register</a>

    <br><br>

    <a href="/login">Login</a>

    <br><br>

    <a href="/buses">View Buses</a>

    <br><br>

    <a href="/history">My Bookings</a>

    </div>

    </div>

    </body>

    </html>

    `);

});

app.get("/register", (req, res) => {

    res.send(`

    <html>

    <head>

    <title>Register</title>

    <link rel="stylesheet" href="/style.css">

    </head>

    <body>

    <div class="navbar">

    <h1>User Registration</h1>

    </div>

    <div class="container">

    <div class="card">

    <form action="/register" method="POST">

    <input type="text" name="name" placeholder="Enter Name" required>

    <br><br>

    <input type="email" name="email" placeholder="Enter Email" required>

    <br><br>

    <input type="password" name="password" placeholder="Enter Password" required>

    <br><br>

    <button type="submit">Register</button>

    </form>

    </div>

    </div>

    </body>

    </html>

    `);

});

app.post("/register", async (req, res) => {

    const newUser = new User(req.body);

    await newUser.save();

    res.send("User Registered Successfully");

});

app.get("/login", (req, res) => {

    res.send(`

    <html>

    <head>

    <title>Login</title>

    <link rel="stylesheet" href="/style.css">

    </head>

    <body>

    <div class="navbar">

    <h1>User Login</h1>

    </div>

    <div class="container">

    <div class="card">

    <form action="/login" method="POST">

    <input type="email" name="email" placeholder="Enter Email" required>

    <br><br>

    <input type="password" name="password" placeholder="Enter Password" required>

    <br><br>

    <button type="submit">Login</button>

    </form>

    </div>

    </div>

    </body>

    </html>

    `);

});

app.post("/login", async (req, res) => {

    const user = await User.findOne(req.body);

    if(user){

        res.redirect("/buses");

    } else {

        res.send("Invalid Email or Password");

    }

});

app.get("/buses", (req, res) => {

    let data = "";

    buses.forEach((bus, index) => {

        data += `

        <div class="bus-card">

        <img src="${bus.image}">

        <h2>${bus.name}</h2>

        <p>${bus.from} To ${bus.to}</p>

        <p>${bus.type}</p>

        <p>Departure: ${bus.time}</p>

        <p>Price: ₹${bus.price}</p>

        <div class="available-box">

        20 Seats Available

        </div>

        <a href="/booking/${index}">

        <button>Book Now</button>

        </a>

        </div>

        `;

    });

    res.send(`

    <html>

    <head>

    <title>Available Buses</title>

    <link rel="stylesheet" href="/style.css">

    </head>

    <body>

    <div class="navbar">

    <h1>Available Buses</h1>

    </div>

    <div style="padding:20px;text-align:center;">

    ${data}

    </div>

    </body>

    </html>

    `);

});

app.get("/booking/:id", (req, res) => {

    const bus = buses[req.params.id];

    res.send(`

    <html>

    <head>

    <title>Seat Booking</title>

    <link rel="stylesheet" href="/style.css">

    </head>

    <body>

    <div class="navbar">

    <h1>${bus.name}</h1>

    </div>

    <div class="container">

    <div class="card">

    <img src="${bus.image}" style="width:100%;height:200px;border-radius:10px;object-fit:cover;">

    <br><br>

    <h2>${bus.type}</h2>

    <p>${bus.from} To ${bus.to}</p>

    <p>Departure: ${bus.time}</p>

    <p>Price: ₹${bus.price}</p>

    <div class="available-box">

    Live Seat Layout

    </div>

    <div class="seat-layout">

    <div class="seat">A1</div>
    <div class="seat">A2</div>
    <div class="seat booked">A3</div>
    <div class="seat">A4</div>

    <br>

    <div class="seat">B1</div>
    <div class="seat">B2</div>
    <div class="seat booked">B3</div>
    <div class="seat">B4</div>

    <br>

    <div class="seat">C1</div>
    <div class="seat">C2</div>
    <div class="seat">C3</div>
    <div class="seat booked">C4</div>

    </div>

    <br>

    <form action="/booking" method="POST">

    <input type="hidden" name="bus" value="${bus.name}">
    <input type="hidden" name="type" value="${bus.type}">
    <input type="hidden" name="from" value="${bus.from}">
    <input type="hidden" name="to" value="${bus.to}">
    <input type="hidden" name="time" value="${bus.time}">
    <input type="hidden" name="price" value="${bus.price}">

    <input type="text" name="passenger" placeholder="Passenger Name" required>

    <br><br>

    <select name="seat" required>

    <option value="">Select Seat</option>

    <option>A1</option>
    <option>A2</option>
    <option>A4</option>
    <option>B1</option>
    <option>B2</option>
    <option>B4</option>
    <option>C1</option>
    <option>C2</option>
    <option>C3</option>

    </select>

    <br><br>

    <button type="submit">

    Confirm Booking

    </button>

    </form>

    </div>

    </div>

    </body>

    </html>

    `);

});

app.post("/booking", async (req, res) => {

    const booking = new Booking(req.body);

    await booking.save();

    res.send(`

    <html>

    <head>

    <title>Ticket Confirmed</title>

    <link rel="stylesheet" href="/style.css">

    </head>

    <body>

    <div class="navbar">

    <h1>Booking Confirmed</h1>

    </div>

    <div class="container">

    <div class="card">

    <h2>Ticket Successfully Booked</h2>

    <br>

    <p>Name: ${req.body.passenger}</p>

    <p>Bus: ${req.body.bus}</p>

    <p>Type: ${req.body.type}</p>

    <p>Route: ${req.body.from} To ${req.body.to}</p>

    <p>Seat: ${req.body.seat}</p>

    <p>Time: ${req.body.time}</p>

    <p>Fare: ₹${req.body.price}</p>

    <br>

    <button onclick="window.print()">

    Download Ticket

    </button>

    <br><br>

    <a href="/history">View Booking History</a>

    </div>

    </div>

    </body>

    </html>

    `);

});

app.get("/history", async (req, res) => {

    const bookings = await Booking.find();

    let data = "";

    bookings.forEach((b) => {

        data += `

        <div class="bus-card">

        <h2>${b.passenger}</h2>

        <p>${b.bus}</p>

        <p>${b.type}</p>

        <p>${b.from} To ${b.to}</p>

        <p>Seat: ${b.seat}</p>

        <p>Time: ${b.time}</p>

        <p>Fare: ₹${b.price}</p>

        <form action="/cancel/${b._id}" method="POST">

        <button>

        Cancel Booking

        </button>

        </form>

        </div>

        `;

    });

    res.send(`

    <html>

    <head>

    <title>Booking History</title>

    <link rel="stylesheet" href="/style.css">

    </head>

    <body>

    <div class="navbar">

    <h1>My Bookings</h1>

    </div>

    <div style="padding:20px;text-align:center;">

    ${data}

    </div>

    </body>

    </html>

    `);

});

app.post("/cancel/:id", async (req, res) => {

    await Booking.findByIdAndDelete(req.params.id);

    res.redirect("/history");

});

app.listen(3000, () => {

    console.log("Server Started");

});