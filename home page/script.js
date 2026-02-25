import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAS_I1txBrMxHy1Xt_OWfR4CL7EShSIYM0",
  authDomain: "new-product-b232a.firebaseapp.com",
  projectId: "new-product-b232a",
  storageBucket: "new-product-b232a.appspot.com",
  messagingSenderId: "578371960454",
  appId: "1:578371960454:web:721eff7af01fdb0045db07"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let products = [];
let editId = null;

// ================= PAGE NAVIGATION =================
window.showPage = function(pageId) {
    // Sab pages hide karo
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.add('hidden');
    });
    // Loading dikhao thori dair ke liye (Optional feel)
    const loading = document.getElementById('loading');
    loading.classList.remove('hidden');

    setTimeout(() => {
        loading.classList.add('hidden');
        document.getElementById(pageId).classList.remove('hidden');
    }, 500);
}

// ================= FETCH DATA (REAL-TIME) =================
// Ye function ek hi baar run hoga aur data update karta rahega
function listenToProducts() {
  onSnapshot(collection(db, "products"), (snapshot) => {
    products = []; // Array reset taake purana data double na ho
    snapshot.forEach((item) => {
      products.push({ id: item.id, ...item.data() });
    });
    renderUI(); 
  });
}

// Initial Call
listenToProducts();

// ================= SAVE / UPDATE =================
window.saveProduct = async function () {
  const submitBtn = document.getElementById("submitBtn");
  const hotel = document.getElementById("hotel").value;
  const foodname = document.getElementById("foodname").value;
  const price = document.getElementById("price").value;
  const imageUrl = document.getElementById("imageUrl").value;

  if (!hotel || !foodname || !price || !imageUrl) return alert("Fill all fields");

  submitBtn.disabled = true; // Multiple clicks rokne ke liye
  submitBtn.style.opacity = "0.5";

  try {
    const productData = { hotel, foodname, price, imageUrl };

    if (editId) {
      await updateDoc(doc(db, "products", editId), productData);
      editId = null;
      document.getElementById("btnText").innerText = "Add Product";
    } else {
      await addDoc(collection(db, "products"), productData);
    }

    // Clear inputs
    document.querySelectorAll('input').forEach(input => input.value = "");
    alert("Success!");
  } catch (error) {
    console.error(error);
  } finally {
    submitBtn.disabled = false;
    submitBtn.style.opacity = "1";
  }
};

// ================= RENDER UI =================
function renderUI() {
  const showData = document.getElementById("showData");
  const homeProducts = document.getElementById("homeProducts");

  showData.innerHTML = "";
  homeProducts.innerHTML = "";

  products.forEach((item) => {
    // Admin View
    showData.innerHTML += `
      <div class="bg-white p-3 rounded shadow border">
        <img src="${item.imageUrl}" class="w-full h-32 object-cover rounded mb-2">
        <h4 class="font-bold">${item.foodname}</h4>
        <div class="flex gap-2 mt-2">
            <button onclick="editProduct('${item.id}')" class="bg-yellow-500 text-white text-xs px-2 py-1 rounded">Edit</button>
            <button onclick="deleteProduct('${item.id}')" class="bg-red-500 text-white text-xs px-2 py-1 rounded">Delete</button>
        </div>
      </div>`;

    // Home View (Public)
    homeProducts.innerHTML += `
      <div class="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
        <img src="${item.imageUrl}" class="w-full h-40 object-cover rounded-lg mb-3">
        <h3 class="font-bold text-gray-800">${item.foodname}</h3>
        <p class="text-sm text-gray-500">${item.hotel}</p>
        <p class="text-pink-600 font-bold mt-2">$${item.price}</p>
      </div>`;
  });
}

// ================= DELETE & EDIT =================
window.deleteProduct = async (id) => {
    if(confirm("Delete this item?")) await deleteDoc(doc(db, "products", id));
}

window.editProduct = (id) => {
    const item = products.find(p => p.id === id);
    document.getElementById("hotel").value = item.hotel;
    document.getElementById("foodname").value = item.foodname;
    document.getElementById("price").value = item.price;
    document.getElementById("imageUrl").value = item.imageUrl;
    editId = id;
    document.getElementById("btnText").innerText = "Update Product";
    window.scrollTo(0,0);
}