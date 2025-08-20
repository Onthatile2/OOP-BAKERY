class Dough {
  #hydration; // private
  #gluten = 10; // start low
  #temp = 24; // room temperature

  constructor({ name, hydration, flour }) {
    this.name = name;
    this.hydration = hydration; // uses setter
    this.flour = flour;
  }

  // Encapsulation: safe access to hydration
  get hydration() {
    return this.#hydration;
  }

  set hydration(value) {
    if (value < 50 || value > 90) {
      throw new Error("Hydration must be between 50-90%");
    }
    this.#hydration = value;
  }

  // gluten is read-only
  get gluten() {
    return this.#gluten;
  }

  // Abstraction
  knead(minutes) {
    this.#gluten += minutes * 0.5;
    return `${this.name} kneaded for ${minutes} min. Gluten: ${this.#gluten.toFixed(1)}`;
  }

  rest(hours) {
    this.#temp -= hours * 0.5;
    return `${this.name} rested for ${hours} hrs. Temp: ${this.#temp}℃`;
  }

  stretch() {
    return `${this.name} stretched - elasticity improved`;
  }

  bake() {
    return `🥖 ${this.name} baked with ${this.flour} flour`;
  }
}

// PizzaDough inherits Dough
class PizzaDough extends Dough {
  stretch() {
    return super.stretch() + " Perfect for thin crust! 🍕";
  }

  bake() {
    return `🍕 ${this.name}: Thin-Crust Pizza ready`;
  }
}

// Example Sourdough (simple subclass, since you referenced it)
class Sourdough extends Dough {
  bake() {
    return `🍞 ${this.name}: Sourdough baked with care!`;
  }
}

// DOM elements
const nameInput = document.querySelector("#doughName");
const flourSelect = document.querySelector("#flourType");
const hydrationInput = document.querySelector("#hydration");
const typeSelect = document.querySelector("#doughType");
const createBtn = document.querySelector("#createBtn");
const doughContainer = document.querySelector("#doughContainer");
const bakeAllBtn = document.querySelector("#bakeAllBtn");
const logDiv = document.querySelector("#log");

const doughs = [];

// Create Dough
createBtn.addEventListener("click", () => {
  try {
    const doughData = {
      name: nameInput.value || "Unnamed Dough",
      hydration: Number(hydrationInput.value),
      flour: flourSelect.value,
    };

    let newDough;
    if (typeSelect.value === "Sourdough") {
      newDough = new Sourdough(doughData);
    } else if (typeSelect.value === "PizzaDough") {
      newDough = new PizzaDough(doughData);
    } else {
      newDough = new Dough(doughData);
    }

    doughs.push(newDough);
    renderDoughList();
  } catch (err) {
    alert(err.message);
  }
});

// Bake all doughs (polymorphism)
bakeAllBtn.addEventListener("click", () => {
  logDiv.innerHTML = "";
  doughs.forEach((d) => log(d.bake()));
});

function renderDoughList() {
  doughContainer.innerHTML = "";
  doughs.forEach((d, index) => {
    const li = document.createElement("li");
    li.textContent = `${d.name} (${d.flour}, ${d.hydration}% hydration) `;

    // Knead button
    const kneadBtn = document.createElement("button");
    kneadBtn.textContent = "Knead";
    kneadBtn.addEventListener("click", () => log(d.knead(5)));

    // Rest button
    const restBtn = document.createElement("button");
    restBtn.textContent = "Rest";
    restBtn.addEventListener("click", () => log(d.rest(2)));

    // Stretch button
    const stretchBtn = document.createElement("button");
    stretchBtn.textContent = "Stretch";
    stretchBtn.addEventListener("click", () => log(d.stretch()));

    // Bake button
    const bakeBtn = document.createElement("button");
    bakeBtn.textContent = "Bake";
    bakeBtn.addEventListener("click", () => log(d.bake()));

    li.append(kneadBtn, restBtn, stretchBtn, bakeBtn);
    doughContainer.appendChild(li);
  });
}

function log(message) {
  const p = document.createElement("p");
  p.textContent = message;
  logDiv.appendChild(p);
}