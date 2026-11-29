/* ============================================================
   projects.js — הקובץ היחיד שצריך לערוך כדי להוסיף פרויקט

   כל פרויקט הוא אובייקט אחד ב-PROJECTS, ולידו שרטוט אחד
   באותו אינדקס ב-DRAWINGS. שמור על אותו סדר בשני המערכים.
   ============================================================ */

/* ============================================================
   נתוני הפרויקטים — כאן מחליפים לפרויקטים האמיתיים של נעם
   ============================================================ */
/* `year`  — שנת הלימודים שבה נעשה הפרויקט, מוצג בתג שליד שם הפרויקט.
   `grade` — הציון על הפרויקט (מספר 0–100), מוצג בתג המודגש.
             אם מציבים null, התג פשוט לא יוצג.                        */
const PROJECTS = [
  { 
    name: 'פרוייקט גמר - Harmony מרכז למחול', 
    year: 'ג', 
    grade: null, // אפשר לשנות לציון (למשל 95) או להשאיר null כדי להסתיר
    sheet: 'A-01', 
    meta: '', 
    pdf: 'projects/01-project.pdf' 
  },
  { 
    name: 'ספריה', 
    year: 'ב', 
    grade: null, 
    sheet: 'A-02', 
    meta: '', 
    pdf: 'projects/02-project.pdf' 
  },
  { 
    name: 'we work', 
    year: 'ב', 
    grade: null, 
    sheet: 'A-03', 
    meta: '', 
    pdf: 'projects/03-project.pdf' 
  },
  { 
    name: 'מעונות סטודנטים', 
    year: 'א', 
    grade: null, 
    sheet: 'A-04', 
    meta: '', 
    pdf: 'projects/04-project.pdf' 
  },
  { 
    name: 'ליווי עיצוב פנים עבור משפחת אידן-וייס', 
    year: '', // אין תג שנה — זה לא פרויקט לימודים
    grade: null, 
    sheet: 'A-05', 
    meta: '', 
    pdf: 'projects/05-project.pdf' 
  }
];

const DRAWINGS = [
/* 01 — שרטוט לפרויקט 01 */
`<g stroke-width=".8" opacity=".45"><path d="M42 44 L358 66 L340 274 L64 254 Z" stroke-dasharray="7 3 1.5 3"/></g>
 <g stroke-width="1" opacity=".55">
 <circle cx="108" cy="52" r="5"/><circle cx="134" cy="54" r="5"/><circle cx="160" cy="56" r="5"/>
 <circle cx="186" cy="58" r="5"/><circle cx="212" cy="60" r="5"/><circle cx="238" cy="61" r="5"/>
 <circle cx="264" cy="63" r="5"/><circle cx="290" cy="65" r="5"/></g>
 <g stroke-width="2.4"><path d="M96 78 H288 V150 H96 Z"/></g>
 <g stroke-width="1.2"><path d="M146 78 V150"/><path d="M238 78 V150"/></g>
 <g stroke-width="1"><path d="M170 94 h44 v40 h-44 z"/><path d="M192 94 V134"/><path d="M170 114 H214"/>
 <path d="M108 90 h26 v22 h-26 z"/><path d="M250 90 h26 v22 h-26 z"/>
 <path d="M108 122 h26 v18 h-26 z"/><path d="M250 122 h26 v18 h-26 z"/></g>
 <g stroke-width="2.4"><path d="M252 172 H330 V246 H252 Z"/></g>`,

/* 02 — שרטוט לפרויקט 02 */
`<g stroke-width=".8" opacity=".45"><path d="M40 40 H360 V270 H40 Z" stroke-dasharray="7 3 1.5 3"/></g>
 <g stroke-width="2.4"><path d="M80 80 H320 V230 H80 Z"/></g>
 <g stroke-width="1.2"><path d="M160 80 V230"/><path d="M240 80 V230"/><path d="M80 155 H320"/></g>`,

/* 03 — שרטוט לפרויקט 03 */
`<g stroke-width=".8" opacity=".45"><path d="M40 60 L360 40 V260 L40 270 Z" stroke-dasharray="7 3 1.5 3"/></g>
 <g stroke-width="2.4"><path d="M90 100 H210 V220 H90 Z"/><path d="M230 90 H320 V200 H230 Z"/></g>
 <g stroke-width="1"><circle cx="150" cy="160" r="22"/><path d="M230 145 H320"/></g>`,

/* 04 — שרטוט לפרויקט 04 */
`<g stroke-width=".8" opacity=".45"><path d="M40 40 H360 V270 H40 Z" stroke-dasharray="7 3 1.5 3"/></g>
 <g stroke-width="2.4"><path d="M100 90 H300 V220 H100 Z"/></g>
 <g stroke-width="1"><path d="M100 155 H300"/><path d="M200 90 V220"/></g>`,

/* 05 — שרטוט לפרויקט 05 (מוצג כל עוד אין תמונה) */
`<g stroke-width=".8" opacity=".45"><path d="M40 40 H360 V270 H40 Z" stroke-dasharray="7 3 1.5 3"/></g>
 <g stroke-width="2.4"><path d="M70 70 H330 V240 H70 Z"/></g>
 <g stroke-width="1.2"><path d="M200 70 V240"/><path d="M70 160 H200"/><path d="M250 240 V180 H330"/></g>
 <g stroke-width="1"><path d="M95 95 h70 v40 h-70 z"/><path d="M225 100 h80 v50 h-80 z"/></g>`
];
