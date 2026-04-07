import Chat from "../models/Chat.js";

// ✅ AI CHAT (FREE AI VERSION)
export const aiChat = async (req, res) => {
  try {
    const { message, userId } = req.body;

    // ✅ 1. Validate input
    if (!message || message.trim() === "") {
      return res.status(400).json({ reply: "Please enter a message." });
    }

    // ✅ 2. FREE AI LOGIC
    const lowerMsg = message.toLowerCase();

    let reply = "Please consult a doctor for proper diagnosis.";

    if (lowerMsg.includes("fever") && lowerMsg.includes("headache")) {
      reply = "You may have flu. Stay hydrated, take rest, and monitor your temperature.";
    }
    else if (lowerMsg.includes("fever")) {
      reply = "You may have a viral infection. Stay hydrated and take rest.";
    } 
    else if (lowerMsg.includes("headache")) {
      reply = "Headache may be due to stress or dehydration. Drink water and rest.";
    }
    else if (lowerMsg.includes("cough")) {
      reply = "Cough may be due to cold or infection. Try warm fluids and rest.";
    }
    else if (lowerMsg.includes("cold")) {
      reply = "Common cold usually resolves in a few days. Stay warm and hydrated.";
    }
    else if (lowerMsg.includes("stomach pain")) {
      reply = "Stomach pain may be due to indigestion. Avoid spicy food and take rest.";
    }
    else if (lowerMsg.includes("chest pain")) {
      reply = "Chest pain can be serious. Please seek immediate medical attention.";
    }
    else if (lowerMsg.includes("vomiting")) {
      reply = "Stay hydrated and avoid solid food for some time. Consult a doctor if it continues.";
    }
    else if (lowerMsg.includes("diarrhea")) {
      reply = "Drink ORS and stay hydrated. Seek medical help if severe.";
    }

    // ✅ 3. Save to DB
    await Chat.create({
      userId: userId || "guest",
      message,
      response: reply,
    });

    // ✅ 4. Send reply
    res.json({ reply });

  } catch (error) {
    console.log("ERROR:", error);

    res.status(500).json({
      reply: "Server error",
    });
  }
};

// ✅ CHAT HISTORY
export const getChatHistory = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.json([]);
    }

    const chats = await Chat.find({ userId }).sort({ createdAt: 1 });

    res.json(chats);

  } catch (error) {
    console.log("History ERROR:", error);

    res.status(500).json({
      error: "Error fetching history",
    });
  }
};