const bookMarkForm = document.getElementById('BookmarkAddForm');
const bookMarkListUL = document.getElementById('bookmarkListUI');
const removeButton = document.getElementById('removeBtn');

const STORAGE_KEY = 'bookMarkList';

// Getting book mark list data from the local storage.
let bookmarklist = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];


// Adding add event listner to the add bookmark
bookMarkForm.addEventListener('submit',addBookMark);

function addBookMark(eve) {
    eve.preventDefault();
     const formData = new FormData(eve.target); 
     const data = Object.fromEntries(formData.entries());
     console.log(data);

     
     
}