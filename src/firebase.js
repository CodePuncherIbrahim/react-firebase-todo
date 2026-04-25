import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDTYUAGTtzH_Ifzb1CYixQJuysUTbtfTEI",
  authDomain: "todo-app-4335c.firebaseapp.com",
  projectId: "todo-app-4335c",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);