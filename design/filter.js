/* filter.js – hängt die SVG-Filter einmal zentral an die Seite.
   SVG-Filter müssen im selben Dokument stehen (Safari lädt keine externen #-Filter).
   Nutzung in CSS: filter: url(#typeInk) | url(#inkLineT) | url(#inkStamp) | url(#pencilK) */
(function () {
  if (document.getElementById("vs-filter")) return;
  var svg =
    '<svg id="vs-filter" aria-hidden="true" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden">' +
    // Schreibmaschinen-Farbband
    '<filter id="typeInk" x="-4%" y="-20%" width="108%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="2" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="0.9" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="9" result="g"/><feColorMatrix in="g" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -5 0 0 0 4.3" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>' +
    // Tinten-Linie (L3a)
    '<filter id="inkLineT" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.04 0.5" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="7" result="g"/><feColorMatrix in="g" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -5 0 0 0 3.6" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>' +
    // Stempel
    '<filter id="inkStamp" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed="4" result="s"/><feColorMatrix in="s" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -10 0 0 0 5.6" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>' +
    // Bleistift (aus SchriftKit)
    '<filter id="pencilK" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="5" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.8" numOctaves="1" seed="11" result="g"/><feColorMatrix in="g" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -4 0 0 0 2.9" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>' +
    "</svg>";
  function insert() { document.body.insertAdjacentHTML("afterbegin", svg); }
  if (document.body) insert();
  else document.addEventListener("DOMContentLoaded", insert);
})();
