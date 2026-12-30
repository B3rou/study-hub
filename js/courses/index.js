/**
 * StudyHub Course Registry
 * Yeni bir yerleşik ders eklemek için bkz: AI_COURSE_SPEC.md
 */
window.STUDYHUB_COURSES = [
  window.COURSE_MAT203,
  window.COURSE_BIL211,
  window.COURSE_MAT105
];

/**
 * Built-in Diagnostic Wizard Registry (lessonId -> building-block array)
 */
window.STUDYHUB_WIZARDS = Object.assign(
  {},
  window.MAT203_WIZARD || {},
  window.BIL211_WIZARD || {},
  window.MAT105_WIZARD || {}
);

/**
 * Built-in Reading Summary Registry (lessonId -> HTML text summary)
 */
window.STUDYHUB_NOTES = Object.assign(
  {},
  window.MAT203_NOTES || {},
  window.BIL211_NOTES || {},
  window.MAT105_NOTES || {}
);

/**
 * Built-in Per-Lesson Practice Question Registry (lessonId -> question array)
 */
window.STUDYHUB_PRACTICE = Object.assign(
  {},
  window.MAT203_PRACTICE || {},
  window.BIL211_PRACTICE || {},
  window.MAT105_PRACTICE || {}
);

/**
 * Built-in Final Practice Exam Registry (courseId -> exam sets object)
 */
window.STUDYHUB_EXAMS = {
  mat203: window.MAT203_EXAM,
  bil211: window.BIL211_EXAM,
  mat105: window.MAT105_EXAM
};

/**
 * Built-in Animated Story Mode Registry (courseId -> story object)
 */
window.STUDYHUB_STORIES = {
  bil211: window.BIL211_STORY,
  mat105: window.MAT105_STORY
};

/**
 * Built-in Video Timestamps Registry (youtubeVideoId -> [{ t: seconds, label: string }])
 */
window.STUDYHUB_TIMESTAMPS = Object.assign(
  {},
  window.MAT203_TIMESTAMPS || {}
);

/**
 * Built-in Per-Video Quick Summary Registry (youtubeVideoId -> { shortTab, html })
 */
window.STUDYHUB_VIDEO_SUMMARIES = Object.assign(
  {},
  window.MAT203_VIDEO_SUMMARIES || {},
  window.BIL211_VIDEO_SUMMARIES || {}
);

window.STUDYHUB_UPCOMING = [
  {
    code: '+ YENİ',
    title: 'Yeni Ders Paketi Ekle',
    description: 'Yukarıdaki "Ders Paketi İçe Aktar" butonuyla kendi JSON rotanızı tarayıcınıza ekleyebilirsiniz.'
  }
];
