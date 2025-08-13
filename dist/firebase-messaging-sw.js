importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js')
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js')
firebase.initializeApp({apiKey:'YOUR_API_KEY',authDomain:'YOUR_PROJECT_ID.firebaseapp.com',projectId:'YOUR_PROJECT_ID',storageBucket:'YOUR_PROJECT_ID.appspot.com',messagingSenderId:'YOUR_SENDER_ID',appId:'YOUR_APP_ID'})
const messaging=firebase.messaging();
messaging.onBackgroundMessage(function(payload){const title=payload?.notification?.title||'提醒';const options={body:payload?.notification?.body||'',icon:'/icon-192.png'};self.registration.showNotification(title,options)})
