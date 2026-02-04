const myLibrary = [];

function Book(title, author, pages, read, id) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = id;
}

Book.prototype.info = function () {
  return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "read" : "not read yet"}.`;
};

function addBookToLibrary(title, author, pages, read) {
  const id = crypto.randomUUID();
  const book = new Book(title, author, pages, read, id);
  myLibrary.push(book);
}

function displayLibrary() {
  const element = document.getElementById("library");
  element.innerHTML = "";
  myLibrary.forEach((book) => {
    const bookElement = document.createElement("div");
    bookElement.dataset.id = book.id;
    bookElement.classList.add("book-card");
    const titleElement = document.createElement("h3");
    titleElement.textContent = book.title;
    const authorElement = document.createElement("p");
    authorElement.textContent = book.author;
    const pagesElement = document.createElement("p");
    pagesElement.textContent = `${book.pages} pages`;
    const readRow = document.createElement("div");
    readRow.classList.add("read-row");
    const readElement = document.createElement("p");
    readElement.textContent = book.read ? "Read" : "Not Read";

    // Toggle read status
    const toggleCheckbox = document.createElement("input");
    toggleCheckbox.type = "checkbox";
    toggleCheckbox.checked = book.read;
    toggleCheckbox.addEventListener("change", () => {
      book.read = toggleCheckbox.checked;
      displayLibrary();
    });

    // Remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
      const bookIndex = myLibrary.findIndex((b) => b.id === book.id);
      if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
        displayLibrary();
      }
    });

    element.appendChild(bookElement);
    bookElement.appendChild(titleElement);
    bookElement.appendChild(authorElement);
    bookElement.appendChild(pagesElement);
    readRow.appendChild(readElement);
    readRow.appendChild(toggleCheckbox);
    bookElement.appendChild(readRow);
    bookElement.appendChild(removeBtn);
  });
}

const addBtn = document.getElementById("add-book-btn");
const dialog = document.getElementById("add-book-dialog");
addBtn.addEventListener("click", () => {
  dialog.showModal();
});

const closeBtn = document.getElementById("cancel-btn");
closeBtn.addEventListener("click", () => {
  dialog.close();
});

const submitBtn = document.getElementById("submit-btn");
submitBtn.addEventListener("click", () => {
  const titleInput = document.getElementById("title");
  const authorInput = document.getElementById("author");
  const pagesInput = document.getElementById("pages");
  const readInput = document.getElementById("read");

  const title = titleInput.value;
  const author = authorInput.value;
  const pages = parseInt(pagesInput.value);
  const read = readInput.checked;
  addBookToLibrary(title, author, pages, read);
  displayLibrary();
  dialog.close();
  titleInput.value = "";
  authorInput.value = "";
  pagesInput.value = "";
  readInput.checked = false;
});

displayLibrary();
