// ===== מבחן הכוח — מיקרו:ביט עם מנוע הרטט (על השילד) =====
// רוטט כשמישהו מנצח במשחק (הודעת רדיו "striker:WIN"),
// וגם בכל לחיצה על כפתור A או על הכפתור שמחובר ל-P1 — לא משנה מה קורה במשחק.
// הדביקו ב-MakeCode במצב JavaScript, בפרויקט חדש וריק.
//
// מסך: 💤 מחכה · ≋ רוטט

const RADIO_GROUP = 77
const PROJECT = "striker"          // חייב להיות כמו RADIO_PROJECT ב-lib/config.js

const MOTOR = AnalogPin.P2          // מודול הרטט
const BUTTON = DigitalPin.P1        // הכפתור
const PRESSED = 1                   // אם הרטט מתחיל לבד / הכפתור לא עושה כלום — שנו ל-0
const STRENGTH = 1023               // עוצמת הרטט: 0 … 1023

// דפוסי רטט באלפיות שנייה: פועל, מנוחה, פועל, מנוחה, ...
const WIN_PATTERN = [700, 150, 700, 150, 1800]
const BUTTON_PATTERN = [1200]

radio.setGroup(RADIO_GROUP)
pins.setPull(BUTTON, PRESSED == 1 ? PinPullMode.PullDown : PinPullMode.PullUp)

let buzzing = false
let lastMsg = ""
let lastMsgTime = 0
let wasPressed = false

function motor(on: boolean) {
    pins.analogWritePin(MOTOR, on ? STRENGTH : 0)
}

function showIdle() {
    basic.showIcon(IconNames.Asleep, 0)     // 0 = בלי השהיה אחרי הציור
}

function showBuzz() {
    basic.showLeds(`
        # . # . #
        . # . # .
        # . # . #
        . # . # .
        # . # . #
        `, 0)
}

function vibrate(pattern: number[]) {
    if (buzzing) return
    buzzing = true
    motor(true)                 // קודם המנוע — מיד, בלי לחכות למסך
    showBuzz()
    for (let i = 0; i < pattern.length; i++) {
        motor(i % 2 == 0)
        basic.pause(pattern[i])
    }
    motor(false)
    buzzing = false
    showIdle()
}

// הודעות רדיו מה-gateway (כל הודעה מגיעה פעמיים — מתעלמים מהעותק)
radio.onReceivedString(function (msg: string) {
    const now = input.runningTime()
    if (msg == lastMsg && now - lastMsgTime < 1000) return
    lastMsg = msg
    lastMsgTime = now
    if (msg == PROJECT + ":WIN") {
        control.inBackground(function () { vibrate(WIN_PATTERN) })
    }
})

// כפתור A או הכפתור ב-P1 — מגיב ברגע הלחיצה (לא בשחרור).
// החזקה לא מפעילה שוב ושוב.
basic.forever(function () {
    const pressed = pins.digitalReadPin(BUTTON) == PRESSED || input.buttonIsPressed(Button.A)
    if (pressed && !wasPressed) {
        control.inBackground(function () { vibrate(BUTTON_PATTERN) })
    }
    wasPressed = pressed
    basic.pause(20)
})

motor(false)
showIdle()
