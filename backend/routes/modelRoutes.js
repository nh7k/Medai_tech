import express from "express";
import { exec } from "child_process";

const router = express.Router();

// Generic function to call Python model scripts
const runModel = (scriptPath, res) => {
  exec(`python ${scriptPath}`, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).json({ error: stderr });
    }
    res.json({ output: stdout.trim() });
  });
};

// Routes for each AI model
router.post("/predict/lung", (req, res) => runModel("../models/lung_cancer/predict_lung.py", res));
router.post("/predict/brain", (req, res) => runModel("../models/brain_tumor/predict_brain.py", res));
router.post("/predict/skin", (req, res) => runModel("../models/skin_cancer/predict_skin.py", res));
router.post("/predict/pneumonia", (req, res) => runModel("../models/pneumonia/predict_pneumonia.py", res));

export default router;
