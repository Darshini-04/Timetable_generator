import express from 'express';
import GlobalParams from '../models/GlobalParams.js';

const router = express.Router();

// Get global parameters
router.get('/', async (req, res) => {
  try {
    let params = await GlobalParams.findOne();
    if (!params) {
      // Create default params if none exist
      params = new GlobalParams();
      await params.save();
    }
    res.json(params);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update global parameters
router.put('/', async (req, res) => {
  try {
    let params = await GlobalParams.findOne();
    if (!params) {
      params = new GlobalParams(req.body);
    } else {
      Object.assign(params, req.body);
    }
    await params.save();
    res.json(params);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
