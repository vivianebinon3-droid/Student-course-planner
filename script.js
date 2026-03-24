// LOAD SAVED NAME
window.onload = function(){

let savedName = localStorage.getItem("studentName");

if(savedName){
document.getElementById("screen1").style.display="none";
document.getElementById("screen2").style.display="block";

document.getElementById("welcomeText").innerText =
"Welcome, " + savedName;

showQuote();
}

// LOAD DARK MODE
if(localStorage.getItem("darkMode") === "enabled"){
document.body.classList.add("dark");
}

}

let courses = JSON.parse(localStorage.getItem("courses")) || [];

// QUOTES
let quotes = [
"Success is the sum of small efforts repeated every day.",
"Push yourself, because no one else will do it for you.",
"Your future is created by what you do today.",
"Study while others are sleeping.",
"Believe in yourself.",
"Great things never come from comfort zones."
];

// SCREEN NAVIGATION
function startApp(){

let name = document.getElementById("studentName").value;

localStorage.setItem("studentName", name);

document.getElementById("screen1").style.display="none";
document.getElementById("screen2").style.display="block";

document.getElementById("welcomeText").innerText =
"Welcome, " + name + " (student - MKU)";

showQuote();
}



function goToCourses(){
document.getElementById("screen2").style.display="none";
document.getElementById("screen3").style.display="block";
generateCourses();
}

function goBack(){
document.getElementById("screen3").style.display="none";
document.getElementById("screen2").style.display="block";
}

// SHOW QUOTE
function showQuote(){
let random = Math.floor(Math.random()*quotes.length);
document.getElementById("quoteBox").innerText = quotes[random];
}

// ADD COURSE
function addCourse(){

let name = document.getElementById("courseName").value;
let lecturer = document.getElementById("lecturerName").value;
let day = document.getElementById("courseDay").value;

// 🔴 CONFLICT DETECTION
let conflict = courses.find(course =>
course.date.toLowerCase() === day.toLowerCase()
);

if(conflict){
alert("⚠️ Conflict! You already have a course on " + day);
return;
}

if(name === "" || lecturer === "" || day === ""){
alert("Please fill all fields");
return;
}


// ADD COURSE

let code = document.getElementById("courseCode").value;
let newCourse = {
code:code,
name:name,
lecturer:lecturer,
date:day
};

courses.push(newCourse);

localStorage.setItem("courses", JSON.stringify(courses));

generateCourses();

showTimetable();

}

// DISPLAY COURSES
function generateCourses(){

let table = document.querySelector("#courseTable tbody");
table.innerHTML="";

courses.forEach((course,index)=>{

let row = `
<tr>
<td>${course.code}</td>
<td>${course.name}</td>
<td>${course.lecturer}</td>
<td>${course.date}</td>
</tr>
`;

table.innerHTML += row;

});
}

// SEARCH
function searchCourse(){

let search = document.getElementById("searchCourse").value.toLowerCase();

let results = courses.filter(course =>
course.name.toLowerCase().includes(search)
);

let table = document.querySelector("#courseTable tbody");
table.innerHTML="";

results.forEach(course =>{

let row = `
<tr>
<td>${course.name}</td>
<td>${course.lecturer}</td>
<td>${course.date}</td>
</tr>
`;

table.innerHTML += row;

});
}

// SORT
function sortCourses(){

courses.sort((a,b)=> a.date.localeCompare(b.date));

generateCourses();
}

// PDF
function downloadPDF(){

const { jsPDF } = window.jspdf;
let doc = new jsPDF();

doc.text("Student Course Planner",20,20);

let y = 40;

courses.forEach(course=>{
doc.text(
course.name + " - " +
course.lecturer + " - " +
course.date,
20,y
);
y += 10;
});

doc.save("courses.pdf");

}

function toggleDarkMode(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
localStorage.setItem("darkMode","enabled");
}else{
localStorage.setItem("darkMode","disabled");
}

function showTimetable(){

let timetableDiv = document.getElementById("timetable");

timetableDiv.innerHTML = "";

let grouped = {};

// GROUP COURSES BY DAY
courses.forEach(course =>{

if(!grouped[course.date]){
grouped[course.date] = [];
}

grouped[course.date].push(course);

});

// DISPLAY
for(let day in grouped){

let dayBlock = `<h4>${day}</h4>`;

grouped[day].forEach(course =>{
dayBlock += `<p>${course.name} - ${course.lecturer}</p>`;
});

timetableDiv.innerHTML += dayBlock;

}
}

}

function generateSampleCourses(){

courses = [

{code:"CSC 210", name:"Data Structures & Algorithms", lecturer:"Dr. Mwangi", date:"Monday"},
{code:"CSC 220", name:"Database Systems", lecturer:"Dr. Achieng", date:"Tuesday"},
{code:"CSC 230", name:"Operating Systems", lecturer:"Dr. Otieno", date:"Wednesday"},
{code:"CSC 240", name:"Computer Networks", lecturer:"Dr. Kamau", date:"Thursday"},
{code:"CSC 250", name:"Software Engineering", lecturer:"Dr. Wanjiku", date:"Friday"}

];

localStorage.setItem("courses", JSON.stringify(courses));

generateCourses(); // display them
}