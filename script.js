// 🔐 Safe to expose (frontend only)
const CLOUD_NAME = "de0fdg6de";
const UPLOAD_PRESET = "media_vault_unsigned";

// DOM elements
const fileInput = document.getElementById("fileInput");
const uploadBtn = document.getElementById("uploadBtn");
const statusText = document.getElementById("status");
const gallery = document.getElementById("gallery");

// Upload button click
uploadBtn.addEventListener("click", () => {
  const file = fileInput.files[0];

  if (!file) {
    alert("Please select a file 😊");
    return;
  }

  statusText.textContent = "Uploading to Cloudinary... ⏳";

  // Create form data
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  // 🔗 LINK TO CLOUDINARY API
  fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`, {
    method: "POST",
    body: formData
  })
    .then(res => res.json())
    .then(data => {
      statusText.textContent = "Upload successful ✅";
      showMedia(data.secure_url, data.resource_type);
    })
    .catch(() => {
      statusText.textContent = "Upload failed ❌";
    });
});

// Display uploaded media
function showMedia(url, type) {
  const card = document.createElement("div");
  card.className = "card";

  let media;
  if (type === "image") {
    media = document.createElement("img");
  } else {
    media = document.createElement("video");
    media.controls = true;
  }

  media.src = url;
  card.appendChild(media);
  gallery.prepend(card);
}
