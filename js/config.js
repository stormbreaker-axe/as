/* =========================================================
   CONFIG — the one place to change photographs and music.
   =========================================================
   HOW TO REPLACE A PHOTOGRAPH
   1. Put your file inside the "images" folder.
   2. Point "src" below at that file, e.g. "images/sendoff-photo.jpg".
   3. Set "src" to null to show the elegant placeholder box again.

   Only use real photographs of the two of you.
   ========================================================= */

const CONFIG = {

  /* ---- the day our relationship began (the live counter uses this) ----
     Format: year-month-day. Keep the time and +05:30 as they are.        */
  startDate: "2022-03-08T00:00:00+05:30",

  /* ---- single photographs (referenced in the page by data-asset) ---- */
  images: {
    "sendoff-photo": {
      src: "images/sendoff-photo.jpg",
      alt: "School send-off photograph",
      caption: "Send-off day. The last day we wore that uniform."
    },
    "zoo-photo": {
      src: "images/tenth-standard.jpg",
      alt: "Tenth standard, school tour photograph",
      caption: "Tenth standard. The school tour day."
    },
    "beach-photo": {
      src: "images/image5.jpeg",
      alt: "Tenth standard, school tour photograph",
      caption: "Tenth standard. The beach tour day."
    }
  },

  /* ---- our meetings (chapter seven) ---- */
  meetings: [
    {
      src: "images/meeting-01.webp",
      alt: "Ameen and Shehina together",
      caption: "One of the few photographs we have together."
    },
    {
      src: "images/meeting-02.webp",
      alt: "Ameen and Shehina, close together",
      caption: "A small photograph. A very big memory."
    },
    {
      src: "images/meeting-03.webp",
      alt: "Ameen and Shehina, outside",
      caption: "Kept private, and kept close."
    }
  ],

  /* ---- gallery: LITTLE FRAGMENTS OF FOREVER ----
     TO ADD A PHOTO, copy one line, change the file name and the caption:

       { src: "images/photo-06.jpg", alt: "Us", caption: "That evening." },

     "shape" is optional. Leave it out for a standing portrait.
     shape: "wide" shows a landscape photo whole (no crop).
     shape: "tall" shows a taller, narrow crop.
     The grid grows by itself, and the lightbox follows the same order.   */
  gallery: [
    { src: "images/sendoff-photo.jpg", alt: "School send-off day", caption: "Send-off day. The last day in that uniform.", shape: "wide" },
    { src: "images/tenth-standard.jpg", alt: "Tenth standard school tour", caption: "Tenth standard, on the school tour." },
    { src: "images/meeting-01.webp", alt: "Ameen and Shehina", caption: "The two of us, one ordinary day." },
    { src: "images/meeting-02.webp", alt: "Ameen and Shehina", caption: "You, leaning in. Me, not hiding the smile." },
    { src: "images/meeting-03.webp", alt: "Ameen and Shehina", caption: "Somewhere between school and now." },
    { src: "images/image1.png", alt: "Ameen and Shehina", caption: "The two of us, one ordinary day." },
    { src: "images/image3.png", alt: "Ameen and Shehina", caption: "Somewhere between school and now." },

  ],

  /* ---- meetings (chapter seven): same idea, add a line ---- */

  /* ---- music: add your own file, then it will play on click ----
     Leave src empty ("") if there is no song yet.                    */
  music: {
    src: "audio/our-song.mp3",
    title: "Our song"
  }
};
