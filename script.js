const viewer = document.getElementById("viewer");

let isOpen = true;

const COLORS = {
  black: [0.02, 0.02, 0.02, 1],
  grey: [0.82, 0.82, 0.76, 1],
  white: [0.95, 0.95, 0.92, 1]
};

viewer.addEventListener("load", () => {
  console.log("Modell geladen");
  console.log("Materialien:", viewer.model.materials.map(m => m.name));
  console.log("Animationen:", viewer.availableAnimations);

  resetOriginalColors();
});

function setMaterial(keyword, color) {
  viewer.model.materials.forEach((mat) => {
    if (mat.name.toLowerCase().includes(keyword.toLowerCase())) {
      mat.pbrMetallicRoughness.setBaseColorFactor(color);
      console.log("Gefärbt:", mat.name);
    }
  });
}

function resetOriginalColors() {
  setMaterial("Exterior", [0.82, 0.82, 0.76, 1]);
  setMaterial("Doors", [0.02, 0.04, 0.05, 1]);

  setMaterial("Shelves", [0.90, 0.90, 0.84, 1]);
  setMaterial("RedBoxes", [1.0, 0.02, 0.02, 1]);
  setMaterial("BlueBoxes", [0.02, 0.25, 1.0, 1]);
  setMaterial("GreyBoxes", [0.30, 0.30, 0.30, 1]);
}

function changeColor(colorName) {
  const color = COLORS[colorName];
  if (!color || !viewer.model) return;

  // NUR AUSSENBEREICH
  setMaterial("Exterior", color);
  setMaterial("Doors", color);

  // Innen bleibt unverändert
  setMaterial("Shelves", [0.90, 0.90, 0.84, 1]);
  setMaterial("RedBoxes", [1.0, 0.02, 0.02, 1]);
  setMaterial("BlueBoxes", [0.02, 0.25, 1.0, 1]);
  setMaterial("GreyBoxes", [0.30, 0.30, 0.30, 1]);
}

function toggleDoors() {
  if (!viewer.availableAnimations || viewer.availableAnimations.length === 0) {
    alert("Keine Animation gefunden.");
    return;
  }

  viewer.animationName = viewer.availableAnimations[0];

  if (isOpen) {
    viewer.currentTime = viewer.duration;
    viewer.timeScale = -1;
    viewer.play();
    isOpen = false;
  } else {
    viewer.currentTime = 0;
    viewer.timeScale = 1;
    viewer.play();
    isOpen = true;
  }
}