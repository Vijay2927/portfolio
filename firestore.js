import { app } from "./auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const db = getFirestore(app);

// ADMIN – ADD POEM
window.addPoem = async () => {
  const text = newPoem.value.trim();
  if (!text) return;

  await addDoc(collection(db, "poems"), {
    text,
    createdAt: serverTimestamp()
  });

  newPoem.value = "";
  alert("Poem added 🌸");
};

// PUBLIC – LOAD POEMS
window.loadPoems = async () => {
  const q = query(collection(db, "poems"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);

  poems.innerHTML = "";
  snap.forEach(doc => {
    const div = document.createElement("div");
    div.className = "poem";
    div.innerText = doc.data().text;
    poems.appendChild(div);
  });
};

if (document.getElementById("poems")) loadPoems();
