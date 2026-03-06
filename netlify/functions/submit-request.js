exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const data = JSON.parse(event.body);
    const { voornaam, achternaam, email, telefoon, straat, postcode, plaats, woningtype, prijs, opmerkingen } = data;

    // Log the request for Netlify dashboard visibility
    console.log("=== NIEUWE GLAZENWASSER AANVRAAG ===");
    console.log(`Naam: ${voornaam} ${achternaam}`);
    console.log(`Email: ${email}`);
    console.log(`Telefoon: ${telefoon}`);
    console.log(`Adres: ${straat}, ${postcode} ${plaats}`);
    console.log(`Woningtype: ${woningtype}`);
    console.log(`Prijs: € ${prijs}`);
    console.log(`Opmerkingen: ${opmerkingen || "Geen"}`);
    console.log("====================================");

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `Bedankt ${voornaam}! Uw aanvraag voor ${straat}, ${plaats} is ontvangen. Wij nemen snel contact met u op.`,
        success: true,
      }),
    };
  } catch (error) {
    console.error("Error processing request:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Er ging iets mis. Probeer het opnieuw.", success: false }),
    };
  }
};
