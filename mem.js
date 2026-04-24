Fancybox.bind("[data-fancybox]", {
  // Your custom options
});

document.addEventListener("DOMContentLoaded" , () => {
  let button = document.querySelector('.dark')
  let about = document.querySelector('.about')
  let header = document.querySelector('header')
  let clas = document.querySelector('.class')
  let a = document.querySelector('.linka')
  let b = document.querySelector('.linko')
  let s = document.querySelector('.social')
  let body = document.querySelector('body')
  let logo = document.querySelector('.logo')
  let gallery = document.querySelector('.gallery__title')
  let darkTheme = false;

  button.onclick = () => {
    if (!darkTheme) {
    clas.style.backgroundColor = '#FFF4D9'
    s.style.backgroundColor = '#FFF4D9'
    body.style.backgroundImage = "url('images/whitebgthorfinn.jpg')";
    header.style.backgroundImage = "url('images/image.png')";
    header.style.backgroundSize = "cover";
    header.style.backgroundPosition = 'center';
    header.style.backgroundRepeat = 'no-repeat';
    header.style.backgroundColor = '#E5D7B3'
    button.style.backgroundColor = '#C8AE7D'
    gallery.style.color = '#c0b086ff'
    button.style.color = "#E5E5E5"
    about.style.color = '#c0b086ff'
    a.style.color = '#000000ff'
    b.style.color = '#000000ff'
    s.style.color = '#c0b086ff'
    logo.src = 'images/dd.png';
    logo.style.margin = '30px';
    darkTheme = true;
  }
  
    else {
    clas.style.backgroundColor = '#1E2A38'
    s.style.backgroundColor = '#1E2A38'
    body.style.backgroundImage = "url('images/blackbgthorfinn.jpg')";
    header.style.backgroundImage = "url('images/headerbg.jpg')";
    header.style.backgroundSize = "cover";
    header.style.backgroundPosition = 'center';
    header.style.backgroundRepeat = 'no-repeat';
    header.style.backgroundColor = '#E5D7B3'
    button.style.backgroundColor = '#1E2A38'
    gallery.style.color = '#E5E5E5'
    button.style.color = "#E5E5E5"
    about.style.color = '#E5E5E5'
    a.style.color = '#A2D2FF'
    b.style.color = '#A2D2FF'
    s.style.color = '#E5E5E5'
    logo.src = 'images/whitelogothorfinn.png';
    logo.style.margin = '30px';
      darkTheme = false;
    }

  }



});

