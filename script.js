const MODEL_URL = "./";

let model = null;
let selectedImage = null;

const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const uploadPrompt = document.getElementById("uploadPrompt");
const predictBtn = document.getElementById("predictBtn");
const resetBtn = document.getElementById("resetBtn");
const statusEl = document.getElementById("status");

async function loadModel() {
  try {
    statusEl.textContent = "Loading AI model...";

    model = await tmImage.load(
      MODEL_URL + "model.json",
      MODEL_URL + "metadata.json"
    );

    statusEl.textContent = "AI model loaded successfully!";
  } catch (error) {
    console.error(error);
    statusEl.textContent =
      "Model loading failed. Please check model files.";
  }
}

imageInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file || !file.type.startsWith("image/")) return;

  const reader = new FileReader();

  reader.onload = () => {
    preview.src = reader.result;
    preview.style.display = "block";
    uploadPrompt.style.display = "none";
    selectedImage = preview;
    predictBtn.disabled = false;
    document.getElementById("resultEmpty").hidden = false;
    document.getElementById("resultContent").hidden = true;
    statusEl.textContent = model
      ? "Image ready for analysis."
      : "Loading model...";
  };

  reader.readAsDataURL(file);
});

predictBtn.addEventListener("click", async () => {
  if (!selectedImage || !model) {
    statusEl.textContent = "AI model is not ready yet.";
    return;
  }

  try {
    predictBtn.disabled = true;
    statusEl.textContent = "Analysing image...";

    const predictions = await model.predict(selectedImage);
    predictions.sort((a, b) => b.probability - a.probability);

    const top = predictions[0];
    const percent = (top.probability * 100).toFixed(1);

    document.getElementById("resultEmpty").hidden = true;
    document.getElementById("resultContent").hidden = false;
    document.getElementById("topLabel").textContent = top.className;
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

    statusEl.textContent = "Prediction complete!";
  } catch (error) {
    console.error(error);
    statusEl.textContent = "Prediction failed. Please try another image.";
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

  statusEl.textContent = model
    ? "AI model loaded. Upload an image."
    : "Loading model...";
});

loadModel();
