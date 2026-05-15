function myFuc() {
    let now = new Date()
    let date = now.toLocaleString()
    document.getElementById("datetime")
    .innerHTML = date;
    
}
myFuc()
setInterval(myFuc, 1000)

