// ===== Test Your Speed — מיקרו:ביט GATEWAY (מחובר ב-USB ללפטופ) =====
// מעביר הודעות: לפטופ (USB) → רדיו, ורדיו → לפטופ (USB).
// הדביקו ב-MakeCode במצב JavaScript, בפרויקט חדש וריק.
//
// מסך: ✓ = פועל · נקודה ימנית-עליונה מהבהבת כל 2 שניות (דופק)
//      נקודה ימנית-תחתונה = הלפטופ שלח משהו לרדיו
//      נקודה שמאלית-תחתונה = הודעת רדיו הועברה ללפטופ

const RADIO_GROUP = 77
// שורת רווחים אחרי כל הודעה: "דוחפת" אותה החוצה מיד (בלי זה שבב ה-USB מעכב הודעות קצרות)
const PAD = "                                                            "

radio.setGroup(RADIO_GROUP)
radio.setTransmitPower(7)
serial.redirectToUSB()
serial.setBaudRate(BaudRate.BaudRate115200)

let lastRadio = ""
let lastRadioTime = 0

function toLaptop(line: string) {
    serial.writeLine(line)
    serial.writeLine(PAD)
}

// משאיר רק תווים רגילים (בלי רווחים, \r וכו')
function clean(s: string): string {
    let out = ""
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i)
        if (c > 32 && c < 127) out = out + s.charAt(i)
    }
    return out
}

function blink(x: number, y: number) {
    led.plot(x, y)
    basic.pause(80)
    led.unplot(x, y)
}

// לפטופ → רדיו
serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    const line = clean(serial.readUntil(serial.delimiters(Delimiters.NewLine)))
    if (line.length == 0) return
    if (line == "PING") {
        toLaptop("gateway:ALIVE")
        return
    }
    if (line.length > 19 || line.indexOf(":") < 1) {
        toLaptop("gateway:BAD")
        return
    }
    radio.sendString(line)
    basic.pause(30)
    radio.sendString(line)      // פעמיים, ליתר ביטחון
    blink(4, 4)
})

// רדיו → לפטופ (בלי הכפילות)
radio.onReceivedString(function (msg: string) {
    const now = input.runningTime()
    if (msg == lastRadio && now - lastRadioTime < 500) return
    lastRadio = msg
    lastRadioTime = now
    toLaptop(clean(msg))
    blink(0, 4)
})

basic.showIcon(IconNames.Yes)

// דופק כל 2 שניות — כך הלפטופ יודע שה-gateway חי
basic.forever(function () {
    toLaptop("gateway:ALIVE")
    led.plot(4, 0)
    basic.pause(150)
    led.unplot(4, 0)
    basic.pause(1850)
})
