/**
 * StudyHub Course Registry
 * Yeni bir yerleşik ders eklemek için bkz: AI_COURSE_SPEC.md
 */
window.STUDYHUB_COURSES = [
  window.COURSE_MAT203
];

/**
 * Built-in Diagnostic Wizard Registry (lessonId -> building-block array)
 */
window.STUDYHUB_WIZARDS = Object.assign(
  {},
  window.MAT203_WIZARD || {}
);

window.STUDYHUB_UPCOMING = [
  {
    code: '+ YENİ',
    title: 'Yeni Ders Paketi Ekle',
    description: 'Yukarıdaki "Ders Paketi İçe Aktar" butonuyla kendi JSON rotanızı tarayıcınıza ekleyebilirsiniz.'
  }
];
