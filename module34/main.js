// function printNames(){
//     document.write("John")
//     document.write("<br>")
//     setTimeout(function(){document.write}("Ana"),3000)
//     document.write("Omer")
// }
// printNames()

// var name = ["red","blue","green","orange"]

// function ChangeColor(){
//     document.querySelector('body').style.background = color[Math.floor * (Math.random) + color.length]
// }
// var name = ["Omer","Erin","Adriatik","Aldion"]

// function ChangeNames(){
//     document.querySelector('p').innerHTML = name[Math.floor * (Math.random) + name.length]
// }

// setInterval(ChangeNames(),1000)
// setInterval(ChangeColors(),1000)

var circle = document.getElementById("circle")
var timeStart=new Date().getTime()


function showCircle(){
    circle.style.display="block";
    circle.style.top=Math.random()*500+'px'
    circle.style.left=Math.random()*900+'px'
    circle.style.backgroundColor=randomColor()
    timeStart=new Date().getTime()
}
showCircle()

circle.onclick=function(){
    circle.style.display="none";
    setTimeout(showCircle,1000)
    var timeEnd=new Date().getTime()
    var time=(timeEnd-timeStart)/1000
    showTime.innerHTML=time + 's'
}

function randomColor(){
    var s="0123456789ABCDEF";
    var color="#";
    for(i=0; i<6;i++){
        color=color+ s[Math.floor(Math.random()*16)]
    }
    return color
}

