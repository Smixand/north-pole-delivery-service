const minCeiled = Math.ceil(100000);
const maxFloored = Math.floor(999999);
const name = document.getElementById("navn")
const adr = document.getElementById("adr")
const brev = document.getElementById("brev")
const tracknuminput = document.getElementById("packnum")

const giftTest={
    tracknum: 270109,
    namedel: "Smiksa",
    adrdel: "zmaj jovina 1"
}

function send(){
    if(name.value.trim() && adr.value.trim() && brev.value.trim( )) {
        let sporingkode = Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
        alert("Ditt brev har blitt registrert, pakkens nummer er "+sporingkode);
    }
    else{
        alert("Fyll ut alle inputene")
}}

function track(){
    alert("Ingenting er skrevet i inputen")  
}