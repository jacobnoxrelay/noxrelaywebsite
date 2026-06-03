
const t={
de:{hero:'Zuverlässige Lösungen für Unternehmen und Veranstaltungen.',it:'IT-Services',ev:'Events & DJ'},
en:{hero:'Reliable solutions for businesses and events.',it:'IT Services',ev:'Events & DJ'}
};
function setLang(l){
document.getElementById('heroText').innerText=t[l].hero;
document.getElementById('itTitle').innerText=t[l].it;
document.getElementById('eventTitle').innerText=t[l].ev;
}
