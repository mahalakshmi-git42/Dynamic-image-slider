// Array of image paths
const images = [
  "img1.jpg",
  "img2.jpg",
  "img3.jpg",
  "img4.jpg"
];

let index = 0;
const sliderImage = document.getElementById("slider-image");

// Show next image
function nextImage() {
  index = (index + 1) % images.length;
  changeImage();
}

// Show previous image
function prevImage() {
  index = (index - 1 + images.length) % images.length;
  changeImage();
}

// Function to change image
function changeImage() {
  sliderImage.style.opacity = 0;
  setTimeout(() => {
    sliderImage.src = images[index];
    sliderImage.style.opacity = 1;
  }, 300);
}

// Auto slide every 3 seconds
setInterval(nextImage, 3000);
