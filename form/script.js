import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";

import {
  getFirestore,
  setDoc,
  getDoc,
  deleteDoc,
  updateDoc,
  collection,
  getDocs,
  doc
} from
"https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

/* 🔥 Firebase Config */
const firebaseConfig = {
  apiKey: "AIzaSyAS_I1txBrMxHy1Xt_OWfR4CL7EShSIYM0",
  authDomain: "new-product-b232a.firebaseapp.com",
  projectId: "new-product-b232a",
  storageBucket: "new-product-b232a.firebasestorage.app",
  messagingSenderId: "578371960454",
  appId: "1:578371960454:web:721eff7af01fdb0045db07"
};

/* 🔥 Init */
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let selectedId = null;

/* ✅ ADD PRODUCT */
window.product = async () => {
  const hotel = document.getElementById("hotel").value;
  const foodname = document.getElementById("foodname").value;
  const price = document.getElementById("price").value;
  const time = document.getElementById("time").value;
  const quantity = document.getElementById("quantity").value;
  const location = document.getElementById("location").value;
  const imageUrl = document.getElementById("imageUrl").value;

  if (!foodname) {
    alert("Food name required!");
    return;
  }

  const id = Date.now().toString();

  await setDoc(doc(db, "product", id), {
    hotel,
    foodname,
    price,
    time,
    quantity,
    location,
    imageUrl
  });

  clearForm();
  showAllProducts();
};

/* ❌ DELETE */
window.deleteProduct = async (id) => {
  await deleteDoc(doc(db, "product", id));
  showAllProducts();
};

/* ✏️ EDIT */
window.editProduct = async (id) => {
  const snap = await getDoc(doc(db, "product", id));
  if (snap.exists()) {
    selectedId = id;
    const d = snap.data();

    hotel.value = d.hotel;
    foodname.value = d.foodname;
    price.value = d.price;
    time.value = d.time;
    quantity.value = d.quantity;
    location.value = d.location;
    imageUrl.value = d.imageUrl;
  }
};

/* 🔄 UPDATE */
window.updateProduct = async () => {
  if (!selectedId) return;

  await updateDoc(doc(db, "product", selectedId), {
    hotel: hotel.value,
    foodname: foodname.value,
    price: price.value,
    time: time.value,
    quantity: quantity.value,
    location: location.value,
    imageUrl: imageUrl.value
  });

  clearForm();
  showAllProducts();
};

/* 🧹 CLEAR */
function clearForm() {
  hotel.value = "";
  foodname.value = "";
  price.value = "";
  time.value = "";
  quantity.value = "";
  location.value = "";
  imageUrl.value = "";
  selectedId = null;
}

/* 📦 SHOW ALL */
async function showAllProducts() {
  const showData = document.getElementById("showData");
  showData.innerHTML = "";

  const snapshot = await getDocs(collection(db, "product"));

  snapshot.forEach((docItem) => {
    const d = docItem.data();
    const id = docItem.id;

    showData.innerHTML += `
      <div class="bg-white p-4 rounded-xl shadow">
        <img src="${d.imageUrl}"
          class="w-full h-40 object-cover rounded mb-2"
          onerror="this.src='https://via.placeholder.com/300'">

        <h2 class="font-bold text-lg">${d.foodname}</h2>
        <p>${d.hotel}</p>
        <p>${d.location}</p>
        <p class="text-green-600 font-bold">$${d.price}</p>

        <div class="flex gap-2 mt-2">
          <button onclick="editProduct('${id}')"
            class="bg-yellow-400 px-3 py-1 rounded">Edit</button>

          <button onclick="deleteProduct('${id}')"
            class="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
        </div>
      </div>
    `;
  });
}

showAllProducts();