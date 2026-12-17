import { Router } from 'express';
import Subscriber from '../models/Subscriber.js';

const router = Router();

// POST /api/subscribers – join the waitlist
router.post('/', async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const subscriber = await Subscriber.create({ name, email });
    res.status(201).json({ message: 'You are on the list!', id: subscriber._id });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'This email is already subscribed' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: 'Something went wrong' });
  }
});

// GET /api/subscribers/count – public counter for the landing page
router.get('/count', async (req, res) => {
  try {
    const count = await Subscriber.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

export default router;
