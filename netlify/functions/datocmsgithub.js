const axios = require("axios");

exports.handler = async function (event, context) {
  const workflow_dispatch = {
    ref: "main", // The branch where your workflow file is
    inputs: {}, // Any inputs your workflow needs
  };

  const github_token = process.env.TOKEN_GITHUB; // Your GitHub token
  const repo = "karolcodegit/porfolio"; // Your GitHub username and repository
  const workflow_id = "main.yml"; // The name of your workflow file

  const url = `https://api.github.com/repos/${repo}/actions/workflows/${workflow_id}/dispatches`;

  const headers = {
    Authorization: `Bearer ${github_token}`,
    Accept: "application/vnd.github.v3+json",
  };

  try {
    const response = await axios.post(url, workflow_dispatch, {
      headers: headers,
    });
    return { statusCode: 200, body: "Workflow dispatched successfully" };
  } catch (error) {
    console.error("Error details:", error.message);
    console.error("Error stack:", error.stack);
    return {
      statusCode: 500,
      body: `Error dispatching workflow: ${error.message}`,
    };
  }
};
