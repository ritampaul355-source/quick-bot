const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

exports.whatsappWebhook = onRequest(async (req, res) => {
  // 1. Verify Webhook (GET request)
  if (req.method === "GET") {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    // Replace with your chosen verify token
    const MY_VERIFY_TOKEN = "my_secret_token_123";

    if (mode && token === MY_VERIFY_TOKEN) {
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);
    }
    return;
  }

  // 2. Handle Incoming Message (POST request)
  if (req.method === "POST") {
    const body = req.body;
    logger.info("Incoming webhook:", JSON.stringify(body));

    if (body.object === "whatsapp_business_account") {
      const entry = body.entry?.[0];
      const changes = entry?.changes?.[0];
      constvalue = changes?.value;
      const message = value?.messages?.[0];

      if (message) {
        const senderPhone = message.from;
        const userText = message.text?.body;
        const messageId = message.id;

        logger.info(`Message from ${senderPhone}: ${userText}`);

        // Send API request to Gemini here (example placeholder)
        // Replace with your actual Gemini logic
        let aiResponse = "Thank you for your message! I've received it.";

        // 3. Send Reply via WhatsApp Cloud API
        const whatsappPayload = {
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: senderPhone,
          context: {
            message_id: messageId,
          },
          text: {
            body: aiResponse,
          },
        };

        // Note: You need your WhatsApp access token and phone number ID
        // const token = "YOUR_WHATSAPP_ACCESS_TOKEN";
        // const url = `https://graph.facebook.com/v18.0/${PHONE_NUMBER_ID}/messages`;
        // await fetch(url, {
        //   method: "POST",
        //   headers: {
        //     Authorization: `Bearer ${token}`,
        //     "Content-Type": "application/json",
        //   },
        //   body: JSON.stringify(whatsappPayload),
        // });
      }

      res.status(200).send("EVENT_RECEIVED");
    } else {
      res.sendStatus(404);
    }
  }
});

const express = require('express');
const app = express();

app.get('/', (req, res) => {
res.send('Server is running');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
console.log('Server is running on port ' + PORT);
});