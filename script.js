function showTime(){
    var data = new Data();
    var h = data.getHours();
    var m = data.getMinutes();
    var s = data.getSeconds();
    var session = "Am";

    if(h > 12){
        h = h - 12;
        session = "PM";
    }

    h = (h < 10) ? "0" + h : h;
    m = (m < 10) ? "0" + m : m;
    s = (s < 10) ? "0" + s : s;

    var time = + ":" + m + ":" + s + " " + session;
    document.getElementById("MyClockDisplay").innerText = time;
    setTimeout(showTime, 1000);

}

showTime();