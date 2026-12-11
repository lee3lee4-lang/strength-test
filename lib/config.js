// ===== הגדרות המשחק "Test Your Speed / מבחן מהירות" =====
// זה הקובץ שעורכים כדי לכוונן את המשחק. אחרי שינוי: Commit, לחכות כמה דקות, לרענן.

window.FAIR_CONFIG = {
  // מפתח Ably מוגבל (Publish + Subscribe בערוץ exhibit:*). לעולם לא מפתח Root!
  ABLY_KEY: "Wc7oNQ.mefj8A:v3_KLDZcVkr9r-iHpZzQGKwCB9Z-7rXz73U_jQuouRQ",

  // ערוץ Ably. חייב להתאים להגבלת הערוצים של המפתח (exhibit:*).
  CHANNEL: "exhibit:speed",

  // שם הפרויקט בהודעות הרדיו ("speed:GO3"). חייב להיות זהה ל-PROJECT בתוכנית של המיקרו:ביט שבלוח.
  RADIO_PROJECT: "speed",

  // כמה שניות לוחצים על הכפתור האדום (1–9)
  PRESS_SECONDS: 5,

  // כמה לחיצות = איזה גובה של הדיסקית (0 = למטה, 1 = הפעמון). המבקרים לא רואים את המספרים האלה.
  // הנקודה האחרונה היא הניצחון. בין הנקודות הגובה עולה בהדרגה.
  PRESS_CURVE: [
    [0, 0],
    [8, 1 / 3],
    [16, 0.6],
    [25, 1],       // 25 לחיצות ומעלה = הפעמון, ניצחון
  ],

  // הרמות (השלטים על המגדל), מלמטה למעלה: [מכמה לחיצות, שם, פרס, הערה סרקסטית במסך הסיום]
  // פרסים: "snail" חילזון · "teddy" דובי · "squirrel" סנאי. (המנצח מקבל תמיד את הארנב.)
  PLAQUES: [
    [4,  "Snail",          "snail",    "Slow and steady wins the race. Not this one, though."],
    [9,  "Quick",          "teddy",    "Quick! Well... quick-ish."],
    [15, "Fast",           "squirrel", "Fast. The bell is still waiting."],
    [20, "Fast & Furious", "squirrel", "Plenty of furious. A little short on fast."],
  ],
  // מי שלא הגיע אפילו לשלט הראשון
  BELOW_ALL: ["snail", "Did you press the button, or just say hi to it?"],

  // שמות הפרסים כפי שהם מופיעים במסך ("You won the ...")
  PRIZE_NAMES: { snail: "Circus Snail", teddy: "Bandana Teddy", squirrel: "Dapper Squirrel", rabbit: "Racing Rabbit" },

  // תמונת הפרס במסך הניצחון. ריק = הדובי המצויר. לתמונה משלכם: העלו לתיקייה הראשית וכתבו את שמה, למשל "prize.png"
  PRIZE_IMAGE: "",
};
