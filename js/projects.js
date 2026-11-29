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
    name: 'פרויקט גמר', 
    year: 'ג', 
    grade: null, // אפשר לשנות לציון (למשל 95) או להשאיר null כדי להסתיר
    sheet: 'A-01', 
    meta: '', 
    pdf: 'projects/01-project.pdf' 
  },
  { 
    name: 'פרויקט שנה ב׳', 
    year: 'ב', 
    grade: null, 
    sheet: 'A-02', 
    meta: '', 
    pdf: 'projects/02-project.pdf' 
  },
  { 
    name: 'פרויקט שנה א׳', 
    year: 'א', 
    grade: null, 
    sheet: 'A-03', 
    meta: '', 
    pdf: 'projects/03-project.pdf' 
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
 <g stroke-width="2.4"><path d="M252 172 H330 V246
