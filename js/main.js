
var siteName = document.getElementById("bookmarkName");
var siteURL = document.getElementById("bookmarkURL");
var submitBtn = document.getElementById("submitBtn");
var tableContent = document.getElementById("tableContent");


var bookmarks = [];

var nameRegex = /^\w{3,}(\s+\w+)*$/;
var urlRegex = /^(https?:\/\/)?(www\.)?\w+\.\w{2,}(\/\w+)*$/;


if (localStorage.getItem("bookmarks")) {
    bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
    displayBookmarks();
}

siteName.addEventListener("input", function () {
    validate(siteName, nameRegex);
});

siteURL.addEventListener("input", function () {
    validate(siteURL, urlRegex);
});

function validate(element, regex) {
    if (regex.test(element.value.trim())) {
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        return true;
    } else {
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
        return false;
    }
}

submitBtn.addEventListener("click", function () {
    if (!validate(siteName, nameRegex) || !validate(siteURL, urlRegex)) {
        alert(" Please enter a valid Site Name and URL.");
        return;
    }

    var bookmark = {
        name: siteName.value.trim(),
        url: siteURL.value.trim()
    };

    bookmarks.push(bookmark);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

    displayBookmarks();
    clearForm();
});


function displayBookmarks() {
    var rows = "";
    for (var i = 0; i < bookmarks.length; i++) {
        rows += `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmarks[i].name}</td>
        <td>
          <a href="${bookmarks[i].url}" target="_blank" class="btn btn-success btn-sm">
            <i class="fa-solid fa-eye"></i> Visit
          </a>
        </td>
        <td>
          <button onclick="deleteBookmark(${i})" class="btn btn-danger btn-sm">
            <i class="fa-solid fa-trash"></i> Delete
          </button>
        </td>
      </tr>
    `;
    }
    tableContent.innerHTML = rows;
}

function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    displayBookmarks();
}

function clearForm() {
    siteName.value = "";
    siteURL.value = "";
    siteName.classList.remove("is-valid", "is-invalid");
    siteURL.classList.remove("is-valid", "is-invalid");
}

