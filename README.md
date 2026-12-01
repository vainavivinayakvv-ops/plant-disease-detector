# LeafLens — Plant Health AI Website

This is a responsive GitHub Pages website for a Class XII AI project. It includes an image upload interface and Teachable Machine image-classification integration.

## 1. Connect your trained model

1. Open your project in Google Teachable Machine.
2. Select **Export Model** → **Upload my model**.
3. Copy the shareable model URL. It looks like:
   `https://teachablemachine.withgoogle.com/models/XXXXXXXXX/`
4. Open `script.js`.
5. Replace `https://teachablemachine.withgoogle.com/models/PASTE_YOUR_MODEL_ID_HERE/` with your exact model URL. Keep the quotation marks.
6. Save the file.

The website automatically reads the class names from your model metadata, so you do not need to type your two class names into the page.

## 2. Preview on your computer

Open `index.html` in a modern browser while connected to the internet. The TensorFlow.js and Teachable Machine libraries are loaded from a CDN.

## 3. Publish using GitHub Pages

1. Sign in to GitHub and create a **new public repository** (for example, `plant-health-ai`).
2. Upload `index.html`, `style.css`, and `script.js` to the repository's main/root folder.
3. Open **Settings** → **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for GitHub Pages to publish. Your website address will look like:
   `https://YOUR-USERNAME.github.io/plant-health-ai/`

## Before submitting

- Replace the model URL with your actual exported model URL.
- Test at least one image from each class.
- Confirm the website link opens in an incognito/private browser.
- Take screenshots of the homepage, upload screen, and actual prediction results.
- Add your own name, class/section and school details if your teacher requires them.

## Important limitations

- The website needs an internet connection to load the AI libraries and hosted model.
- Predictions are only as reliable as the model and training images. They are not professional plant diagnoses.
- GitHub Pages hosts static websites; it does not build an Android APK. The APK requirement in the school brief is a separate task.
