
exports.handler = async () => {
  const apiKey = process.env.API_NINJAS_KEY;

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      function: "Netlify werkt!",
      apiKeyConfigured: Boolean(apiKey)
    })
  };
};
