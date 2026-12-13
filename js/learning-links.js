(function () {
  'use strict';
  // Only verified catalogue-topic matches; an absent mapping must not invent one.
  const topics = {
    '1|matematik|geometrik-sekiller': 'geometry',
    '4|matematik|kesirler': 'fraction',
    '4|matematik|carpma': 'multiply',
    '4|matematik|alan-olcme': 'area',
    '4|matematik|cevre-olcme': 'area',
    '4|matematik|veri': 'chart',
    '4|matematik|zaman-olcme': 'clock',
    '4|fen-bilimleri|basit-elektrik-devreleri': 'circuit'
  };
  const toolFor = (grade, subject, topic) => topics[[grade, subject, topic].join('|')];
  const topicAnchor = topic => 'konu-' + topic;
  function workshop(grade, subject, topic) {
    const tool = toolFor(grade, subject, topic);
    if (!tool) return null;
    return '/ogren/index.html?' + new URLSearchParams({ arac: tool, sinif: String(grade), ders: subject, konu: topic });
  }
  function topicTests(grade, subject, topic, tool) {
    if (!tool || toolFor(grade, subject, topic) !== tool) return null;
    return '/ders/' + grade + '-sinif-' + subject + '.html#' + topicAnchor(topic);
  }
  window.TestCozLearningLinks = { workshop, toolFor, topicTests, topicAnchor };
})();
