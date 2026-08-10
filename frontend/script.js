const API_URL = "http://localhost:5000";


// CREATE
function submitNote() {

    const title = document.getElementById("title").value.trim();

    if (title === "") {

        alert("Please enter a note");

        return;
    }


    fetch(API_URL + "/add", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title: title
        })

    })

    .then(response => response.json())

    .then(data => {

        alert(data.message);

        document.getElementById("title").value = "";

        displayNotes();

    })

    .catch(error => {

        console.error(error);

        alert("Unable to add note");

    });
}



// READ
function displayNotes() {

    fetch(API_URL + "/notes")

    .then(response => response.json())

    .then(notes => {

        const container =
            document.getElementById("notesContainer");

        container.innerHTML = "";


        notes.forEach(note => {

            const noteDiv = document.createElement("div");

            noteDiv.className = "note";


            noteDiv.innerHTML = `

                <div class="note-title">
                    ${note.title}
                </div>

                <div class="note-buttons">

                    <button
                        class="update"
                        onclick="updateNote(${note.id}, '${note.title.replace(/'/g, "\\'")}')">
                        Update
                    </button>

                    <button
                        class="delete"
                        onclick="deleteNote(${note.id})">
                        Delete
                    </button>

                </div>
            `;


            container.appendChild(noteDiv);

        });

    })

    .catch(error => {

        console.error(error);

        alert("Unable to display notes");

    });
}



// UPDATE
function updateNote(id, oldTitle) {

    const newTitle = prompt(
        "Enter new note:",
        oldTitle
    );


    if (newTitle === null || newTitle.trim() === "") {

        return;
    }


    fetch(API_URL + "/update/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title: newTitle.trim()
        })

    })

    .then(response => response.json())

    .then(data => {

        alert(data.message);

        displayNotes();

    })

    .catch(error => {

        console.error(error);

        alert("Unable to update note");

    });
}



// DELETE
function deleteNote(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this note?");


    if (!confirmDelete) {

        return;
    }


    fetch(API_URL + "/delete/" + id, {

        method: "DELETE"

    })

    .then(response => response.json())

    .then(data => {

        alert(data.message);

        displayNotes();

    })

    .catch(error => {

        console.error(error);

        alert("Unable to delete note");

    });
}