const { startWorkflow } = require("../services/orchestratorService");

exports.startWorkflow = async (req, res) => {

  const { userId } = req.body;

  await startWorkflow(userId);

  res.send("Workflow Started");

};