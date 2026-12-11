// ===== Test Your Speed — המיקרו:ביט שמתחת ללוח (כפתור Digital Push Button V2 + סרבו SG5010) =====
// הדביקו ב-MakeCode במצב JavaScript, בפרויקט חדש וריק.
//
// הסדר:
//   1. מקבל ברדיו "speed:GO5" ← סופר לחיצות על הכפתור ב-P1 במשך 5 שניות (המספר = שניות)
//   2. נגמר הזמן ← חצי שנייה הפסקה
//   3. הסרבו זז 90° ← הפטיש יורד
//   4. הסרבו חוזר 90° למקום
//   5. שולח "speed:R37" (37 לחיצות) ← בטלפון הדיסקית עולה, ואז מופיע אם ניצחו
//
// הודעות רדיו (קבוצה 77):
//   מקבל: speed:GO5   speed:TEST (בדיקה: למטה ולמעלה)
//   שולח: speed:C12 (מונה בזמן הלחיצות)   speed:R37 (התוצאה, אחרי שהפטיש חזר)
//
// מסך: 💤 מחכה · ▶ סופר לחיצות · ✓ סיים

const RADIO_GROUP = 77
const PROJECT = "speed"            // חייב להיות כמו RADIO_PROJECT ב-lib/config.js

const BUTTON = DigitalPin.P1        // DFRobot Digital Push Button V2 (גם כפתור A של המיקרו:ביט סופר — לבדיקה)
const PRESSED = 1                   // הכפתור נותן 1 כשלוחצים. נספרות לחיצות בלי ללחוץ / לא נספר כלום? שנו ל-0
const SERVO = AnalogPin.P2          // הסרבו SG5010

// ---- הפטיש ----
const REST_ANGLE = 0                // הפטיש למעלה (מנוחה)
const HIT_ANGLE = 90                // הפטיש למטה = 90° מהמנוחה. זז לכיוון הלא נכון? REST_ANGLE = 180, HIT_ANGLE = 90
const PAUSE_MS = 500                // הפסקה אחרי סוף הלחיצות, לפני שהפטיש יורד
const SWING_MS = 400                // זמן תנועה של 90° (SG5010: בערך 0.3–0.4 שנייה)
const DOWN_MS = 300                 // כמה זמן הפטיש נשאר למטה לפני שהוא חוזר

radio.setGroup(RADIO_GROUP)
radio.setTransmitPower(7)
pins.setPull(BUTTON, PRESSED == 1 ? PinPullMode.PullDown : PinPullMode.PullUp)

let counting = false
let count = 0
let endTime = 0
let wasPressed = false
let lastEdge = 0
let lastMsg = ""
let lastMsgTime = 0

function showIdle() { basic.showIcon(IconNames.Asleep, 0) }

function swingHammer() {
    pins.servoWritePin(SERVO, HIT_ANGLE)     // יורד 90°
    basic.pause(SWING_MS + DOWN_MS)
    pins.servoWritePin(SERVO, REST_ANGLE)    // חוזר 90° למקום
    basic.pause(SWING_MS)
}

radio.onReceivedString(function (msg: string) {
    const now = input.runningTime()
    if (msg == lastMsg && now - lastMsgTime < 1000) return   // כל הודעה מגיעה פעמיים
    lastMsg = msg
    lastMsgTime = now
    if (msg.indexOf(PROJECT + ":GO") == 0) {
        let secs = parseInt(msg.substr(PROJECT.length + 3))
        if (!(secs >= 1 && secs <= 9)) secs = 5
        count = 0
        endTime = input.runningTime() + secs * 1000
        counting = true
        basic.showIcon(IconNames.Triangle, 0)
    } else if (msg == PROJECT + ":TEST") {
        control.inBackground(function () { swingHammer() })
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
        basic.pause(PAUSE_MS)                       // 2. חצי שנייה הפסקה
        swingHammer()                               // 3+4. למטה 90° ובחזרה
        radio.sendString(PROJECT + ":R" + count)    // 5. בטלפון הדיסקית עולה
        basic.pause(30)
        radio.sendString(PROJECT + ":R" + count)
        basic.showIcon(IconNames.Yes, 0)
        basic.pause(1500)
        showIdle()
    }
    basic.pause(3)
})

pins.servoWritePin(SERVO, REST_ANGLE)
showIdle()
