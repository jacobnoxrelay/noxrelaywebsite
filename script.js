
const txt={
de:{
hero:'Zuverlässige Lösungen für Unternehmen und Veranstaltungen.',
it:'IT-Beratung, technischer Support, Netzwerk- und Infrastrukturlösungen.',
ev:'DJ-Service, Beschallung, Licht- und Veranstaltungstechnik.'},
en:{
hero:'Reliable solutions for businesses and events.',
it:'IT consulting, technical support, network and infrastructure solutions.',
ev:'DJ services, sound, lighting and event technology.'}
};
function setLang(l){
document.getElementById('hero-text').innerText=txt[l].hero;
document.getElementById('it-text').innerText=txt[l].it;
document.getElementById('event-text').innerText=txt[l].ev;
}
