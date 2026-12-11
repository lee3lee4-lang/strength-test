// ===== Test Your Speed — המיקרו:ביט שמתחת ללוח (כפתור Digital Push Button V2 + סרבו SG5010) =====
// הדביקו ב-MakeCode במצב JavaScript, בפרויקט חדש וריק.
//
// הפטיש עושה את תנועת ה-90° תמיד, אחרי שמפסיקים ללחוץ:
//   • במשחק (הטלפון התחיל סבב, הגיע "speed:GO5"): סופר 5 שניות, ובסוף הזמן ← הפטיש.
//   • בלי משחק (לחיצות על הכפתור בלבד): הלחיצה הראשונה מתחילה סבב, וכשלא לוחצים
//     שנייה אחת (STOP_AFTER_MS) ← הפטיש. כך אפשר לבדוק את הכפתור והסרבו בלי טלפון ובלי מחשב.
//
// אחרי הלחיצות: חצי שנייה הפסקה ← הסרבו 90° למטה (מהר) ← שנייה אחרי שהסרבו התחיל: שולח "speed:R37"
// (37 לחיצות) ← בטלפון הדיסקית קופצת. בינתיים הסרבו חוזר 90° למעלה — לאט.
//
// מסך: 💤 מחכה · כל לחיצה מהבהבת נקודה למטה באמצע (ככה רואים שהכפתור עובד) · ▶ סבב רץ · ✓ הפטיש סיים
//
// רדיו (קבוצה 77) — מקבל: speed:GO5, speed:TEST · שולח: speed:C12 (מונה), speed:R37 (סוף)

const RADIO_GROUP = 77
const PROJECT = "speed"            // חייב להיות כמו RADIO_PROJECT ב-lib/config.js

const BUTTON = DigitalPin.P1        // DFRobot Digital Push Button V2 (גם כפתור A של המיקרו:ביט עובד)
const PRESSED = 1                   // הכפתור נותן 1 כשלוחצים. נספר בלי ללחוץ / לא נספר כלום? שנו ל-0
const SERVO = AnalogPin.P2          // הסרבו SG5010

// ---- הפטיש ----
const REST_ANGLE = 0                // למעלה (מנוחה)
const HIT_ANGLE = 90                // למטה = 90° מהמנוחה. זז לכיוון הלא נכון? REST_ANGLE = 180, HIT_ANGLE = 90
const PAUSE_MS = 500                // הפסקה אחרי סוף הלחיצות, לפני שהפטיש יורד
const SWING_MS = 550                // זמן תנועה של 90° למטה. הפטיש לא מגיע עד הסוף? הגדילו
const DOWN_MS = 300                 // כמה זמן הפטיש נשאר למטה
const RETURN_MS = 1500              // כמה זמן לוקחת החזרה למעלה (יותר = לאט יותר)
const RESULT_AFTER_MS = 1000        // הדיסקית בטלפון קופצת שנייה אחרי שהסרבו התחיל לזוז
const STOP_AFTER_MS = 1000          // בלי משחק: כמה זמן בלי לחיצה = "הפסיקו ללחוץ"

radio.setGroup(RADIO_GROUP)
radio.setTransmitPower(7)
pins.setPull(BUTTON, PRESSED == 1 ? PinPullMode.PullDown : PinPullMode.PullUp)

const IDLE = 0
const GAME = 1                      // סבב שהטלפון התחיל
const FREE = 2                      // סבב שהתחיל מלחיצה על הכפתור
let mode = IDLE
let count = 0
let endTime = 0
let lastPress = 0
let wasPressed = false
let lastEdge = 0
let lastMsg = ""
let lastMsgTime = 0

function showIdle() { basic.showIcon(IconNames.Asleep, 0) }

// יורד מהר, מחכה למטה, וחוזר לאט (צעד קטן כל כמה אלפיות שנייה)
function swingHammer() {
    pins.servoWritePin(SERVO, HIT_ANGLE)     // יורד 90°
    basic.pause(SWING_MS + DOWN_MS)
    // חזרה חלקה: מעלה אחת בכל צעד
    const steps = Math.abs(REST_ANGLE - HIT_ANGLE)
    const dir = REST_ANGLE > HIT_ANGLE ? 1 : -1
    const stepMs = Math.max(5, Math.idiv(RETURN_MS, steps))
    for (let i = 1; i <= steps; i++) {
        pins.servoWritePin(SERVO, HIT_ANGLE + dir * i)
        basic.pause(stepMs)
    }
}

function finish() {
    mode = IDLE
    basic.pause(PAUSE_MS)                       // חצי שנייה הפסקה
    control.inBackground(function () { swingHammer() })   // הפטיש: למטה, ובחזרה לאט
    basic.pause(RESULT_AFTER_MS)                // שנייה אחרי שהסרבו התחיל…
    radio.sendString(PROJECT + ":R" + count)    // ← בטלפון הדיסקית קופצת
    basic.pause(30)
    radio.sendString(PROJECT + ":R" + count)
    basic.showIcon(IconNames.Yes, 0)
    basic.pause(SWING_MS + DOWN_MS + RETURN_MS - RESULT_AFTER_MS + 300)   // מחכים שהפטיש יחזור
    showIdle()
    wasPressed = pins.digitalReadPin(BUTTON) == PRESSED || input.buttonIsPressed(Button.A)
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
        mode = GAME
        basic.showIcon(IconNames.Triangle, 0)
    } else if (msg == PROJECT + ":TEST") {
        control.inBackground(function () { swingHammer() })
    }
})

basic.forever(function () {
    const now = input.runningTime()
    const pressed = pins.digitalReadPin(BUTTON) == PRESSED || input.buttonIsPressed(Button.A)
    // לחיצה = רגע הלחיצה, עם הגנה מרעידות (25ms)
    if (pressed && !wasPressed && now - lastEdge > 25) {
        lastEdge = now
        led.plot(2, 4)                          // רואים שהכפתור עובד
        if (mode == GAME && now < endTime) {
            count += 1
            radio.sendString(PROJECT + ":C" + count)
        } else if (mode == IDLE) {
            mode = FREE                         // לחיצה בלי משחק: מתחילים סבב
            count = 1
            lastPress = now
            basic.showIcon(IconNames.Triangle, 0)
            led.plot(2, 4)
        } else if (mode == FREE) {
            count += 1
            lastPress = now
        }
    }
    if (!pressed && wasPressed) led.unplot(2, 4)
    wasPressed = pressed

    if (mode == GAME && now >= endTime) finish()
    else if (mode == FREE && now - lastPress >= STOP_AFTER_MS) finish()
    basic.pause(3)
})

pins.servoWritePin(SERVO, REST_ANGLE)
showIdle()
