/**
 * FCM HTTP v1 sender (recommended)
 * Requires: npm i google-auth-library node-fetch
 * Usage:
 *   export GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json
 *   node scripts/send-fcm-v1.js "<PROJECT_ID>" "<DEVICE_TOKEN>" "Title" "Body text"
 */
import fetch from 'node-fetch'
import { GoogleAuth } from 'google-auth-library'

const [,, PROJECT_ID, TOKEN, TITLE='提醒', BODY=''] = process.argv
if(!PROJECT_ID || !TOKEN){
  console.error('Usage: node scripts/send-fcm-v1.js "<PROJECT_ID>" "<DEVICE_TOKEN>" "Title" "Body"')
  process.exit(1)
}

const auth = new GoogleAuth({
  scopes: ['https://www.googleapis.com/auth/firebase.messaging']
})
const client = await auth.getClient()
const accessToken = await client.getAccessToken()

const url = `https://fcm.googleapis.com/v1/projects/${PROJECT_ID}/messages:send`
const body = {
  message: {
    token: TOKEN,
    notification: { title: TITLE, body: BODY }
  }
}

const res = await fetch(url, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${accessToken.token}`,
    'Content-Type': 'application/json; charset=UTF-8'
  },
  body: JSON.stringify(body)
})
console.log('Status:', res.status)
console.log(await res.text())
