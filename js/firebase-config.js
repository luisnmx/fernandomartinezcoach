/*
  ── CONFIGURACIÓN DE FIREBASE ────────────────────────────────
  1. Andá a https://console.firebase.google.com y creá un proyecto (gratis).
  2. Adentro del proyecto: "Compilación" → "Authentication" → "Comenzar"
     → pestaña "Sign-in method" → habilitá "Correo electrónico/contraseña".
  3. Andá a ⚙️ (Configuración del proyecto) → pestaña "General" →
     bajá hasta "Tus apps" → creá una app Web (</>) → te va a dar un
     objeto de configuración parecido al de abajo. Reemplazá estos
     valores de ejemplo por los tuyos.
  4. Para dar de alta a un cliente que ya pagó: "Authentication" →
     pestaña "Users" → "Add user" → cargás su email y una contraseña
     temporal → se la pasás por WhatsApp.
*/

const firebaseConfig = {
  apiKey: "AIzaSyCn_M9Ze0BN6TrOFrDQoiLgCA2sn02t1Io",
  authDomain: "fernando-coach.firebaseapp.com",
  projectId: "fernando-coach",
  storageBucket: "fernando-coach.firebasestorage.app",
  messagingSenderId: "436056465957",
  appId: "1:436056465957:web:480578efe8e746a9f595cc"
};

firebase.initializeApp(firebaseConfig);
