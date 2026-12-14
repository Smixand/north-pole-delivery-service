const minCeiled = Math.ceil(100000);
const maxFloored = Math.floor(999999);
const name = document.getElementById("navn")
const adr = document.getElementById("adr")
const brev = document.getElementById("brev")

function send(){
    if(name.value.trim() && adr.value.trim() && brev.value.trim( )) {
        let sporingkode = Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
        alert("Ditt brev har blitt registrert, pakkens nummer er "+sporingkode);
    }
    else{
        alert("fyll ut alle inputene")
}}

function track(){
    alert("Test")
}