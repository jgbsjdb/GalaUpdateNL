
exports.handler = async (event) => {
  const league = event.queryStringParameters?.league;
  const allowedLeagues = ["superlig", "ucl"];

  if (!allowedLeagues.includes(league)) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        error: "Ongeldige competitie. Gebruik superlig of ucl."
      })
    };
  }

  const apiKey = process.env.API_NINJAS_KEY;

  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "API-sleutel ontbreekt in Netlify."
      })
    };
  }

  try {
    const response = await fetch(
      `https://api.api-ninjas.com/v1/soccerstandings?league=${league}`,
      {
        headers: {
          "X-Api-Key": apiKey
        }
      }
    );

    const data = await response.json();

    return {
      statusCode: response.ok ? 200 : 502,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=900"
      },
      body: JSON.stringify(data)
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Ophalen van standen is mislukt."
      })
    };
  }
};
