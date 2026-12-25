
let users = [
    {
        id: 1,
        name: "Arjun Rao",
        pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
        bio: "Tech entrepreneur building SaaS products."
    },
    {
        id: 2,
        name: "Priya Sharma",
        pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500",
        bio: "Creative designer and digital artist."
    },
    {
        id: 3,
        name: "Rahul Patel",
        pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
        bio: "Web developer and technology lover."
    },
    {
        id: 4,
        name: "Neha Verma",
        pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500",
        bio: "Photographer and content creator."
    },
    {
        id: 5,
        name: "Amit Shah",
        pic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
        bio: "Software engineer and problem solver."
    },
    {
        id: 6,
        name: "Anjali Mehta",
        pic: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500",
        bio: "UI UX designer."
    },
    {
        id: 7,
        name: "Vikram Singh",
        pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
        bio: "Business analyst and entrepreneur."
    },
    {
        id: 8,
        name: "Sneha Joshi",
        pic: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=500",
        bio: "Digital marketing specialist."
    },
    {
        id: 9,
        name: "Karan Malhotra",
        pic: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500",
        bio: "Full stack developer."
    },
    {
        id: 10,
        name: "Pooja Desai",
        pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500",
        bio: "Artist and creative thinker."
    },
    {
        id: 11,
        name: "Rohan Gupta",
        pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
        bio: "Technology enthusiast."
    },
    {
        id: 12,
        name: "Meera Kapoor",
        pic: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=500",
        bio: "Fashion designer."
    },
    {
        id: 13,
        name: "Dev Patel",
        pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
        bio: "Frontend developer."
    },
    {
        id: 14,
        name: "Aisha Khan",
        pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500",
        bio: "Content writer and blogger."
    },
    {
        id: 15,
        name: "Jay Mehta",
        pic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
        bio: "Mobile app developer."
    },
    {
        id: 16,
        name: "Riya Shah",
        pic: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500",
        bio: "Graphic designer."
    },
    {
        id: 17,
        name: "Manav Joshi",
        pic: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500",
        bio: "Software developer."
    },
    {
        id: 18,
        name: "Isha Patel",
        pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500",
        bio: "Digital artist."
    },
    {
        id: 19,
        name: "Nikhil Rao",
        pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
        bio: "Startup founder."
    },
    {
        id: 20,
        name: "Simran Kaur",
        pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500",
        bio: "Photographer and designer."
    }
];

let container = document.querySelector(".card-container");
let inp = document.querySelector(".inp");

function showUsers(arr) {

    container.innerHTML = "";

    if (arr.length === 0) {
        container.innerHTML = `
            <h2 class="no-result">No user found</h2>
        `;
        return;
    }

    arr.forEach(function(elem) {

        let card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <img
                class="bg-img"
                src="${elem.pic}"
                alt="${elem.name}"
                onerror="this.onerror=null; this.src='https://i.pravatar.cc/400?u=${elem.id}'"
            >

            <div class="blurred-layer"></div>

            <div class="content">
                <h3>${elem.name}</h3>
                <p>${elem.bio}</p>
            </div>
        `;

        container.appendChild(card);

    });

}

// Display all users initially
showUsers(users);

// Real-time Search
inp.addEventListener("input", function() {

    let searchValue = inp.value.toLowerCase();

    let filteredUsers = users.filter(function(user) {

        return user.name.toLowerCase().includes(searchValue);

    });

    showUsers(filteredUsers);

});
