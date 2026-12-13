const express = require('express');
const { publicTest, gradeTest, specialties } = require('../lib/annotation-tests');

const router = express.Router();

function renderTest(req, res, specialty, result) {
  const selected = specialties.includes(specialty) ? specialty : 'image';
  return res.render('annotator-test', {
    meta: { title: req.t.annotatorTests.title, description: req.t.annotatorTests.description, noindex: true },
    specialty: selected,
    questions: publicTest(selected, req.locale),
    result
  });
}

router.get('/annotator-test', (req, res) => renderTest(req, res, req.query.specialty, null));
router.post('/annotator-test', (req, res) => {
  const specialty = req.body?.specialty;
  if (!specialties.includes(specialty)) return renderTest(req, res, 'image', { invalid: true });
  return renderTest(req, res, specialty, gradeTest(specialty, req.body));
});

module.exports = router;
