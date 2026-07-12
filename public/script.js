// Import the functions you need from the SDKs you need

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyC53OcLwjTOFmshjGPb0NuxRcX6w6ww7YI",
//   authDomain: "housebudgettracker.firebaseapp.com",
//   projectId: "housebudgettracker",
//   storageBucket: "housebudgettracker.appspot.com",
//   messagingSenderId: "418161348339",
//   appId: "1:418161348339:web:11e75ed969c605aba6b186",
//   measurementId: "G-L7793J5Z3Y"
// };

// // Initialize Firebase
// firebase.initializeApp(firebaseConfig);
// const db = firebase.firestore();

// Add expense function
// function addExpense(expense) {
//     db.collection("expenses").add(expense)
//         .then(() => {
//             console.log("Expense added successfully!");
//             alert("Expense added successfully!");
//         })
//         .catch((error) => {
//             console.error("Error adding expense: ", error);
//             alert("Failed to add expense.");
//         });
// }

// // Event listener for the "Add Expense" button
// document.getElementById("add-expense-btn").addEventListener("click", function() {
//     const expense = {
//         name: document.getElementById("expense-name").value,
//         amount: parseFloat(document.getElementById("expense-amount").value),
//         date: new Date().toISOString()
//     };
//     addExpense(expense);
// });


//for date data


// Import the functions you need from the SDKs you need
// import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js';
// import { getFirestore, collection, addDoc, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/9.1.3/firebase-firestore.js';

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyC53OcLwjTOFmshjGPb0NuxRcX6w6ww7YI",
//   authDomain: "housebudgettracker.firebaseapp.com",
//   projectId: "housebudgettracker",
//   storageBucket: "housebudgettracker.appspot.com",
//   messagingSenderId: "418161348339",
//   appId: "1:418161348339:web:11e75ed969c605aba6b186",
//   measurementId: "G-L7793J5Z3Y"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// // Function to add expense
// async function addExpense(expense) {
//     try {
//         await addDoc(collection(db, "expenses"), expense);
//         console.log("Expense added successfully!");
//         alert("Expense added successfully!");
//     } catch (error) {
//         console.error("Error adding expense: ", error);
//         alert("Failed to add expense.");
//     }
// }

// // Event listener for the "Add Expense" button
// document.getElementById("add-expense-btn").addEventListener("click", function() {
//     const expense = {
//         name: document.getElementById("expense-name").value,
//         amount: parseFloat(document.getElementById("expense-amount").value),
//         date: new Date().toISOString()
//     };
//     addExpense(expense);
// });

// // Function to retrieve and display total expenses for a specific date
// async function getExpensesByDate(date) {
//     const formattedDate = new Date(date).toISOString().split('T')[0]; // Format date to YYYY-MM-DD
//     const q = query(collection(db, 'expenses'), where('date', '>=', formattedDate + 'T00:00:00.000Z'), where('date', '<=', formattedDate + 'T23:59:59.999Z'));

//     const querySnapshot = await getDocs(q);
//     let totalAmount = 0;

//     querySnapshot.forEach(doc => {
//         totalAmount += doc.data().amount;
//     });

//     if (totalAmount > 0) {
//         document.getElementById('expense-output').textContent = `Total spent on ${formattedDate}: $${totalAmount}`;
//     } else {
//         document.getElementById('expense-output').textContent = `No spendings on ${formattedDate}`;
//     }
// }

// // Event listener for the "Check Expenses" button
// document.getElementById("check-expense-btn").addEventListener("click", function() {
//     const selectedDate = document.getElementById("date-select").value;
//     if (selectedDate) {
//         getExpensesByDate(selectedDate);
//     } else {
//         alert("Please select a date.");
//     }
// });

//After fixing date format


//final
// import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js';
// import { getFirestore, collection, addDoc, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/9.1.3/firebase-firestore.js';

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyC53OcLwjTOFmshjGPb0NuxRcX6w6ww7YI",
//   authDomain: "housebudgettracker.firebaseapp.com",
//   projectId: "housebudgettracker",
//   storageBucket: "housebudgettracker.appspot.com",
//   messagingSenderId: "418161348339",
//   appId: "1:418161348339:web:11e75ed969c605aba6b186",
//   measurementId: "G-L7793J5Z3Y"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// // Function to add expense
// async function addExpense(expense) {
//     try {
//         await addDoc(collection(db, "expenses"), expense);
//         console.log("Expense added successfully!");
//         alert("Expense added successfully!");
//     } catch (error) {
//         console.error("Error adding expense: ", error);
//         alert("Failed to add expense.");
//     }
// }

// // Event listener for the "Add Expense" button
// document.getElementById("add-expense-btn").addEventListener("click", function() {
//     const expense = {
//         name: document.getElementById("expense-name").value,
//         amount: parseFloat(document.getElementById("expense-amount").value),
//         date: new Date().toISOString()
//     };
//     addExpense(expense);
// });

// // Function to retrieve and display total expenses for a specific date
// async function getExpensesByDate(date) {
//     // Parse the date to ensure it's in YYYY-MM-DD format
//     const selectedDate = new Date(date);
//     const formattedDate = selectedDate.toISOString().split('T')[0]; // Format date to YYYY-MM-DD

//     // Construct the query to fetch expenses for the selected date
//     const q = query(
//         collection(db, 'expenses'),
//         where('date', '>=', formattedDate + 'T00:00:00.000Z'),
//         where('date', '<=', formattedDate + 'T23:59:59.999Z')
//     );

//     // Execute the query and calculate the total amount spent
//     const querySnapshot = await getDocs(q);
//     let totalAmount = 0;

//     querySnapshot.forEach(doc => {
//         totalAmount += doc.data().amount;
//     });

//     // Display the result
//     if (totalAmount > 0) {
//         document.getElementById('expense-output').textContent = `Total spent on ${formattedDate}: $${totalAmount}`;
//     } else {
//         document.getElementById('expense-output').textContent = `No spendings on ${formattedDate}`;
//     }
// }

// // Event listener for the "Check Expenses" button
// document.getElementById("check-expense-btn").addEventListener("click", function() {
//     const selectedDate = document.getElementById("date-select").value;
//     if (selectedDate) {
//         getExpensesByDate(selectedDate);
//     } else {
//         alert("Please select a date.");
//     }
// });

//After updating features

// import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js';
// import { getFirestore, collection, addDoc, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/9.1.3/firebase-firestore.js';

// const firebaseConfig = {
//   apiKey: "AIzaSyC53OcLwjTOFmshjGPb0NuxRcX6w6ww7YI",
//   authDomain: "housebudgettracker.firebaseapp.com",
//   projectId: "housebudgettracker",
//   storageBucket: "housebudgettracker.appspot.com",
//   messagingSenderId: "418161348339",
//   appId: "1:418161348339:web:11e75ed969c605aba6b186",
//   measurementId: "G-L7793J5Z3Y"
// };

// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// async function addExpense(expense) {
//     try {
//         await addDoc(collection(db, "expenses"), expense);
//         alert("Expense added successfully!");
//         // Clear input fields after successful submission
//         document.getElementById("expense-name").value = "";
//         document.getElementById("expense-amount").value = "";
//     } catch (error) {
//         console.error("Error adding expense: ", error);
//         alert("Failed to add expense.");
//     }
// }

// document.getElementById("add-expense-btn").addEventListener("click", function() {
//     const expenseName = document.getElementById("expense-name").value;
//     const expenseAmount = document.getElementById("expense-amount").value;

//     if (!expenseName) {
//         alert("Please enter an expense name.");
//         return;
//     }

//     if (!expenseAmount) {
//         alert("Please enter an amount.");
//         return;
//     }

//     const expense = {
//         name: expenseName,
//         amount: parseFloat(expenseAmount),
//         date: new Date().toISOString()
//     };
//     addExpense(expense);
// });

// document.getElementById("check-expense-btn").addEventListener("click", function() {
//     const selectedDate = document.getElementById("date-select").value;
//     if (selectedDate) {
//         getExpensesByDate(selectedDate);
//     } else {
//         alert("Please select a date.");
//     }
// });

// async function getExpensesByDate(date) {
//     const selectedDate = new Date(date);
//     const formattedDate = selectedDate.toISOString().split('T')[0];

//     const q = query(
//         collection(db, 'expenses'),
//         where('date', '>=', formattedDate + 'T00:00:00.000Z'),
//         where('date', '<=', formattedDate + 'T23:59:59.999Z')
//     );

//     const querySnapshot = await getDocs(q);
//     let totalAmount = 0;

//     querySnapshot.forEach(doc => {
//         totalAmount += doc.data().amount;
//     });

//     if (totalAmount > 0) {
//         document.getElementById('expense-output').textContent = `Total spent on ${formattedDate}: $${totalAmount}`;
//     } else {
//         document.getElementById('expense-output').textContent = `No spendings on ${formattedDate}`;
//     }
// }

// // Speech recognition
// const micBtn = document.getElementById("mic-btn");
// const expenseNameInput = document.getElementById("expense-name");

// micBtn.addEventListener("click", function() {
//     const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//     const recognition = new SpeechRecognition();

//     recognition.onstart = function() {
//         console.log("Voice recognition started. Speak now...");
//     };

//     recognition.onresult = function(event) {
//         const transcript = event.results[0][0].transcript;
//         expenseNameInput.value = transcript;
//         console.log(`Recognized text: ${transcript}`);
//     };

//     recognition.onerror = function(event) {
//         console.error("Error occurred in recognition: ", event.error);
//     };

//     recognition.start();
// });


// Table feature

// import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js';
// import { getFirestore, collection, addDoc, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/9.1.3/firebase-firestore.js';

// const firebaseConfig = {
//   apiKey: "AIzaSyC53OcLwjTOFmshjGPb0NuxRcX6w6ww7YI",
//   authDomain: "housebudgettracker.firebaseapp.com",
//   projectId: "housebudgettracker",
//   storageBucket: "housebudgettracker.appspot.com",
//   messagingSenderId: "418161348339",
//   appId: "1:418161348339:web:11e75ed969c605aba6b186",
//   measurementId: "G-L7793J5Z3Y"
// };

// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// async function addExpense(expense) {
//     try {
//         await addDoc(collection(db, "expenses"), expense);
//         alert("Expense added successfully!");
//         document.getElementById("expense-name").value = "";
//         document.getElementById("expense-amount").value = "";
//     } catch (error) {
//         console.error("Error adding expense: ", error);
//         alert("Failed to add expense.");
//     }
// }

// document.getElementById("add-expense-btn").addEventListener("click", function() {
//     const expenseName = document.getElementById("expense-name").value;
//     const expenseAmount = document.getElementById("expense-amount").value;

//     if (!expenseName) {
//         alert("Please enter an expense name.");
//         return;
//     }

//     if (!expenseAmount) {
//         alert("Please enter an amount.");
//         return;
//     }

//     const expense = {
//         name: expenseName,
//         amount: parseFloat(expenseAmount),
//         date: new Date().toISOString()
//     };
//     addExpense(expense);
// });

// document.getElementById("check-expense-btn").addEventListener("click", function() {
//     const selectedDate = document.getElementById("date-select").value;
//     if (selectedDate) {
//         getExpensesByDate(selectedDate);
//     } else {
//         alert("Please select a date.");
//     }
// });

// async function getExpensesByDate(date) {
//     const selectedDate = new Date(date);
//     const formattedDate = selectedDate.toISOString().split('T')[0];

//     const q = query(
//         collection(db, 'expenses'),
//         where('date', '>=', formattedDate + 'T00:00:00.000Z'),
//         where('date', '<=', formattedDate + 'T23:59:59.999Z')
//     );

//     const querySnapshot = await getDocs(q);
//     let totalAmount = 0;
//     let tableHTML = '<table><tr><th>Expense Name</th><th>Amount (₹)</th></tr>';

//     querySnapshot.forEach(doc => {
//         const expenseData = doc.data();
//         totalAmount += expenseData.amount;
//         tableHTML += `<tr><td>${expenseData.name}</td><td>₹${expenseData.amount.toFixed(2)}</td></tr>`;
//     });

//     tableHTML += `<tr><th>Total</th><th>₹${totalAmount.toFixed(2)}</th></tr></table>`;
//     document.getElementById('expense-table').innerHTML = tableHTML;

//     if (totalAmount === 0) {
//         document.getElementById('expense-output').textContent = `No spendings on ${formattedDate}`;
//     } else {
//         document.getElementById('expense-output').textContent = `Expenses for ${formattedDate}`;
//     }
// }

// // Speech recognition
// const micBtn = document.getElementById("mic-btn");
// const expenseNameInput = document.getElementById("expense-name");

// micBtn.addEventListener("click", function() {
//     const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//     const recognition = new SpeechRecognition();

//     recognition.onstart = function() {
//         console.log("Voice recognition started. Speak now...");
//     };

//     recognition.onresult = function(event) {
//         const transcript = event.results[0][0].transcript;
//         expenseNameInput.value = transcript;
//         console.log(`Recognized text: ${transcript}`);
//     };

//     recognition.onerror = function(event) {
//         console.error("Error occurred in recognition: ", event.error);
//     };

//     recognition.start();
// });
// after adding authentication
//Almost final
import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js';
import { getFirestore, collection, addDoc, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/9.1.3/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyC53OcLwjTOFmshjGPb0NuxRcX6w6ww7YI",
  authDomain: "housebudgettracker.firebaseapp.com",
  projectId: "housebudgettracker",
  storageBucket: "housebudgettracker.appspot.com",
  messagingSenderId: "418161348339",
  appId: "1:418161348339:web:11e75ed969c605aba6b186",
  measurementId: "G-L7793J5Z3Y"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const hardcodedUsername = "kumari"; 
const hardcodedPassword = "dorababu";

document.getElementById("login-btn").addEventListener("click", function() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === hardcodedUsername && password === hardcodedPassword) {
        document.getElementById("login-section").style.display = "none";
        document.getElementById("main-content").style.display = "block";
    } else {
        document.getElementById("login-error").style.display = "block";
    }
});

async function addExpense(expense) {
    try {
        await addDoc(collection(db, "expenses"), expense);
        alert("Expense added successfully!");
        document.getElementById("expense-name").value = "";
        document.getElementById("expense-amount").value = "";
    } catch (error) {
        console.error("Error adding expense: ", error);
        alert("Failed to add expense.");
    }
}

document.getElementById("add-expense-btn").addEventListener("click", function() {
    const expenseName = document.getElementById("expense-name").value;
    const expenseAmount = document.getElementById("expense-amount").value;

    if (!expenseName) {
        alert("Please enter an expense name.");
        return;
    }

    if (!expenseAmount) {
        alert("Please enter an amount.");
        return;
    }

    const expense = {
        name: expenseName,
        amount: parseFloat(expenseAmount),
        date: new Date().toISOString()
    };
    addExpense(expense);
});

document.getElementById("check-expense-btn").addEventListener("click", function() {
    const selectedDate = document.getElementById("date-select").value;
    if (selectedDate) {
        getExpensesByDate(selectedDate);
    } else {
        alert("Please select a date.");
    }
});

async function getExpensesByDate(date) {
    const selectedDate = new Date(date);
    const formattedDate = selectedDate.toISOString().split('T')[0];

    const q = query(
        collection(db, 'expenses'),
        where('date', '>=', formattedDate + 'T00:00:00.000Z'),
        where('date', '<=', formattedDate + 'T23:59:59.999Z')
    );

    const querySnapshot = await getDocs(q);
    let totalAmount = 0;
    let tableHTML = '<table><tr><th>Expense Name</th><th>Amount (₹)</th></tr>';

    querySnapshot.forEach(doc => {
        const expenseData = doc.data();
        totalAmount += expenseData.amount;
        tableHTML += `<tr><td>${expenseData.name}</td><td>₹${expenseData.amount.toFixed(2)}</td></tr>`;
    });

    tableHTML += `<tr><th>Total</th><th>₹${totalAmount.toFixed(2)}</th></tr></table>`;
    document.getElementById('expense-table').innerHTML = tableHTML;

    if (totalAmount === 0) {
        document.getElementById('expense-output').textContent = `No spendings on ${formattedDate}`;
    } else {
        document.getElementById('expense-output').textContent = `Expenses for ${formattedDate}`;
    }
}

// Speech recognition
const micBtn = document.getElementById("mic-btn");
const expenseNameInput = document.getElementById("expense-name");

micBtn.addEventListener("click", function() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.onstart = function() {
        console.log("Voice recognition started. Speak now...");
    };

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        expenseNameInput.value = transcript;
        console.log(`Recognized text: ${transcript}`);
    };

    recognition.onerror = function(event) {
        console.error("Error occurred in recognition: ", event.error);
    };

    recognition.start();
});
