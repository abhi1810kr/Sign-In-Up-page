
const loginBox = document.querySelector('.login-box');
const signUpBox = document.querySelector('.signup-box');


const loginPage = document.querySelector('#login');
const signUpPage = document.querySelector('#signup');

loginPage.addEventListener('click', ()=>{
   
   loginBox.classList.remove('animate-rotateR');
   signUpBox.classList.remove('animate-right');
   loginBox.classList.add('animate-left');
   signUpBox.classList.add('animate-rotate');

});


signUpPage.addEventListener('click', ()=>{
    loginBox.classList.remove('animate-left');
   signUpBox.classList.remove('animate-rotate');
   
   loginBox.classList.add('animate-rotateR');
   signUpBox.classList.add('animate-right');
   
});

