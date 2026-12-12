(function () {
  'use strict';
  // Only verified catalogue-topic matches; an absent mapping must not invent one.
  const topics = {
    '4|matematik|kesirler': 'fraction',
    '4|matematik|carpma': 'multiply',
    '4|matematik|alan-olcme': 'area',
    '4|matematik|cevre-olcme': 'area',
    '4|matematik|veri': 'chart',
    '4|matematik|zaman-olcme': 'clock',
    '4|fen-bilimleri|basit-elektrik-devreleri': 'circuit'
  };
  function workshop(grade, subject, topic) {
    const tool = topics[[Number(grade), subject, topic].join('|')];
    if (!tool) return null;
    return '/ogren/index.html?' + new URLSearchParams({ arac: tool, sinif: String(grade), ders: subject, konu: topic });
  }
  window.TestCozLearningLinks = { workshop };
})();
