// ===== הגדרות המשחק =====
// זה הקובץ היחיד שצריך לערוך לפני ההעלאה ל-GitHub.

window.FAIR_CONFIG = {
  // מפתח Ably מוגבל (Publish + Subscribe בערוץ exhibit:*).
  // לעולם לא את מפתח ה-Root!
  ABLY_KEY: "Wc7oNQ.mefj8A:v3_KLDZcVkr9r-iHpZzQGKwCB9Z-7rXz73U_jQuouRQ",

  // שם הערוץ ב-Ably. חייב להתאים להגבלת הערוצים של המפתח (exhibit:*).
  CHANNEL: "exhibit:striker",

  // שם הפרויקט בהודעות הרדיו: "striker:WIN". עד 10 אותיות קטנות באנגלית.
  // חייב להיות זהה ל-PROJECT בתוכנית של מיקרו:ביט הרטט.
  RADIO_PROJECT: "striker",

  // תמונת הפרס במסך הניצחון. ריק = הדובי המצויר.
  // כדי להשתמש בתמונה משלכם: העלו אותה לתיקייה הראשית של הריפו וכתבו את שמה, למשל "prize.png"
  PRIZE_IMAGE: "",

  // כמה שניות יש לכל שחקן
  GAME_SECONDS: 40,
};
