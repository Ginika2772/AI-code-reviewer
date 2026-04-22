const generateContent = require('../services/ai.service');
const CodeReview = require('../models/codeReview.model');

module.exports.getReview = async (req, res) => {
    const { code } = req.body;

    if (!code) {
        return res.status(400).json({ error: 'Code is required' });
    }

    try {
        const review = await generateContent(code);

        await CodeReview.create({ code, review });

        res.send(review);
    } catch (error) {
        console.error('Review error:', error.message);
        res.status(500).json({ error: 'Failed to generate review' });
    }
};

module.exports.getHistory = async (req, res) => {
    try {
        const history = await CodeReview.find()
            .sort({ createdAt: -1 })
            .limit(20)
            .select('code review language createdAt');

        res.json(history);
    } catch (error) {
        console.error('History error:', error.message);
        res.status(500).json({ error: 'Failed to fetch history' });
    }
};

module.exports.deleteReview = async (req, res) => {
    try {
        await CodeReview.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted successfully' });
    } catch (error) {
        console.error('Delete error:', error.message);
        res.status(500).json({ error: 'Failed to delete review' });
    }
};