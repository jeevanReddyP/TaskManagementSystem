module.exports = function validateTask(req, res, next) {
  const { title, description, priority } = req.body;

  if (!title || !description || !priority) {
    return res.status(400).json({ message: "Incomplete Data Received" });
  }

  const allowedPriorities = ["low", "medium", "high"];
  if (!allowedPriorities.includes(priority)) {
    return res
      .status(400)
      .json({ message: "Priority must be 'low', 'medium', or 'high'" });
  }

  next(); 
};
