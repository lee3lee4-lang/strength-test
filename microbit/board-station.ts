// ===== Test Your Speed — המיקרו:ביט שמתחת ללוח (כפתור אדום + סרבו SG5010 של הפטיש) =====
// הדביקו ב-MakeCode במצב JavaScript, בפרויקט חדש וריק.
//
// הסדר:
//   1. מקבל ברדיו "speed:GO5" ← סופר לחיצות על הכפתור 5 שניות (המספר = שניות)
//   2. הזמן נגמר ← הפסקה של חצי שנייה ← הסרבו זז 90° (הפטיש יורד)
//   3. שולח "speed:R37" (37 לחיצות) ← בטלפון הדיסקית עולה
//   4. כשהדיסקית סיימה לעלות, הטלפון שולח "speed:UP" ← הסרבו חוזר 90° למקום
//      (אם UP לא מגיע תוך 4 שניות — חוזר לבד)
//   5. בטלפון מופיע אם ניצחו או לא
//
// הודעות רדיו (קבוצה 77):
//   מקבל: speed:GO5   speed:UP   speed:TEST (בדיקה: למטה ולמעלה)
//   שולח: speed:C12 (מונה בזמן הלחיצות)   speed:R37 (התוצאה, ברגע שהפטיש למטה)
//
// מסך: 💤 מחכה · ▶ סופר לחיצות · ✓ הפטיש למטה

const RADIO_GROUP = 77
const PROJECT = "speed"            // חייב להיות כמו RADIO_PROJECT ב-lib/config.js

const BUTTON = DigitalPin.P1        // הכפתור האדום (גם כפתור A של המיקרו:ביט עובד)
const PRESSED = 1                   // נספרות לחיצות בלי ללחוץ / לא נספר כלום? שנו ל-0
const SERVO = AnalogPin.P2          // הסרבו SG5010

// ---- הפטיש ----
const REST_ANGLE = 0                // הפטיש למעלה (מנוחה)
const HIT_ANGLE = 90                // הפטיש למטה = 90° מהמנוחה. זז לכיוון הלא נכון? REST_ANGLE = 180, HIT_ANGLE = 90
const PAUSE_MS = 500                // הפסקה אחרי סוף הלחיצות, לפני שהפטיש יורד
const SWING_MS = 400                // כמה זמן לוקח לסרבו לרדת 90° (SG5010: בערך 0.3–0.4 שנייה)
const MAX_DOWN_MS = 4000            // אם הטלפון לא שלח UP — הפטיש עולה לבד אחרי הזמן הזה

radio.setGroup(RADIO_GROUP)
radio.setTransmitPower(7)
pins.setPull(BUTTON, PRESSED == 1 ? PinPullMode.PullDown : PinPullMode.PullUp)

let counting = false
let count = 0
let endTime = 0
let wasPressed = false
let lastEdge = 0
let hammerDown = false
let upDeadline = 0
let lastMsg = ""
let lastMsgTime = 0

function showIdle() { basic.showIcon(IconNames.Asleep, 0) }

function hammerUp() {
    if (!hammerDown) return
    hammerDown = false
    pins.servoWritePin(SERVO, REST_ANGLE)
    showIdle()
}

radio.onReceivedString(function (msg: string) {
    const now = input.runningTime()
    if (msg == lastMsg && now - lastMsgTime < 1000) return   // כל הודעה מגיעה פעמיים
    lastMsg = msg
    lastMsgTime = now
    if (msg.indexOf(PROJECT + ":GO") == 0) {
        let secs = parseInt(msg.substr(PROJECT.length + 3))
        if (!(secs >= 1 && secs <= 9)) secs = 5
        hammerUp()
        count = 0
        endTime = input.runningTime() + secs * 1000
        counting = true
        basic.showIcon(IconNames.Triangle, 0)
    } else if (msg == PROJECT + ":UP") {
        hammerUp()
    } else if (msg == PROJECT + ":TEST") {
        control.inBackground(function () {
            pins.servoWritePin(SERVO, HIT_ANGLE)
            basic.pause(1000)
            pins.servoWritePin(SERVO, REST_ANGLE)
        })
    }
})

basic.forever(function () {
    const now = input.runningTime()
    const pressed = pins.digitalReadPin(BUTTON) == PRESSED || input.buttonIsPressed(Button.A)
    // לחיצה = רגע הלחיצה, עם הגנה מרעידות של הכפתור (25ms)
    if (pressed && !wasPressed && now - lastEdge > 25) {
        lastEdge = now
        if (counting && now < endTime) {
            count += 1
            radio.sendString(PROJECT + ":C" + count)
            led.toggle(2, 4)
        }
    }
    wasPressed = pressed

    if (counting && now >= endTime) {
        counting = false
        basic.pause(PAUSE_MS)                       // חצי שנייה הפסקה
        pins.servoWritePin(SERVO, HIT_ANGLE)        // הפטיש יורד 90°
        basic.pause(SWING_MS)
        hammerDown = true
        upDeadline = input.runningTime() + MAX_DOWN_MS
        radio.sendString(PROJECT + ":R" + count)    // ← בטלפון הדיסקית עולה
        basic.pause(30)
        radio.sendString(PROJECT + ":R" + count)
        basic.showIcon(IconNames.Yes, 0)
    }

    if (hammerDown && input.runningTime() > upDeadline) hammerUp()
    basic.pause(3)
})

pins.servoWritePin(SERVO, REST_ANGLE)
showIdle()
