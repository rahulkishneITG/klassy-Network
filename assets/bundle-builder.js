const infoIcon = document.querySelector('.builder-tag .info-icons');
const popupOpen = document.querySelector('.builder-tag .popup-main-wrapper');
const closePopup = document.querySelector('.builder-tag .close-popup-button');
const overlayPopup = document.querySelector('.modal-popup__overlay');

 if(infoIcon){
    infoIcon.addEventListener('click', function(){
        if(popupOpen){
            popupOpen.classList.add('active');
        }
    });
 }
 if(closePopup){
    closePopup.addEventListener('click', function(){
        if(popupOpen){
            popupOpen.classList.remove('active');
        }
    });
 }
 if(overlayPopup){
    overlayPopup.addEventListener('click', function(){
        if(popupOpen){
         popupOpen.classList.remove('active');
        }
    });
 }