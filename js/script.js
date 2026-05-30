document.querySelectorAll('a[href="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    e.preventDefault();
    alert('This feature is coming soon.');
  });
});

document.querySelectorAll('form').forEach(f=>{
  f.addEventListener('submit',e=>{
    e.preventDefault();
    alert('Demo only — connect to Steam login, database, and RCON later.');
  });
});



// SHOP -> MUTATION -> DISCORD TICKET PREVIEW FLOW
(function () {
  const params = new URLSearchParams(window.location.search);
  const selectedDino = document.getElementById("selectedDino");
  const selectedPrice = document.getElementById("selectedPrice");
  const dinoType = document.getElementById("dinoType");
  const playerName = document.getElementById("playerName");
  const tierSelect = document.getElementById("mutationTier");
  const limitText = document.getElementById("mutationLimitText");
  const mutationButtons = document.querySelectorAll(".mutation-choice");
  const selectedList = document.getElementById("selectedMutationsList");
  const copyButton = document.getElementById("copyRedeemRequest");

  if (!selectedDino || !selectedList || !mutationButtons.length) return;

  const dino = params.get("dino");
  const price = params.get("price");

  if (dino) selectedDino.value = dino;
  if (price && selectedPrice) selectedPrice.value = price;

  const carnivores = ["Albertosaurus","Allosaurus","Carnotaurus","Ceratosaurus","Deinosuchus","Dilophosaurus","Herrerasaurus","Omniraptor","Pteranodon","Tyrannosaurus","Troodon"];
  const herbivores = ["Diabloceratops","Dryosaurus","Hypsilophodon","Pachycephalosaurus","Stegosaurus","Tenontosaurus"];
  const omnivores = ["Beipiaosaurus","Gallimimus"];

  if (dinoType && dino) {
    if (carnivores.includes(dino)) dinoType.value = "Carnivore";
    if (herbivores.includes(dino)) dinoType.value = "Herbivore";
    if (omnivores.includes(dino)) dinoType.value = "Omnivore";
  }

  const selected = new Set();

  function getLimit() {
    return tierSelect ? parseInt(tierSelect.value, 10) || 4 : 4;
  }

  function updateLimitText() {
    if (limitText) {
      limitText.textContent = `Maximum Mutations: ${getLimit()}`;
    }
  }

  function renderSelected() {
    selectedList.innerHTML = "";

    if (selected.size === 0) {
      const li = document.createElement("li");
      li.textContent = "No mutations selected yet.";
      selectedList.appendChild(li);
      return;
    }

    [...selected].forEach((mutation) => {
      const li = document.createElement("li");
      li.textContent = mutation;
      selectedList.appendChild(li);
    });
  }

  mutationButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const mutation = button.dataset.mutation;
      const isSelected = selected.has(mutation);

      if (isSelected) {
        selected.delete(mutation);
        button.classList.remove("selected");
      } else {
        if (selected.size >= getLimit()) {
          alert(`This dino can only have ${getLimit()} mutations.`);
          return;
        }

        selected.add(mutation);
        button.classList.add("selected");
      }

      renderSelected();
    });
  });

  if (tierSelect) {
    tierSelect.addEventListener("change", () => {
      updateLimitText();

      while (selected.size > getLimit()) {
        const last = [...selected].pop();
        selected.delete(last);

        mutationButtons.forEach((button) => {
          if (button.dataset.mutation === last) {
            button.classList.remove("selected");
          }
        });
      }

      renderSelected();
    });
  }

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const request = [
        "PROJECT APEX DINO REDEEM REQUEST",
        "--------------------------------",
        `Player/Discord: ${playerName?.value || "Not provided"}`,
        `Dino: ${selectedDino.value || "Not selected"}`,
        `Type: ${dinoType?.value || "Not selected"}`,
        `Mutation Tier: ${tierSelect?.options[tierSelect.selectedIndex]?.text || "Standard Dino"}`,
        `Price: ${selectedPrice?.value || "Not listed"}`,
        "",
        "Requested Mutations:",
        selected.size ? [...selected].map((m) => `- ${m}`).join("\n") : "- None selected",
        "",
        "Note: Please review and confirm this redeem request."
      ].join("\n");

      try {
        await navigator.clipboard.writeText(request);
        copyButton.textContent = "Copied!";
        setTimeout(() => copyButton.textContent = "Copy Redeem Request", 1800);
      } catch (error) {
        alert(request);
      }
    });
  }

  updateLimitText();
  renderSelected();
})();

// RPS PREVIEW GAME
(function(){
  const buttons = document.querySelectorAll(".rps-btn");
  const playerPick = document.getElementById("playerPick");
  const housePick = document.getElementById("housePick");
  const result = document.getElementById("rpsResult");
  const bet = document.getElementById("rpsBet");

  if(!buttons.length || !playerPick || !housePick || !result) return;

  const icons = {
    Rock: "🪨",
    Paper: "📄",
    Scissors: "✂️"
  };

  function outcome(player, house){
    if(player === house) return "Tie — bet returned.";
    if(
      (player === "Rock" && house === "Scissors") ||
      (player === "Paper" && house === "Rock") ||
      (player === "Scissors" && house === "Paper")
    ){
      return `You win ${bet.value || "your bet"} Terratokens!`;
    }
    return `House wins — you lose ${bet.value || "your bet"} Terratokens.`;
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const player = button.dataset.choice;
      const choices = ["Rock", "Paper", "Scissors"];
      const house = choices[Math.floor(Math.random() * choices.length)];

      playerPick.textContent = icons[player];
      housePick.textContent = icons[house];
      result.textContent = outcome(player, house);
    });
  });
})();
