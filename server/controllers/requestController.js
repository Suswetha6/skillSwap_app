const SkillRequest = require('../models/SkillRequest');

// Send a request
exports.sendRequest = async (req, res) => {
    const { receiverId, skill_requested, skill_offered } = req.body;
    try {
        const newRequest = new SkillRequest({
            sender: req.user.id,
            receiver: receiverId,
            skill_requested,
            skill_offered
        });
        const request = await newRequest.save();
        res.json(request);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get my requests (sent and received)
exports.getRequests = async (req, res) => {
    try {
        const requests = await SkillRequest.find({
            $or: [{ sender: req.user.id }, { receiver: req.user.id }]
        })
            .populate('sender', 'username email')
            .populate('receiver', 'username email')
            .sort({ createdAt: -1 });
        res.json(requests);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Update request status (accept/reject)
exports.updateRequestStatus = async (req, res) => {
    const { status } = req.body; // 'accepted' or 'rejected'
    try {
        let request = await SkillRequest.findById(req.params.id);
        if (!request) return res.status(404).json({ msg: 'Request not found' });

        // Ensure only receiver can accept/reject
        if (request.receiver.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        request.status = status;
        await request.save();
        res.json(request);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
