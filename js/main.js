const showMoreButton = document.querySelector('.more-button')

if (showMoreButton) {
    showMoreButton.addEventListener('click', (e) => {
        e.currentTarget.classList.toggle('active')
        e.currentTarget.previousElementSibling.classList.toggle('show')
    })
}

const dropdownItems = document.querySelectorAll('.dropdown-item')

if (dropdownItems.length > 0) {
    dropdownItems.forEach(el => {
        const drop = el.querySelector('.dropdown-open')
        const head = el.querySelector('.dropdown-info')

        head.addEventListener('click', ()=> {
            el.classList.toggle('active')

            if (el.classList.contains('active')) {
                drop.style.height = drop.scrollHeight + 150 + 'px'
            } else {
                drop.style.height = '0px'
            }
        })
    })
}

const videoModal = document.querySelector('#video-modal')
const videoItem = videoModal.querySelector('#video-item')
const modalClose = document.querySelectorAll('.modal-close')
const videos = document.querySelectorAll('.js-video-show')

if (videos.length > 0) {
    videos.forEach(el => {
        el.addEventListener('click', (e) => {
            const dataSrc = e.currentTarget.dataset.video

            videoItem.src = dataSrc
            videoModal.classList.add('active')
        })
    })

    videoModal.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-wrapper')) {
            e.currentTarget.classList.remove('active')
            videoItem.src = ''
        }
    })

    modalClose.forEach(btn=>{
        btn.addEventListener('click', (e) => {
            e.currentTarget.closest('.modal-wrapper').classList.remove('active')
            videoItem.src = ''
        })
    })
}


//Маска
const phoneInputs = document.querySelectorAll('input[data-tel-input]');

function getInputNumbersValue(input) {
    return input.value.replace(/\D/g, '');
}

function onPhonePaste(e) {
    let input = e.target,
        inputNumbersValue = getInputNumbersValue(input);
    let pasted = e.clipboardData || window.clipboardData;
    if (pasted) {
        let pastedText = pasted.getData('Text');
        if (/\D/g.test(pastedText)) {
            input.value = inputNumbersValue;
            return;
        }
    }
}

function onPhoneInput(e) {
    let input = e.target,
        inputNumbersValue = getInputNumbersValue(input),
        selectionStart = input.selectionStart,
        formattedInputValue = "";

    if (!inputNumbersValue) {
        return input.value = "";
    }

    if (input.value.length != selectionStart) {
        if (e.data && /\D/g.test(e.data)) {
            input.value = inputNumbersValue;
        }
        return;
    }

    if (["7", "8", "9"].indexOf(inputNumbersValue[0]) > -1) {
        if (inputNumbersValue[0] == "9") inputNumbersValue = "7" + inputNumbersValue;
        let firstSymbols = (inputNumbersValue[0] == "8") ? "8" : "+7";
        formattedInputValue = input.value = firstSymbols + " ";
        if (inputNumbersValue.length > 1) {
            formattedInputValue += '(' + inputNumbersValue.substring(1, 4);
        }
        if (inputNumbersValue.length >= 5) {
            formattedInputValue += ') ' + inputNumbersValue.substring(4, 7);
        }
        if (inputNumbersValue.length >= 8) {
            formattedInputValue += '-' + inputNumbersValue.substring(7, 9);
        }
        if (inputNumbersValue.length >= 10) {
            formattedInputValue += '-' + inputNumbersValue.substring(9, 11);
        }
    } else {
        formattedInputValue = '+' + inputNumbersValue.substring(0, 16);
    }
    input.value = formattedInputValue;
}

function onPhoneKeyDown(e) {
    let inputValue = e.target.value.replace(/\D/g, '');
    if (e.keyCode == 8 && inputValue.length == 1) {
        e.target.value = "";
    }
}

for (let phoneInput of phoneInputs) {
    phoneInput.addEventListener('keydown', onPhoneKeyDown);
    phoneInput.addEventListener('input', onPhoneInput, false);
    phoneInput.addEventListener('paste', onPhonePaste, false);
}