const minCeiled = Math.ceil(100000);
const maxFloored = Math.floor(999999);
const name = document.getElementById("navn")
const adr = document.getElementById("adr")
const brev = document.getElementById("brev")
const tracknuminput = document.getElementById("packnum")
const packageinfo = document.getElementById("packageinfo")
const trackname = document.getElementById("trackname")
const trackadr = document.getElementById("trackadr")
const tracknum = document.getElementById("tracknum")
const when1 = document.getElementById("when")

let now = new Date()

let date = now.toLocaleDateString("no-NO");
let time = now.toLocaleTimeString("no-NO", {
    hour: "2-digit",
    minute: "2-digit"
});

let orders = JSON.parse(localStorage.getItem("orders")) || [];

function send(){
    if(name.value.trim() && adr.value.trim() && brev.value.trim( )) {
        let sporingkode = Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
        alert("Ditt brev har blitt registrert, pakkens nummer er "+sporingkode);
        let order = {
            tracknum: sporingkode,
            namedel: name.value.trim(),
            adrdel: adr.value.trim(),
        };
        orders.push(order);
        localStorage.setItem("orders", JSON.stringify(orders));
        name.value = ""
        adr.value = ""
        brev.value = ""
    }
    else{
        alert("Fyll ut alle inputene")
}}

function track(){
    let len = orders.length;
    for (let n = 0; n < len; n++ )
        if (orders[n].tracknum==tracknuminput.value.trim()){
            console.log("TEST");
            packageinfo.style.display = "block";
            trackname.innerText = orders[n].namedel;
            trackadr.innerText = orders[n].adrdel;
            tracknum.innerText = orders[n].tracknum;
            when1.innerText = date + " " + time
            return;
        } 
    
}
