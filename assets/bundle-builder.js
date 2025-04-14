//Code used for open popup
const popupOpen = document.querySelector('.builder-tag .popup-main-wrapper');

if (popupOpen) {
    const togglePopup = (action) => popupOpen.classList[action]('active');

    document.querySelector('.builder-tag.top-bundle .info-icons')?.addEventListener('click', () => togglePopup('add'));
    document.querySelector('.builder-tag.top-bundle .close-popup-button')?.addEventListener('click', () => togglePopup('remove'));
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

setInterval(() => {
    const totalCount = document.querySelector('.bundle-table');
    const messageElement = document.querySelector('.discount_message_shows');
    let messageShowset = document.querySelectorAll('.discount-show-message-set');
    const topbarMessage = document.querySelector('.top-bundle .page-layout');
    const countDisplay = document.querySelector('.top-bundle .page-layout .total-count-top-bar');
  
    if (totalCount && messageElement && messageShowset && topbarMessage) {

      const currentCount = parseInt(totalCount.getAttribute('data-count-total'));
      
      topbarMessage.setAttribute('data-current-count', currentCount);
    if (countDisplay) {
      countDisplay.textContent = `${currentCount}`;
    }

    const firstSet = document.querySelector('.first-set');
    if (firstSet) {
      if (currentCount >= 1) {
        firstSet.classList.add('hidden');
      } else if (currentCount === 0) {
        firstSet.classList.remove('hidden');
      }
    }

      previousCount = currentCount;
  
      let message = '';
      let topMessage = '';
      let messageSet = '';
  
      if (currentCount >= 7) {
        message = `<span class="discount-color-set line-set">You’re at the maximum discount of 40% off.</span>`;
        topMessage = `<span class="Highlighted-text">You’re at the maximum discount of 40% off.</span>`;
        messageSet = `<span>Quantity Discount: 40% Off</span>`;
      } else if (currentCount >= 5) {
        message = `<span class="discount-color-set">You get 30% off.</span> <span class="discount-color line-set">Add ${7 - currentCount} items to save 40%.</span>`;
        topMessage = `<span class="Highlighted-text">You get 30% off. Add ${7 - currentCount} items to save 40%.</span>`;
        messageSet = `<span>You get 30% off.</span>`;
      } else if (currentCount >= 3) {
        message = `<span class="discount-color-set">You get 20% off.</span> <span class="discount-color line-set">Add ${7 - currentCount} items to save 40%.</span>`;
        topMessage = `<span class="Highlighted-text">You get 20% off. Add ${7 - currentCount} items to save 40%.</span>`;
        messageSet = `<span>You get 20% off.</span>`;
      } else if (currentCount > 0 && currentCount < 3) {
        message = `<span class="discount-color-set">Add ${3 - currentCount} items for 20% OFF.</span> <span class="discount-color line-set">Add more for up to 40%.</span>`;
        topMessage = `<span class="Highlighted-text">Add ${3 - currentCount} items for 20% OFF. Add more for up to 40%.</span>`;
      } else if (currentCount === 0) {
        message = `<span class="discount-color-set">Add 3 items for 20% OFF.</span> <span class="discount-color line-set">Add more for up to 40%.</span>`;
        topMessage = `<span class="Highlighted-text">Add 3 items for 20% OFF. Add more for up to 40%.</span>`;
      }
  
      messageElement.innerHTML = message;
      countDisplay.innerHTML = topMessage;
      if (messageShowset.length > 0) {
            messageShowset.forEach(el => {
                el.innerHTML = messageSet;
            });
        }
    }
  }, 500);