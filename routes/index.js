const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const latestArticles = [...req.t.blog.articles].filter(article => article.published !== false)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  res.render('index', { meta: req.t.meta.home, latestArticles });
});

router.get('/portfolio', (req, res) => {
  const { studio } = req.t;
  res.render('portfolio', {
    meta: { title: studio.portfolio, description: studio.portfolioIntro }
  });
});

router.get('/ai-lab', (req, res) => {
  res.render('ai-lab', {
    meta: { title: 'AI Lab', description: req.t.studio.labIntro }
  });
});

router.get('/project-brief', (req, res) => {
  const { studio, services } = req.t;
  const service = services.list.find(item => item.id === req.query.service);
  res.render('project-brief', {
    meta: { title: studio.briefTitle, description: studio.briefIntro },
    selectedService: service?.id
  });
});

router.route('/website-audit')
  .get((req, res) => renderAudit(req, res, [], false))
  .post((req, res) => {
    const answers = req.t.audit.checks.map((_, index) => req.body?.['check-' + index]);
    const complete = answers.every(answer => ['yes', 'no', 'unknown'].includes(answer));
    return renderAudit(req, res, answers, complete);
  });

function renderAudit(req, res, answers, showResults) {
  const audit = req.t.audit;
  const fix = audit.checks.filter((_, index) => answers[index] === 'no');
  const verify = audit.checks.filter((_, index) => answers[index] === 'unknown');
  return res.status(answers.length && !showResults ? 400 : 200).render('website-audit', {
    meta: { title: audit.title, description: audit.intro },
    answers,
    showResults,
    confirmed: answers.filter(answer => answer === 'yes').length,
    fix,
    verify
  });
}

module.exports = router;
