const bookMarkForm = document.getElementById('BookmarkAddForm');
const bookMarkListUL = document.getElementById('bookmarkListUI');
const removeButton = document.getElementById('removeBtn');

const STORAGE_KEY = 'bookMarkList';

// Getting book mark list data from the local storage.
let bookmarklist = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];


// Adding add event listner to the add bookmark
bookMarkForm.addEventListener('submit', addBookMark);

// adding addevent listner for removing the bookmark.
bookMarkListUL.addEventListener('click',handleListClick)

function addBookMark(eve) {
    eve.preventDefault();
    const formData = new FormData(eve.target);
    const data = Object.fromEntries(formData.entries());
    console.log(data);

    let bookmarkName = data.bookMarkName;
    let bookmarkurl = data.bookMarkURL;

    // Reject empty description, non-numeric or zero amounts
    if (!bookmarkName || !bookmarkurl === 0) {
        // showNotification('Please enter a valid description and a non-zero amount', 'error');
        return;
    }


    updateBookmarklist(bookmarkName, bookmarkurl);
    bookMarkForm.reset();

}

function updateBookmarklist(bkname, bkurl) {

    bookmarklist.push({
        id: Date.now(),
        bkname,
        bkurl,
    });

    saveBookMarks();
    showBookMarkList();

}

function showBookMarkList() {
    bookMarkListUL.innerHTML = '';
    bookmarklist.forEach(element => {

        let listitem = document.createElement('li');
        let listItemDiv = document.createElement('div');
        listItemDiv.innerHTML='';

        listItemDiv.innerHTML = `
            <span><a href=${element.bkurl} target="_blank" rel="noopener noreferrer">${element.bkname}</a></span>
            <span><Button id="removeBtn" data-id = ${element.id}>Remove</Button></span>
        `

        listitem.appendChild(listItemDiv);
        listItemDiv.classList.add('list-item');
        bookMarkListUL.appendChild(listitem);
        
    });
}

function handleListClick(event) {
    const deleteBtn = event.target.closest('#removeBtn');
    console.log(deleteBtn);
    if (deleteBtn) {
        DeleteFunctionality(Number(deleteBtn.dataset.id));
    }
}

function DeleteFunctionality(id) {
    bookmarklist = bookmarklist.filter(ele => ele.id !== id);
    saveBookMarks();
    showBookMarkList();
}

function saveBookMarks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarklist));

}

showBookMarkList()