importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBZ_AoD4zewFFbUlgLK5eZ5QAmYBuI_8Pw",
  authDomain: "dashboard-32870.firebaseapp.com",
  projectId: "dashboard-32870",
  storageBucket: "dashboard-32870.firebasestorage.app",
  messagingSenderId: "611375860259",
  appId: "1:611375860259:web:4fd03cffe8634dbbc8ff96",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Background message:", payload);

  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
  });
});