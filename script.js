// IMPORTANT: Replace this URL with your own Teachable Machine model URL.
const MODEL_URL = "https://teachablemachine.withgoogle.com/models/PASTE_YOUR_MODEL_ID_HERE/";

let model = null;
let selectedImage = null;

const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const uploadPrompt = document.getElementById("uploadPrompt");
const predictBtn = document.getElementById("predictBtn");
const resetBtn = document.getElementById("resetBtn");
const statusEl = document.getElementById("status");

async function loadModel() {
  if (MODEL_URL.includes("PASTE_YOUR_MODEL_ID_HERE")) {
    statusEl.textContent = "Add your Teachable Machine model URL in script.js to activate the detector.";
    return;
  }
  try {
    statusEl.textContent = "Loading AI model…";
    model = await tmImage.load(MODEL_URL + "model.json", MODEL_URL + "metadata.json");
    statusEl.textContent = "AI model loaded. Upload an image to begin.";
  } catch (error) {
    console.error(error);
    statusEl.textContent = "Could not load the model. Check the model URL and internet connection.";
  }
}

imageInput.addEventListener("change", (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    statusEl.textContent = "Please choose an image file.";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    preview.src = reader.result;
    preview.style.display = "block";
    uploadPrompt.style.display = "none";
    selectedImage = preview;
    predictBtn.disabled = false;
    document.getElementById("resultEmpty").hidden = false;
    document.getElementById("resultContent").hidden = true;
    statusEl.textContent = model ? "Image ready. Select Analyse image." : "Image ready. The model still needs to be connected.";
  };
  reader.readAsDataURL(file);
});

predictBtn.addEventListener("click", async () => {
  if (!selectedImage) return;
  if (!model) {
    statusEl.textContent = "The model is not connected yet. Add your model URL in script.js.";
    return;
  }
  try {
    predictBtn.disabled = true;
    statusEl.textContent = "Analysing image…";
    const predictions = await model.predict(selectedImage);
    predictions.sort((a, b) => b.probability - a.probability);
    const top = predictions[0];
    document.getElementById("resultEmpty").hidden = true;
    document.getElementById("resultContent").hidden = false;
    document.getElementById("topLabel").textContent = top.className;
    const percent = (top.probability * 100).toFixed(1);
    document.getElementById("topConfidence").textContent = percent + "%";
    document.getElementById("topMeter").style.width = percent + "%";
    const list = document.getElementById("predictionList");
    list.innerHTML = "";
    predictions.forEach((item) => {
      const value = (item.probability * 100).toFixed(1);
      const row = document.createElement("div");
      row.className = "prediction-row";
      const name = document.createElement("span");
      name.textContent = item.className;
      const score = document.createElement("strong");
      score.textContent = value + "%";
      const track = document.createElement("div");
      track.className = "prediction-track";
      const fill = document.createElement("span");
      fill.style.width = value + "%";
      track.appendChild(fill);
      row.append(name, score, track);
      list.appendChild(row);
    });
    statusEl.textContent = "Prediction complete. Results are model estimates, not a confirmed diagnosis.";
  } catch (error) {
    console.error(error);
    statusEl.textContent = "Something went wrong while analysing the image.";
  } finally {
    predictBtn.disabled = false;
  }
});

resetBtn.addEventListener("click", () => {
  imageInput.value = "";
  preview.removeAttribute("src");
  preview.style.display = "none";
  uploadPrompt.style.display = "flex";
  selectedImage = null;
  predictBtn.disabled = true;
  document.getElementById("resultEmpty").hidden = false;
  document.getElementById("resultContent").hidden = true;
  statusEl.textContent = model ? "AI model loaded. Upload an image to begin." : "Model not connected yet.";
});

const uploadBox = document.getElementById("uploadBox");
["dragenter", "dragover"].forEach(type => uploadBox.addEventListener(type, e => {
  e.preventDefault(); uploadBox.classList.add("dragging");
}));
["dragleave", "drop"].forEach(type => uploadBox.addEventListener(type, e => {
  e.preventDefault(); uploadBox.classList.remove("dragging");
}));
uploadBox.addEventListener("drop", e => {
  const file = e.dataTransfer.files && e.dataTransfer.files[0];
  if (!file) return;
  const transfer = new DataTransfer();
  transfer.items.add(file);
  imageInput.files = transfer.files;
  imageInput.dispatchEvent(new Event("change"));
});

loadModel();
