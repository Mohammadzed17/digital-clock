function clock(){
    const now = new Date();
    let hours = now.getHours();
    const meridium = hours >=12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    hours = hours.toString().padStart(2,0)
    let min = now.getMinutes().toString().padStart(2,0);
    let sec = now.getSeconds().toString().padStart(2,0);

    let time = `${hours}:${min}:${sec} ${meridium}`;

    document.getElementById("clock").textContent = time;
}

clock();
setInterval(clock,1000);