import express from 'express';
import { z } from 'zod';
import Festival from '../models/Festival.js';
import FestivalSettings from '../models/FestivalSettings.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/securityMiddleware.js';

const router = express.Router();

// Helper to get or create global settings
async function getOrCreateSettings() {
  let settings = await FestivalSettings.findOne();
  if (!settings) {
    settings = new FestivalSettings({
      autoEnabled: true,
      forcedFestival: null
    });
    await settings.save();
  }
  return settings;
}

// Zod Validation Schemas
const settingsBodySchema = {
  body: z.object({
    autoEnabled: z.boolean().optional(),
    forcedFestival: z.string().nullable().optional()
  })
};

const festivalBodySchema = z.object({
  id: z.string().min(1, 'Festival ID is required.'),
  name: z.string().min(2, 'Name is required.'),
  theme: z.string().min(2, 'Theme selector is required.'),
  coupon: z.string().optional().default(''),
  greeting: z.string().optional().default(''),
  particleType: z.enum(['marigold', 'sparkle', 'snowflake', 'heart', 'confetti', 'peacock']).default('confetti'),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Start date must be in YYYY-MM-DD format.'),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'End date must be in YYYY-MM-DD format.'),
  isActive: z.boolean().default(true)
});

// @route   GET /api/festivals
// @desc    Get all festivals (Public)
router.get('/', async (req, res, next) => {
  try {
    const festivals = await Festival.find().sort({ startDate: 1 });
    res.json(festivals);
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/festivals/settings
// @desc    Get global switcher settings (Public)
router.get('/settings', async (req, res, next) => {
  try {
    const settings = await getOrCreateSettings();
    res.json(settings);
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/festivals/settings
// @desc    Update global settings (Admin only)
router.put('/settings', authMiddleware, validateRequest(settingsBodySchema), async (req, res, next) => {
  const { autoEnabled, forcedFestival } = req.body;

  try {
    const settings = await getOrCreateSettings();
    if (autoEnabled !== undefined) settings.autoEnabled = autoEnabled;
    if (forcedFestival !== undefined) settings.forcedFestival = forcedFestival;

    const savedSettings = await settings.save();
    res.json(savedSettings);
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/festivals
// @desc    Create a new festival theme (Admin only)
router.post('/', authMiddleware, async (req, res, next) => {
  try {
    const validated = festivalBodySchema.parse(req.body);
    const { id, name, theme, coupon, greeting, particleType, startDate, endDate, isActive } = validated;

    const existing = await Festival.findOne({ id });
    if (existing) {
      return res.status(400).json({ message: `Festival with ID "${id}" already exists.` });
    }

    const newFestival = new Festival({
      id, name, theme, coupon, greeting, particleType, startDate, endDate, isActive
    });

    const saved = await newFestival.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/festivals/:id
// @desc    Update a specific festival theme (Admin only)
router.put('/:id', authMiddleware, async (req, res, next) => {
  try {
    const validated = festivalBodySchema.partial().parse(req.body);
    const { name, theme, coupon, greeting, particleType, startDate, endDate, isActive } = validated;

    const festival = await Festival.findOne({ id: req.params.id });
    if (!festival) {
      return res.status(404).json({ message: 'Festival not found.' });
    }

    if (name !== undefined) festival.name = name;
    if (theme !== undefined) festival.theme = theme;
    if (coupon !== undefined) festival.coupon = coupon;
    if (greeting !== undefined) festival.greeting = greeting;
    if (particleType !== undefined) festival.particleType = particleType;
    if (startDate !== undefined) festival.startDate = startDate;
    if (endDate !== undefined) festival.endDate = endDate;
    if (isActive !== undefined) festival.isActive = isActive;

    const updated = await festival.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/festivals/:id
// @desc    Delete a festival theme (Admin only)
router.delete('/:id', authMiddleware, async (req, res, next) => {
  try {
    const festival = await Festival.findOneAndDelete({ id: req.params.id });
    if (!festival) {
      return res.status(404).json({ message: 'Festival not found.' });
    }
    res.json({ message: 'Festival deleted successfully.' });
  } catch (error) {
    next(error);
  }
});

export default router;
