let currentPhoto = 0;

let photos = [
  "images/my photo.jpeg",
  "images/my photo1.jpeg",
  "images/my photo2.jpeg",
];

function changePhoto() {
  currentPhoto++;

  if (currentPhoto >= photos.length) {
    currentPhoto = 0;
  }

  document.getElementById("studentPhoto").src = photos[currentPhoto];
}
