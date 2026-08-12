// ================= MOBILE MENU =================

function toggleMenu() {

    const nav = document.getElementById("navMenu");

    nav.classList.toggle("active");
}


// ================= LOGIN MODAL =================

function showLogin() {

    const modal = document.getElementById("loginModal");

    modal.style.display = "grid";
}


function closeLogin() {

    const modal = document.getElementById("loginModal");

    modal.style.display = "none";
}


window.onclick = function(event) {

    const modal = document.getElementById("loginModal");

    if (event.target === modal) {
        modal.style.display = "none";
    }
};


// ================= SCHEME SEARCH =================

function searchSchemes() {

    const input =
        document.getElementById("schemeSearch").value.toLowerCase();

    const cards =
        document.querySelectorAll(".scheme-card");

    cards.forEach(function(card) {

        const text =
            card.innerText.toLowerCase();

        if (text.includes(input)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });
}


// ================= VIEW SCHEME =================

function viewScheme(schemeName) {

    alert(
        "You selected: " +
        schemeName +
        "\n\nFastAPI will later provide complete scheme details."
    );
}


// ================= COMPLAINT =================

function submitComplaint(event) {

    event.preventDefault();

    const name =
        document.getElementById("farmerName").value;

    const category =
        document.getElementById("problemCategory").value;

    const description =
        document.getElementById("problemDescription").value;

    const district =
        document.getElementById("district").value;


    if (!name || !category || !description || !district) {

        alert("Please fill all fields.");

        return;
    }


    // Temporary complaint ID
    // Later FastAPI will generate this ID.

    const complaintId =
        "KH-" + Math.floor(10000 + Math.random() * 90000);


    alert(
        "Complaint submitted successfully!\n\n" +
        "Complaint ID: " + complaintId
    );


    document.querySelector(".complaint-form").reset();
}


// ================= TRACK COMPLAINT =================

function trackComplaint() {

    const id =
        document.getElementById("complaintId").value.trim();

    const result =
        document.getElementById("trackResult");


    if (!id) {

        result.innerHTML = `
            <div style="
                background:#fff1f1;
                color:#c62828;
                padding:15px;
                border-radius:10px;
                text-align:center;
            ">
                Please enter your complaint ID.
            </div>
        `;

        return;
    }


    // Temporary result
    // Later this will come from FastAPI.

    result.innerHTML = `

        <div style="
            background:white;
            padding:25px;
            border-radius:15px;
            border:1px solid #e0e8e0;
        ">

            <h3>Complaint: ${id}</h3>

            <p style="color:#777;margin:10px 0;">
                Current Status
            </p>

            <strong style="color:#249447;">
                🟢 Submitted
            </strong>

            <div style="
                margin-top:20px;
                background:#edf7ef;
                height:8px;
                border-radius:10px;
            ">

                <div style="
                    width:25%;
                    height:100%;
                    background:#249447;
                    border-radius:10px;
                "></div>

            </div>

        </div>
    `;
}