const rootElement = document.getElementById("root");

//1
const task1Container = document.createElement("div");
task1Container.style.display = "flex";
task1Container.style.gap = "12px";
const button1 = document.createElement("button");
button1.classList.add("button1");
button1.textContent = "Show Text";
button1.addEventListener("click", () => {
  const textElement = document.getElementById("text-after-click");
  if (textElement) {
    task1Container.removeChild(textElement);
  } else {
    const p = document.createElement("p");
    p.setAttribute("id", "text-after-click");
    p.textContent = "This is the text after click!";
    task1Container.append(p);
  }
});
task1Container.append(button1);
rootElement.append(task1Container);

//2
const task2Container = document.createElement("div");
task2Container.style.display = "flex";
task2Container.style.gap = "12px";
const button2 = document.createElement("button");
button2.classList.add("button2");
button2.textContent = "Show Box";
const box = document.createElement("div");
task2Container.append(button2);
task2Container.append(box);
box.classList.add("box1");
button2.addEventListener("click", () => {
  const isHidden = box.classList.toggle("hidden");
  button2.textContent = isHidden ? "Show box" : "Hide box";
});
rootElement.append(task2Container);

//3
const task3Container = document.createElement("div");
task3Container.style.display = "flex";
task3Container.style.gap = "12px";
task3Container.style.marginLeft = "32px";
const box1 = document.createElement("div");
task3Container.append(box1);
box1.classList.add("box1");
box1.addEventListener("click", () => {
  box1.classList.add("spin");

  setTimeout(() => {
    box1.classList.remove("spin");
  }, 1000);
});
rootElement.append(task3Container);

//4
const task4Container = document.createElement("div");
task4Container.style.display = "flex";
task4Container.style.gap = "12px";
task4Container.style.margin = "32px";
const label = document.createElement("label");
label.textContent = "Input: ";
task4Container.append(label);
const input = document.createElement("input");
input.type = "text";
input.placeholder = "Type your text here...";
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    inputValueP.textContent = input.value;
    input.value = "";
  }
});
task4Container.append(input);
const inputValueP = document.createElement("p");
task4Container.append(inputValueP);
rootElement.append(task4Container);

//5
const task5Container = document.createElement("div");
task5Container.style.display = "flex";
task5Container.style.gap = "12px";
task5Container.style.margin = "32px";
const label2 = document.createElement("label");
label2.textContent = "Input: ";
task5Container.append(label2);
const input2 = document.createElement("input");
input2.type = "text";
input2.placeholder = "Type your text here...";
input2.addEventListener("click", (event) => {
  input2ValueP.textContent = input2.value;
  input2.value = "";
});
task5Container.append(input2);
const input2ValueP = document.createElement("p");
task5Container.append(input2ValueP);
rootElement.append(task5Container);

//6
const task6Container = document.createElement("div");
task6Container.style.display = "flex";
task6Container.style.flexDirection = "column";
task6Container.style.gap = "8px";
task6Container.style.margin = "32px";
const label3 = document.createElement("label");
label3.textContent = "Radio buttons: ";
task6Container.append(label3);

const options = ["Apple", "Banana", "Cherry"];
const radioContainer = document.createElement("div");
radioContainer.style.display = "flex";
radioContainer.style.gap = "12px";

options.forEach((option) => {
  const radioLabel = document.createElement("label");
  radioLabel.style.display = "flex";
  radioLabel.style.alignItems = "center";
  radioLabel.style.gap = "4px";

  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "fruits";
  radio.value = option;

  radioLabel.append(radio, document.createTextNode(option));
  radioContainer.append(radioLabel);
});

task6Container.append(radioContainer);

const input3ValueP = document.createElement("p");
input3ValueP.textContent = "Nincs kiválasztva semmi!";
task6Container.append(input3ValueP);

radioContainer.addEventListener("change", (event) => {
  if (event.target.name === "fruits") {
    input3ValueP.textContent = `Kiválasztva: ${event.target.value}`;
  }
});

rootElement.append(task6Container);

//7
const task7 = document.createElement("div");
task7.style.display = "flex";
task7.style.gap = "12px";
task7.style.margin = "32px";

const liveInput = document.createElement("input");
liveInput.type = "text";
liveInput.placeholder = "gépelj valamit....";
const out7 = document.createElement("p");
out7.textContent = "0 karakter";

liveInput.addEventListener("input", () => {
  out7.textContent = `${liveInput.value.length} karakter...`;
});

task7.append(liveInput, out7);
rootElement.append(task7);

//8
const task8 = document.createElement("div");
task8.style.display = "flex";
task8.style.gap = "12px";
task8.style.margin = "32px";

const focusInput = document.createElement("input");
focusInput.type = "text";
focusInput.placeholder = "Fókuszra zöld keret!";
Object.assign(focusInput.style, {
  outline: "none",
  padding: "6px 10px",
  border: "2px solid #aaa",
  borderRadius: "8px",
});

focusInput.addEventListener("focus", () => {
  focusInput.style.borderColor = "#2a9d8f";
});

focusInput.addEventListener("blur", () => {
  focusInput.style.borderColor = "#aaa";
});

task8.append(focusInput);
rootElement.append(task8);

//9
const task9 = document.createElement("div");
task9.style.display = "flex";
task9.style.gap = "12px";
task9.style.margin = "32px";

const hoverBox = document.createElement("div");
Object.assign(hoverBox.style, {
  width: "100px",
  height: "100px",
  background: "#ffd166",
  borderRadius: "8px",
});

const out9 = document.createElement("p");
out9.textContent = "Vidd fölé az eget!";

hoverBox.addEventListener("mouseenter", () => {
  hoverBox.style.opacity = "0.7";
  out9.textContent = "Egér a dobozon!";
});

hoverBox.addEventListener("mouseleave", () => {
  hoverBox.style.opacity = "1";
  out9.textContent = "Egér elhagyta a dobozt!";
});

task9.append(hoverBox, out9);
rootElement.append(task9);

//10
const task10 = document.createElement("div");
task10.style.display = "flex";
task10.style.gap = "12px";
task10.style.margin = "32px";

const rightClickArea = document.createElement("div");
rightClickArea.textContent = "Jobb klikk ide!";
Object.assign(rightClickArea.style, {
  padding: "12px 16px",
  border: "1px solid #bbb",
  borderRadius: "8px",
});
const out10 = document.createElement("p");

rightClickArea.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  out10.textContent = "Saját context művelet: jobb klikk észlelve";
});

task10.append(rightClickArea, out10);
rootElement.append(task10);

//11
const task11 = document.createElement("div");
task11.style.display = "flex";
task11.style.gap = "12px";
task11.style.margin = "32px";

const doubleClickArea = document.createElement("div");
Object.assign(doubleClickArea.style, {
  width: "100px",
  height: "60px",
  background: "#ccc",
  borderRadius: "8px",
  display: "inline-block",
});
const out11 = document.createElement("p");
out11.textContent = "Dupla katt a dobozra";

doubleClickArea.addEventListener("dblclick", () => {
  doubleClickArea.style.background =
    doubleClickArea.style.background === "rgb(204, 204, 204)"
      ? "#90ee90"
      : "#ccc";
  out11.textContent = "Dupla katt érzékelve!";
});

task11.append(doubleClickArea, out11);
rootElement.append(task11);

//12
const task12 = document.createElement("div");
task12.style.display = "flex";
task12.style.gap = "12px";
task12.style.margin = "32px";

const clipInput = document.createElement("input");
clipInput.type = "text";
clipInput.placeholder = "Másolj / Vágj / Illessz be";
const out12 = document.createElement("p");

clipInput.addEventListener("copy", () => {
  out12.textContent = "Másolás történt";
});

clipInput.addEventListener("cut", () => {
  out12.textContent = "Vágás történt";
});

clipInput.addEventListener("paste", () => {
  out12.textContent = "illesztés történt";
});

task12.append(clipInput, out12);
rootElement.append(task12);

//13
const task13 = document.createElement("div");
task13.style.display = "flex";
task13.style.gap = "12px";
task13.style.margin = "32px";

const slider = document.createElement("input");
slider.type = "range";
slider.min = "0";
slider.max = "100";
slider.value = "50";

const out13 = document.createElement("p");
out13.textContent = "Érték: 50 (görgess a változtatáshoz)";

slider.addEventListener("input", () => {
  out13.textContent = `Érték: ${slider.value}`;
});

slider.addEventListener("change", () => {
  out13.textContent = `Véglegesítve: ${slider.value}`;
});

task13.append(slider, out13);
rootElement.append(task13);

//14
const task14 = document.createElement("div");
task14.style.display = "flex";
task14.style.gap = "12px";
task14.style.margin = "32px";

const fileInput = document.createElement("input");
fileInput.type = "file";
fileInput.accept = "image/*";
const imgPrev = document.createElement("img");
Object.assign(imgPrev.style, {
  width: "100px",
  height: "100px",
  objectFit: "cover",
  borderRadius: "8px",
  border: "1px solid #ccc",
});

const out14 = document.createElement("p");
out14.textContent = "Nincs fájl kiválasztva!";

fileInput.addEventListener("change", () => {
  const f = fileInput.files?.[0];
  if (!f) {
    out14.textContent = "Nincs fájl kiválasztva!";
    imgPrev.src = "";
    return;
  }
  out14.textContent = `Fájl: ${f.name} (${Math.round(f.size / 1024)}KB)`;
  if (f.type.startsWith("image/")) {
    imgPrev.src = URL.createObjectURL(f);
  }
});

task14.append(fileInput, out14);
rootElement.append(task14);

//15
const task15 = document.createElement("div");
task15.style.display = "flex";
task15.style.gap = "12px";
task15.style.margin = "32px";

const dropFiles = document.createElement("div");
Object.assign(dropFiles.style, {
  width: "100px",
  height: "100px",
  display: "flex",
  alignItems: "center",
  borderRadius: "8px",
  border: "2px dashed #888",
});

dropFiles.textContent = "Húzd ide a fájlokat";
const out15 = document.createElement("p");

["dragover", "drop"].forEach((ev) =>
  dropFiles.addEventListener(ev, (e) => e.preventDefault())
);
dropFiles.addEventListener("drop", (e) => {
  const files = Array.from(e.dataTransfer.files || []);
  out15.textContent = files.length
    ? `Fájlok: ${files.map((f) => f.name).join(", ")}`
    : "Nincs fájl.";
});

task15.append(fileInput, out15);
rootElement.append(task15);
