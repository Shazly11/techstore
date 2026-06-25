const mainImage = document.getElementById("mainImage");
const thumbnails = document.querySelectorAll(".thumb");

thumbnails.forEach(image => {

    image.addEventListener("click", () => {

        mainImage.style.opacity = "0";

        setTimeout(() => {

            mainImage.src = image.src;

            mainImage.style.opacity = "1";

        },150);

        thumbnails.forEach(img=>{
            img.classList.remove("active");
        });

        image.classList.add("active");

    });

});