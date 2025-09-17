import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import puppeteer from "puppeteer";
import sanitizeHtml from "sanitize-html";
import dotenv from "dotenv";



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/cv_editor";


const app = express();
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Connexion MongoDB
await mongoose.connect(MONGO_URI);
const currentUsername="anas";


const CvSchema = new mongoose.Schema({
  education: { type: String },
  skills: { type: String },
  profile: { type: String },
  languages: { type: String },
  interests: { type: String },
  experience: { type: String },
  projects: { type: String},
  contact: { type: String },
  created_at: {
    type: Date, default:Date.now()
  },
  username: {type: String, default: "anas"},
  content: String
});

const CvSection = mongoose.model("CvSection", CvSchema);

console.log('CvSection', CvSection);

const cv =  {
  'education': "",
  'skills': "",
  'profile': "",
  'languages': "",
  'interests': "",
  'experience': "",
  'projects': "",
  'contact': "",
}
function refreshCvData(d){
  cv['education'] = d.education;
  cv['skills'] = d.skills;
  cv['profile'] = d.profile;
  cv['languages'] = d.languages;
  cv['interests'] = d.interests;
  cv['experience'] = d.experience;
  cv['projects'] = d.projects;
  cv['contact'] = d.contact;
}

app.get('/about.html', async(req, res) => {

  const docs = await CvSection.findOne({username: currentUsername});

  refreshCvData(docs);
  res.json(cv);

  res.send('about.html')
})

// Sauvegarder CV
app.post("/save-cv", async (req, res) => {
  try {
    const data = req.body;
    
// sanitize options: autoriser balises utiles pour CV (p, ul, li, strong, em, h2.., a, img si tu veux)
    const sanitizeOptions = {
      allowedTags: ['h1','h2','h3','h4','h5','h6','p','ul','ol','li','strong','em','a','img','div','span','br','hr'],
      allowedAttributes: {
        'a': ['href','target','rel'],
        'img': ['src','alt','width','height'],
        '*': ['style', 'class']
      },
      allowedSchemesByTag: { img: ['http','https','data'], a: ['http','https','mailto'] }
    };
  // upsert each section
    const payload ={};
    const promises = Object.entries(data).map(async ([section, html]) => {
      const clean = sanitizeHtml(html, sanitizeOptions);
      payload[section]=clean;
    });
    payload['created_at'] =  Date.now();
    payload['username'] = currentUsername;

    await CvSection.updateOne({username: currentUsername},payload,{ upsert: true });

    res.json({ success: true });


    /*
    for (const [block, content] of Object.entries(data)) {
        const t = sanitizeHtml(content);
        
      await CvSection.updateOne({ section: block }, { content: t }, {created_at: Date.now()}, {user_name: "anas"}, { upsert: true });
    }

    res.json({ success: true });
  */

    } catch (err) {
    console.error("Erreur sauvegarde:", err);
    res.status(500).json({ error: "Erreur lors de la sauvegarde" });
  }
});

// Récupérer CV
app.get("/get-cv", async (req, res) => {
  const docs = await CvSection.findOne({username: currentUsername});

  refreshCvData(docs);
  res.json(cv);

});

// Export PDF via Puppeteer
app.get("/export-pdf", async (req, res) => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Charger la page d'impression dédiée
    await page.goto(`http://localhost:${PORT}/print.html`, {
      waitUntil: "networkidle0"
    });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "20mm", bottom: "20mm", left: "15mm", right: "15mm" }
    });

    await browser.close();

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=cv.pdf",
      "Content-Length": pdfBuffer.length
    });

    res.send(pdfBuffer);
  } catch (err) {
    console.error("Erreur export PDF:", err);
    res.status(500).send("Erreur export PDF");
  }
});
// Lancer serveur
app.listen(3000, () => console.log("✅ Serveur lancé sur http://localhost:${PORT}"));
