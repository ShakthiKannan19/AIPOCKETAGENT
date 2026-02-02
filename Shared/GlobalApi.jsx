import axios from "axios";

export const AIChatModel = async (message) => {
  try {
    const response = await axios.post(
      "https://kravixstudio.com/api/v1/chat",
      {
        message: message,
        aiModel: "gpt-3.5",
        outputType: "text",
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "Bearer " + process.env.EXPO_PUBLIC_KRAVIX_STUDIO_API_KEY,
        },
      }
    );

    console.log("API RESPONSE:", response.data);

    // IMPORTANT: return the data
    return response.data;

  } catch (error) {
    console.error("AIChatModel Error:", error);
    return null;
  }
};
