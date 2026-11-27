
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { 
    getDatabase,
    ref,
    child,
    get,
    push,
    set,
    onValue,
    serverTimestamp,
   } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDHH2yU-TMdTF0BHlTKN_lyZFixCJPrrMI",
    authDomain: "humberdemo-41e29.firebaseapp.com",
    projectId: "humberdemo-41e29",
    storageBucket: "humberdemo-41e29.firebasestorage.app",
    messagingSenderId: "274597901594",
    appId: "1:274597901594:web:8dbe9afd3f97ae28c0a8a3",
    measurementId: "G-YHSTKN85R3"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  const database = getDatabase();

  const comments = ref(database, '/comments');

  console.log(comments);

  onValue(
        comments,
        (snapshot)=>
            {

                let chat = document.getElementById('chat');

                chat.replaceChildren();

                snapshot.forEach((childSnapshot) => {
                    const childKey = childSnapshot.key;
                    const childData = childSnapshot.val();

                    console.log(childData.name);

                    chat.innerHTML += `<li>
                         ${childData.name} - ${childData.comment}
                        </li>`;

                });        
                
                

        }


  );

  const add = document.getElementById("add");

  add.addEventListener("click", function (){

    const name = document.getElementById("name");
    const comment = document.getElementById("comment");

    console.log(name.value);

    const newComment = push(comments);

    set(newComment, {
        name: name.value,
        comment: comment.value,
        date: serverTimestamp()
    });
  });