const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
const upload = multer({ dest: path.join(__dirname, 'uploads/') });
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());
app.use('/_sdk', express.static(path.join(__dirname, 'public', '_sdk')));
app.use('/maturity-assessment-customer-frontend', express.static(path.join(__dirname, 'public', 'maturity-assessment-customer-frontend')));
app.use('/maturity-assessment-admin-frontend', express.static(path.join(__dirname, 'public', 'maturity-assessment-admin-frontend')));
app.use('/customer', (req, res) => res.redirect('/maturity-assessment-customer-frontend'));
app.use('/admin', (req, res) => res.redirect('/maturity-assessment-admin-frontend'));
app.get('/', (req, res) => {
  res.redirect('/maturity-assessment-admin-frontend');
});

const assessments = [
  {
    id: 'asm-001',
    company_name: 'VoltTech Industries',
    sector: 'Utilities',
    maturity_level: 4,
    average_score: 4,
    assessment_date: '2026-04-08',
    status: 'Afgerond',
    report_suggestion: 'Het AI-voorstel benadrukt verbetering in datagedreven besluitvorming en procesautomatisering voor snellere compliance.',
    spider_scores: {
      Strategie: 80,
      Beleid: 72,
      'Planning / Roadmap': 75,
      Architectuur: 70,
      'Plan voor behandeling en beperking van risico's (inclusief risicoacceptatie)': 68,
      'Eigenaarschap, rollen, verantwoording en verantwoordelijkheid': 72,
      'Functiescheiding': 65,
      'Certificering, training en scholing': 70,
      'Afhankelijkheid van individuen': 58,
      'Super Users': 60,
      'Service level overeenkomst': 74,
      'Service level beheer': 71,
      'Risicobeheer van leveranciers': 69,
      'Interne beheersing bij derden': 66,
      'Bedrijfscontinuïteits-planning': 73,
      'Testen van Disaster recovery': 64,
      'Crisisbeheer': 62
    },
    validated_report: null,
    details: 'Deze organisatie werkt aan een gedocumenteerde aanpak en heeft een duidelijke roadmap voor verbetering.',
    last_updated: '2026-04-10'
  },
  {
    id: 'asm-002',
    company_name: 'Nauta Consulting',
    sector: 'Financial Services',
    maturity_level: 3,
    average_score: 3,
    assessment_date: '2026-03-26',
    status: 'In uitvoering',
    report_suggestion: 'AI raadt een validatie van IT-beveiliging en gebruikersacceptatie aan om de maturitycyclus te versnellen.',
    spider_scores: {
      Strategie: 68,
      Beleid: 64,
      'Planning / Roadmap': 66,
      Architectuur: 62,
      'Plan voor behandeling en beperking van risico's (inclusief risicoacceptatie)': 60,
      'Eigenaarschap, rollen, verantwoording en verantwoordelijkheid': 63,
      'Functiescheiding': 58,
      'Certificering, training en scholing': 61,
      'Afhankelijkheid van individuen': 55,
      'Super Users': 57,
      'Service level overeenkomst': 60,
      'Service level beheer': 58,
      'Risicobeheer van leveranciers': 59,
      'Interne beheersing bij derden': 56,
      'Bedrijfscontinuïteits-planning': 62,
      'Testen van Disaster recovery': 54,
      'Crisisbeheer': 53
    },
    validated_report: null,
    details: 'De kernprocessen zijn aanwezig maar er is nog onvoldoende structuur rondom risicoacceptatie en rapportage.',
    last_updated: '2026-03-29'
  },
  {
    id: 'asm-003',
    company_name: 'Greenfield Energy',
    sector: 'Energy',
    maturity_level: 2,
    average_score: 2,
    assessment_date: '2026-04-12',
    status: 'In afwachting van rapport',
    report_suggestion: 'Het AI-rapport stelt een roadmap voor naar meer maturity in security en stakeholder governance.',
    spider_scores: {
      Strategie: 55,
      Beleid: 48,
      'Planning / Roadmap': 50,
      Architectuur: 45,
      'Plan voor behandeling en beperking van risico's (inclusief risicoacceptatie)': 42,
      'Eigenaarschap, rollen, verantwoording en verantwoordelijkheid': 47,
      'Functiescheiding': 40,
      'Certificering, training en scholing': 43,
      'Afhankelijkheid van individuen': 38,
      'Super Users': 41,
      'Service level overeenkomst': 46,
      'Service level beheer': 44,
      'Risicobeheer van leveranciers': 39,
      'Interne beheersing bij derden': 37,
      'Bedrijfscontinuïteits-planning': 45,
      'Testen van Disaster recovery': 35,
      'Crisisbeheer': 33
    },
    validated_report: null,
    details: 'Er zijn veel kansen voor verbetering in planning, certificering en risicobeheer van leveranciers.',
    last_updated: '2026-04-12'
  }
];

app.get('/api/assessments', (req, res) => {
  const summary = assessments.map(({ id, company_name, average_score, maturity_level, assessment_date, status }) => ({
    id,
    company_name,
    average_score,
    maturity_level,
    assessment_date,
    status
  }));
  res.json(summary);
});

app.get('/api/assessments/:id', (req, res) => {
  const assessment = assessments.find(a => a.id === req.params.id);
  if (!assessment) return res.status(404).json({ error: 'Assessment not found' });
  res.json(assessment);
});

app.get('/api/assessments/:id/report/download', (req, res) => {
  const assessment = assessments.find(a => a.id === req.params.id);
  if (!assessment) return res.status(404).json({ error: 'Assessment not found' });

  const content = [
    `Digital Maturity Assessment - ${assessment.company_name}`,
    `Datum: ${assessment.assessment_date}`,
    `Maturity score: ${assessment.average_score}`,
    `Niveau: ${assessment.maturity_level}`,
    `Status: ${assessment.status}`,
    '',
    'AI-voorstel:',
    assessment.report_suggestion,
    '',
    'Spiderchart scores:'
  ];
  Object.entries(assessment.spider_scores).forEach(([key, value]) => {
    content.push(`${key}: ${value}`);
  });

  res.setHeader('Content-Disposition', `attachment; filename="Assessment_${assessment.id}.txt"`);
  res.setHeader('Content-Type', 'text/plain');
  res.send(content.join('
'));
});

app.listen(PORT, () => {
  console.log(`Backend gestart op http://localhost:${PORT}`);
});
