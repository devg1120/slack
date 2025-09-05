/*
import firebase from 'firebase';

const firebaseConfig = {
    apiKey: '',
    authDomain: '',
    databaseURL: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
    measurementId: ''
};

const firebaseApp = firebase.initializeApp(firebaseConfig);
const db = firebaseApp.firestore();
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();

export { auth, provider};

export default db;
*/

/*
 *   RoomId
 *   RoomData
   App
        created        
   Sidebar
        addChannel                   rooms.add
	selectChannel                id
   ChatInput
        sendMessage


./components/chat/messages/ChatInput.vue:                    // GUSA sendMessage
./components/sidebar/Sidebar.vue:                       // GUSA addChannel
./components/sidebar/Sidebar.vue:                   // GUSA selectChannel
  ./components/login/Login.vue:/*  GUSA singIn
  ./App.vue:            // GUSA created

 */
class Database {
     id = 4;
     docs = [
         {
	 id:"001",
	 name: "name001"
         },
         {
	 id:"002",
	 name: "name002"
         },
         {
	 id:"003",
	 name: "name003"
         },
         {
	 id:"004",
	 name: "name004"
         }
     ];
     docs_ = [
         {
	 id:"001",
	 data: function() {
            return {
                  name: "name001",
	    }

	 }
         }
     ];
  constructor() {
    this.rooms = {};
  }
/*
  constructor(height, width) {
    this.height = height;
    this.width = width;
  }
*/
  loadCannels() {
    
    return this.docs;

  }

  addChannel(name) {
      this.id = this.id + 1;
      this.docs.push( { id: this.id.toString().padStart(3, '0') , name: name });
      console.log(this.docs);

  }

  getRoom(id) {
     return {
            name: "ROOM_NAME"
     }

  }
  // Getter
  get area() {
    return this.calcArea();
  }
  // Method
  calcArea() {
    return this.height * this.width;
  }
  *getSides() {
    yield this.height;
    yield this.width;
    yield this.height;
    yield this.width;
  }
}

let db = new Database();

export default db;


