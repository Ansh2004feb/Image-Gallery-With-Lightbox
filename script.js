let currentIndex = 0;
const images = [];

$('.gallery-image').each(function(index) {
    images.push($(this).attr('src'));
    $(this).on('click', function() {
        currentIndex = index;
        openLightbox(images[currentIndex]);
    });
});

function openLightbox(src) {
    $('#lightbox-img').attr('src', src);
    $('#lightbox').fadeIn();
}

$('.close').on('click', function() {
    $('#lightbox').fadeOut();
});

function changeImage(direction) {
    currentIndex += direction;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    } else if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    $('#lightbox-img').attr('src', images[currentIndex]);
}

// Close lightbox when clicking outside the image
$('#lightbox').on('click', function(e) {
    if (e.target !== this) return; // Only close if the background is clicked
    $(this).fadeOut();
});
