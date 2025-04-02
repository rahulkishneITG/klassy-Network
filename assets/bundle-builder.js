//Code used for open popup
const popupOpen = document.querySelector('.builder-tag .popup-main-wrapper');

if (popupOpen) {
    const togglePopup = (action) => popupOpen.classList[action]('active');

    document.querySelector('.builder-tag .info-icons')?.addEventListener('click', () => togglePopup('add'));
    document.querySelector('.builder-tag .close-popup-button')?.addEventListener('click', () => togglePopup('remove'));
    document.querySelector('.modal-popup__overlay')?.addEventListener('click', () => togglePopup('remove'));
}


// Code used for smooth scroll

const collectionButtons = document.querySelectorAll('.multi-collections .title-collection');
const collectionComponents = document.querySelectorAll('.multi-collections .slider-mobile-gutter');

collectionButtons.forEach((button) => {
    button.addEventListener('click', function () {
        const buttonSet = button.getAttribute('data-title');
        if (buttonSet) {
            collectionComponents.forEach((component) => {
                if (component.getAttribute('data-collection') === buttonSet) {
                    component.scrollIntoView({ behavior: 'smooth'});
                }
            });
        }
    });
});


//Bundle builder js start

