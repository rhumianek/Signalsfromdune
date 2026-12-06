const stages = [
  {
    title: "Namierz sygnał",
    text: "Antena wykryła trzy tony. Na panelu ktoś zostawił instrukcję: im więcej kresek, tym bliżej źródła.",
    choices: ["Północ  ▰▰", "Wschód  ▰▰▰▰", "Południe  ▰"],
    answer: 1,
    hint: "Szukaj kierunku z czterema kreskami."
  },
  {
    title: "Przejdź przez wydmy",
    text: "Czerw reaguje na równomierne drgania piasku. Jak przejdziesz bez zwracania jego uwagi?",
    choices: ["Biegnę równym tempem", "Maszeruję w rytm", "Idę nieregularnym krokiem"],
    answer: 2,
    hint: "Złam rytm kroków."
  },
  {
    title: "Otwórz kapsułę",
    text: "Zamek żąda trzech symboli. Na pokrywie widzisz dwa księżyce nad wydmą. Wprowadź symbole od góry do dołu.",
    choices: ["☾  ☾  △", "△  ☾  ☾", "☾  △  ☾"],
    accessible: ["Księżyc, księżyc, wydma", "Wydma, księżyc, księżyc", "Księżyc, wydma, księżyc"],
    answer: 0,
    hint: "Zacznij od obu księżyców. Wydma jest pod nimi."
  }
];

const title = document.querySelector("#title");
const label = document.querySelector("#label");
const description = document.querySelector("#description");
const choices = document.querySelector("#choices");
const feedback = document.querySelector("#feedback");
const progress = document.querySelector("#progress");

function showStage(index) {
  const stage = stages[index];
  title.textContent = stage.title;
  label.textContent = "SYGNAŁ Z ARRAKIS";
  description.textContent = stage.text;
  progress.textContent = `ETAP ${index + 1} Z ${stages.length}`;
  choices.replaceChildren();
  feedback.textContent = "";

  stage.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = choice;
    if (stage.accessible) button.setAttribute("aria-label", stage.accessible[choiceIndex]);
    button.addEventListener("click", () => {
      if (choiceIndex !== stage.answer) {
        feedback.textContent = stage.hint;
        return;
      }
      if (index + 1 < stages.length) showStage(index + 1);
      else reveal();
    });
    choices.append(button);
  });
  title.focus();
}

function reveal() {
  label.textContent = "TRANSMISJA ODSZYFROWANA";
  title.textContent = "Ewa, czas na klucz";
  description.textContent = window.ARRAKIS.miejsceKlucza;
  choices.replaceChildren();
  feedback.textContent = "Gdy go znajdziesz, otwórz skrzynkę pocztową. W środku czeka przesyłka dla Ciebie.";
  progress.textContent = "KONIEC TRANSMISJI";
  title.focus();
}

document.querySelector("#start").addEventListener("click", () => showStage(0));
