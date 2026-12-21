
var FUEHRER = {
  1: {
    frage: "Wie wird aus einem Bestand eine Gleichung?",  
    dauer: "rund 2 Stunden",
    orte: "Differentialgleichung",
    faden: "In einem Teich schwimmen Forellen, Wasser fliesst zu und ab. Was wird aus den Fischen? In Etappe [[aktion:1]] sagen Sie den Verlauf voraus und rechnen ihn Stunde für Stunde nach. Das Ergebnis überrascht. In Etappe [[zugang:2]] fassen Sie das System in einem Wirkungsdiagramm zusammen und erklären damit, warum der Bestand zuerst sinkt und dann wieder steigt. In Etappe [[beweis:3]] machen Sie die Zeitschritte immer kleiner, und aus Ihrer Rechnung wird eine Differentialgleichung. In Etappe [[fach:4]] sehen Sie genauer hin: Was ist eine Differentialgleichung, und was für eine ist es?",
    etappen: [
      { f: "aktion", ziel: "den Verlauf eines Bestands vorhersagen, Zufluss und Abfluss beziffern und Schritt für Schritt simulieren.", satz: "Sie sagen den Verlauf eines Bestands voraus und rechnen ihn Stunde für Stunde nach.", video: "https://youtu.be/POMpiZ91uI8", auftrag: true },
      { f: "zugang", ziel: "ein System als Wirkungsdiagramm darstellen und damit seinen Verlauf erklären.", satz: "Sie stellen das System als Wirkungsdiagramm dar und erklären damit den Verlauf.", video: "https://youtu.be/VPJLCVRERHw" },
      { f: "beweis", ziel: "den Übergang von der Simulation zur Differentialgleichung begründen und selbst eine aufstellen.", satz: "Sie machen die Zeitschritte immer kleiner, erhalten eine Differentialgleichung und stellen selbst eine auf.", video: "https://youtu.be/EjLjw4Rekjw", auftrag: true },
      { f: "fach", ziel: "erklären, was eine Differentialgleichung ist, und ihren Steckbrief bestimmen: Ordnung, explizit, Art, homogen.", satz: "Sie klären den Begriff und beschreiben Differentialgleichungen mit einem Steckbrief.", video: "https://youtu.be/9KlsGjJxyG8" },
    ],
    mit: ["<b>Prozent, Anteil, Dichte</b>", "Eine Tabellenkalkulation", "Ableitung <span class='grau'>· Aufwärmen: Ableiten</span>"],
    neu: ["<b>Wirkungsdiagramm</b>", "<b>Steckbrief</b>: Ordnung, explizit, linear, homogen"],
    weiter: "In Hütte 1 wählen Sie ein eigenes System, zeichnen sein Wirkungsdiagramm und stellen seine Gleichung auf.",
  },
};
