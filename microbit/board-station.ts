// ===== Test Your Speed — המיקרו:ביט שמתחת ללוח (כפתור אדום + סרבו של הפטיש) =====
// מקבל ברדיו "speed:GO3" ← סופר לחיצות על הכפתור במשך 3 שניות ← מוריד את הפטיש ← שולח את התוצאה.
// הדביקו ב-MakeCode במצב JavaScript, בפרויקט חדש וריק.
//
// הודעות רדיו (קבוצה 77):
//   מקבל: speed:GO3   = התחילו לספור 3 שניות (המספר = שניות, 1–9)
//         speed:TEST  = רק להוריד ולהרים את הפטיש (בדיקה)
//   שולח: speed:C12   = עד עכשיו 12 לחיצות (בזמן הספירה)
//         speed:R37   = הסוף: 37 לחיצות, הפטיש ירד
//
// מסך: 💤 מחכה · ▶ סופר לחיצות · ✓ הפטיש ירד

const RADIO_GROUP = 77
const PROJECT = "speed"            // חייב להיות כמו RADIO_PROJECT ב-lib/config.js

const BUTTON = DigitalPin.P1        // הכפתור האדום הגדול (גם כפתור A עובד)
const PRESSED = 1                   // אם נספרות לחיצות בלי ללחוץ / לא נספר כלום — שנו ל-0
const SERVO = AnalogPin.P2          // הסרבו של הפטיש

// ---- כיוון הפטיש: משנים אחרי שמרכיבים ----
const REST_ANGLE = 90               // הפטיש למעלה (מנוחה)
const HIT_ANGLE = 20                // הפטיש למטה, על ה"כפתור" שמול הטלפון
const SWING_MS = 350                // כמה זמן לוקח לפטיש לרדת (עד שהוא פוגע)
const HOLD_MS = 900                 // כמה זמן הפטיש נשאר למטה לפני שעולה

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

function hammer() {
    pins.servoWritePin(SERVO, HIT_ANGLE)
    basic.pause(SWING_MS)
}
function hammerUp() {
    basic.pause(HOLD_MS)
    pins.servoWritePin(SERVO, REST_ANGLE)
}

function showIdle() { basic.showIcon(IconNames.Asleep, 0) }

radio.onReceivedString(function (msg: string) {
    const now = input.runningTime()
    if (msg == lastMsg && now - lastMsgTime < 1000) return   // כל הודעה מגיעה פעמיים
    lastMsg = msg
    lastMsgTime = now
    if (msg.indexOf(PROJECT + ":GO") == 0) {
        let secs = parseInt(msg.substr(PROJECT.length + 3))
        if (!(secs >= 1 && secs <= 9)) secs = 3
        count = 0
        endTime = input.runningTime() + secs * 1000
        counting = true
        basic.showIcon(IconNames.Triangle, 0)
    } else if (msg == PROJECT + ":TEST") {
        control.inBackground(function () {
            hammer()
            hammerUp()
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
        hammer()                                   // הפטיש יורד
        radio.sendString(PROJECT + ":R" + count)   // התוצאה — ברגע שהפטיש פוגע
        basic.pause(30)
        radio.sendString(PROJECT + ":R" + count)
        basic.showIcon(IconNames.Yes, 0)
        hammerUp()
        showIdle()
    }
    basic.pause(3)
})

pins.servoWritePin(SERVO, REST_ANGLE)
showIdle()
