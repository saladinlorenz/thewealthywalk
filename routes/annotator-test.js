const express = require('express');
const mongoose = require('mongoose');
const { publicTest, gradeTest, specialties } = require('../lib/annotation-tests');
const { databaseReady, recordTestResult } = require('../lib/application-store');

const router = express.Router();

function renderTest(req, res, specialty, result, applicantId = '') {
  const selected = specialties.includes(specialty) ? specialty : 'image';
  return res.render('annotator-test', {
    meta: { title: req.t.annotatorTests.title, description: req.t.annotatorTests.description, noindex: true },
    specialty: selected,
    questions: publicTest(selected, req.locale),
    result,
    applicantId
  });
}

router.get('/annotator-test', (req, res) => renderTest(req, res, req.query.specialty, null, req.query.applicant || ''));
router.post('/annotator-test', async (req, res) => {
  const specialty = req.body?.specialty;
  if (!specialties.includes(specialty)) return renderTest(req, res, 'image', { invalid: true });
  const result = gradeTest(specialty, req.body);
  const applicantId = typeof req.body?.applicant === 'string' ? req.body.applicant : '';
  if (applicantId && mongoose.isValidObjectId(applicantId) && databaseReady()) {
    try {
      await recordTestResult(applicantId, specialty, result.percent, req.body);
      result.saved = true;
    } catch (error) {
      console.error('Annotator test result persistence failed:', error.message);
    }
  }
  return renderTest(req, res, specialty, result, applicantId);
});

module.exports = router;
