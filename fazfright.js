"use strict"

/* Large majority was taken from Tutorial 10 Coding Challenge 4 with a few edits */
var thisDay = new Date();
var thisYear = thisDay.getFullYear();
var thisMonth = thisDay.getMonth();
var monthName = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var htmlCode = "";

/* Creates Array For Events */
var eventsArray = 
  [
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "Halloween<br>30% discount"],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "y", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "Closed for Christmas", "", "", "", "", "", "Closed for New Year"],
  ];

writeMonthlyCalander();

document.getElementById("month").innerHTML = htmlCode;

/* Creates Monthly Calander */
function writeMonthlyCalander() {
  htmlCode += "<caption><h2 id='sub'>" + monthName[thisMonth] + "</h2></caption>";
  htmlCode +=
    "<thead>" +
      "<tr>" +
        "<th>Mon</th>" +
        "<th>Tue</th>" +
        "<th>Wed</th>" +
        "<th>Thu</th>" +
        "<th>Fri</th>" +
        "<th>Sat</th>" +
        "<th>Sun</th>" +
      "</tr>" +
    "</thead>";
  htmlCode += "<tbody>";

/* Creates Calander dates */
  var calendarDay = new Date();
  calendarDay.setDate(1);
  calendarDay.setMonth(thisMonth);
  var weekDay = (calendarDay.getDay() + 6) % 7;

/* Creates Empty Spaces Before The Start Of The Month */
  htmlCode += "<tr>";
  for (var j = 0; j < weekDay; j++) {
    htmlCode += "<td class='empty'></td>";
  }
  
/* Gets The Amount Of Days In The Month */
  var totalDays = daysInMonth(thisMonth);

/* Upadtes Calander Date */
  for (var dayCount=1; dayCount<=totalDays; dayCount++) {
    calendarDay.setDate(dayCount);
    
/* Creates New Row */
    if ((calendarDay.getDay() + 6) % 7 === 0) { // If it wasn't due to this I'd have no idea how to shift to make the week start on monday https://stackoverflow.com/a/24481597/2823589 . Also learned what Modulo means!
        htmlCode += "<tr>";
    }
    
/* Tests Wether The Date is Today */
    if ((dayCount === thisDay.getDate()) && (thisMonth === thisDay.getMonth())) {
        htmlCode += "<td id='today'>" + eventsArray[thisDay.getMonth()][dayCount - 1] + "<br>" + dayCount + "</td>";
    } else {
        htmlCode += "<td>" + eventsArray[thisDay.getMonth()][dayCount] + "<br>" + dayCount + "</td>";
    }
    
/* Ends Row */
    if ((calendarDay.getDay() + 6) % 7 === 6) {
        htmlCode += "</tr>";
    }
  }
  htmlCode += "</tr></tbody>";
}

/* Creates Array For Days In Each Month */
function daysInMonth(thisMonth) {
  var dayCount = [31,28,31,30,31,30,31,31,30,31,30,31];
  if ((thisYear % 4 === 0)&&((thisYear % 100 !==0) || (thisYear % 400 === 0))) {
        dayCount[1] = 29;
  }
  return dayCount[thisMonth];
}