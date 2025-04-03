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
const headerHeight = document.querySelector('.header-wrapper').offsetHeight;

let activeComponent = null;

collectionButtons.forEach((button) => {
    button.addEventListener('click', function () {
        const buttonSet = button.getAttribute('data-title');
        if (buttonSet) {
            collectionComponents.forEach((component) => {
                if (component.getAttribute('data-collection') === buttonSet) {
                    if (activeComponent && activeComponent !== component) {
                        activeComponent.style.marginTop = '0px';
                    }
                    component.style.marginTop = '20px';
                    const componentTop = component.getBoundingClientRect().top + window.scrollY;
                    window.scrollTo({ 
                        top: componentTop - headerHeight - 50,
                        behavior: 'smooth' 
                    });
                    activeComponent = component;
                }
            });
        }
    });
});

//Bundle builder js start

// let colorSwatchinput = document.querySelectorAll('.set-normal .color_absolute input[type="radio"]');
// if(colorSwatchinput){
//     colorSwatchinput.forEach((swatch)=>{
//         swatch.addEventListener('change', () =>{
//             let swatchattribute = swatch.getAttribute('value');
//             console.log(swatchattribute);
//         });
//     });
// }


