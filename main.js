var text ="the best school in the world";
var result = text.search(/school/);
document.getElementById("result2").innerHTML = result;

var text ="the best school in the world";
var result = text.replace(/school/ , "university");
document.getElementById("result2").innerHTML = result;

var text ="abcdef";
var regex = new RegExp("abc");
document.getElementById("result4").innerHTML = regex.test(regex);

var text = "the best school in the world";
var regex = /school/g;
document.getElementById("result5").innerHTML = text.match(regex);

var text = "the best school in the world";
var regex = /i/g;
document.getElementById("result6").innerHTML = text.match(regex);

var text = "the best school in the world";
var regex = /[abc]/g;
document.getElementById("result7").innerHTML = text.match(regex);

var text = "the best school in the world";
var regex = /[0-9]/g;
document.getElementById("result8").innerHTML = text.match(regex);

var text = "the best school in the world";
var regex = /[top|best|school]/g;
document.getElementById("result9").innerHTML = text.match(regex);

var text = "100 percent";
var regex = /\d/g;
document.getElementById("result10").innerHTML = text.match(regex);  

var text = "the best school in the world";
var regex = /\s/g;
document.getElementById("result11").innerHTML = text.match(regex);

 var text = "the best school in the world";
var regex = /\w/g;
document.getElementById("result12").innerHTML = text.match(regex);

var text = "the best school in the world";
var regex = /e+/g;
document.getElementById("result13").innerHTML = text.match(regex);

var text = "hi hi hi";
var regex = /hi?/g;
document.getElementById("result14").innerHTML = text.match(regex);

//  / 0{3}g -----------e gjen shkronjen qe shfaqet tre her resht 
// /o{3,5}g -----------3 deri ne 5 her 
// /end$/g ---------- gjeje cat ne fund te stringut
// /start^/g ---------gjeje cat ne fillim te stringut


