🎽 Wet T-Shirt Club
A single-page web application built with vanilla HTML, CSS, and JavaScript. Users can register, log in, and interact with a shared comment board — where each user can only edit or delete their own comments.

🚀 Features

User Registration — sign up with name, username, age, email, and password, with input validation
Authentication — login system with a 3-attempt limit before blocking access
Session Management — active session stored in sessionStorage, cleared automatically when the browser tab is closed
Comment Board — authenticated users can post, edit, and delete their own comments
Ownership Control — edit and delete buttons are only visible to the comment's author
Client-side Routing — navigation between views (Home, Comments, Login, Join) without page reloads
Persistent Storage — comments and users are stored in localStorage


🛠️ Built With

HTML5
CSS3 (Flexbox)
JavaScript (ES6 Modules)
Web Storage API (localStorage / sessionStorage)


📁 Project Structure
├── index.html
└── js/
    ├── auth/
    │   └── auth.js           # Session display logic
    ├── header/
    │   └── header.js         # Dropdown menu behavior
    ├── render/
    │   ├── commentsView.js   # View rendering and routing
    │   ├── commentsRender.js # Comment list rendering
    │   └── commentsLogic.js  # Comment form logic
    ├── storage/
    │   └── storage.js        # localStorage helpers
    ├── user/
    │   ├── loginView.js      # Login logic and session handling
    │   ├── joinView.js       # Registration logic
    │   └── users.js          # User storage helpers
    └── main.js

⚙️ How to Run
No build tools or dependencies required.

Clone the repository:

bash   git clone https://github.com/your-username/wet-t-shirt-club.git

Open index.html in your browser — or use a local server like Live Server for VS Code.


Note: ES Modules require a local server to work correctly. Opening the file directly with file:// may cause import errors.


🔐 Authentication Flow

User registers via the Join form
Credentials are saved to localStorage
On login, the system validates the username and password
After 3 failed attempts, the user is blocked
On success, the session is saved to sessionStorage and the username appears in the header
Clicking Exit clears the session


📌 Known Limitations

Passwords are stored in plain text — this project is intended for learning purposes only and is not production-ready
No backend — all data lives in the browser and is not shared between devices


👨‍💻 Author
Built as a frontend practice project to explore DOM manipulation, modular JavaScript, client-side routing, and browser storage APIs.