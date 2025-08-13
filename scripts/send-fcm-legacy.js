/**
 * Quick FCM sender (Legacy HTTP API)
 * Usage:
 *   node scripts/send-fcm-legacy.js "<SERVER_KEY>" "<DEVICE_TOKEN>" "Title" "Body text"
 */
import fetch from 'node-fetch'

const [,, SERVER_KEY, TOKEN, TITLE='提醒', BODY=''] = process.argv
if(!SERVER_KEY || !TOKEN){
  console.error('Usage: node scripts/send-fcm-legacy.js "<SERVER_KEY>" "<DEVICE_TOKEN>" "Title" "Body"')
  process.exit(1)
}

const payload = {
  to: TOKEN,
  notification: { title: TITLE, body: BODY }
}

const res = await fetch('https://fcm.googleapis.com/fcm/send', {
  method:'POST',
  headers: { 'Authorization': 'key='+SERVER_KEY, 'Content-Type':'application/json' },
  body: JSON.stringify(payload)
})
console.log('Status:', res.status)
console.log(await res.text())
