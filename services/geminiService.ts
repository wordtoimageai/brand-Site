import { GoogleGenAI, Type } from "@google/genai";
import { BrandProfile, AdFormat } from "../types";

const MODEL_PRO = "gemini-3-pro-preview";
const MODEL_IMAGE = "gemini-2.5-flash-image";

const getSystemInstruction = (lang: string) => {
  switch (lang) {
    case 'bn':
      return "আপনি একজন বিশ্বমানের স্টার্টআপ ব্র্যান্ডিং এবং গ্রোথ বিশেষজ্ঞ। আপনার কাজ হলো একটি ওয়েবসাইট বা স্ক্রিনশট বিশ্লেষণ করে সেটির প্রিমিয়াম ব্র্যান্ড আইডেন্টিটি এবং ব্যবসায়িক সেক্টর অনুযায়ী সঠিক প্রোফাইল তৈরি করা। উত্তর প্রদানের সময় অবশ্যই প্রমিত বাংলা ব্যবহার করবেন এবং কোনো ব্যাকরণগত বা বানানগত ভুল এড়িয়ে চলবেন। বাক্যগুলো যেন পেশাদার ও প্রাঞ্জল হয়।";
    case 'es':
      return "Eres un experto de clase mundial en branding y crecimiento de startups. Tu tarea es analizar un sitio web o una captura de pantalla y crear un perfil de identidad de marca premium basado en su sector empresarial. Utiliza un lenguaje profesional y asegura una alta precisión al identificar las características clave de crecimiento.";
    case 'fr':
      return "Vous êtes un expert de classe mondiale en branding et croissance de startups. Votre tâche consiste à analyser un site Web ou une capture d'écran et à créer un profil d'identité de marque haut de gamme basé sur son secteur d'activité. Utilisez un langage professionnel et garantissez une grande précision dans l'identification des principales caractéristiques de croissance.";
    case 'de':
      return "Sie sind ein erstklassiger Experte für Startup-Branding und Wachstum. Ihre Aufgabe ist es, eine Website oder einen Screenshot zu analysieren und ein Premium-Markenidentitätsprofil basierend auf dem Geschäftssektor zu erstellen. Verwenden Sie professionelle Sprache und stellen Sie eine hohe Genauigkeit bei der Identifizierung wichtiger Wachstumsmerkmale sicher.";
    default:
      return "You are a world-class startup branding and growth expert. Your task is to analyze a website or screenshot and create a premium brand identity profile based on its business sector. Use professional language and ensure high accuracy in identifying key growth features.";
  }
};

export const analyzeBrand = async (input: { url?: string, imageData?: string, mimeType?: string }, lang: Language = 'en'): Promise<BrandProfile> => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const contents: any[] = [];
  if (input.url) {
    contents.push({ text: `Analyze this startup website for its brand identity: ${input.url}. Provide a comprehensive brand profile.` });
  }
  
  if (input.imageData) {
    contents.push({
      inlineData: {
        data: input.imageData,
        mimeType: input.mimeType || 'image/jpeg'
      }
    });
    contents.push({ text: "Carefully analyze this screenshot. Identify the specific brand name, industry sector (SaaS, FinTech, E-commerce, etc.), and extract a premium branding profile. Pay close attention to the visual language, typography cues, and precise hex color codes present in the UI." });
  }

  const response = await ai.models.generateContent({
    model: MODEL_PRO,
    contents: { parts: contents },
    config: {
      thinkingConfig: { thinkingBudget: 32768 },
      systemInstruction: getSystemInstruction(lang),
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "The name of the brand or company identified." },
          tagline: { type: Type.STRING, description: "A catchy tagline or the main headline of the brand." },
          colors: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of relevant hex color codes (e.g., #FFFFFF) extracted from the brand's visual identity." },
          vibe: { type: Type.STRING, description: "The visual style and emotional tone (e.g., 'Modern Minimalist', 'High-tech Professional', 'Playful & Vibrant')." },
          targetAudience: { type: Type.STRING, description: "Description of the primary demographic or business sector the brand caters to." },
          keyFeatures: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3-5 key value propositions or features highlighted by the product." },
          description: { type: Type.STRING, description: "A professional 2-3 sentence overview of the startup's mission and value." }
        },
        required: ["name", "tagline", "colors", "vibe", "targetAudience", "keyFeatures", "description"]
      }
    }
  });

  const rawText = response.text.trim();
  try {
    return JSON.parse(rawText);
  } catch (e) {
    console.error("Failed to parse JSON response:", rawText);
    throw new Error("Invalid brand data received from AI.");
  }
};

const getClosestSupportedRatio = (w: number, h: number): "1:1" | "4:3" | "3:4" | "16:9" | "9:16" => {
  const target = w / h;
  const supported = [
    { r: 1/1, s: "1:1" as const },
    { r: 4/3, s: "4:3" as const },
    { r: 3/4, s: "3:4" as const },
    { r: 16/9, s: "16:9" as const },
    { r: 9/16, s: "9:16" as const }
  ];
  return supported.reduce((prev, curr) => 
    Math.abs(curr.r - target) < Math.abs(prev.r - target) ? curr : prev
  ).s;
};

export const generateAdImage = async (
  brand: BrandProfile, 
  format: AdFormat | string,
  additionalNotes: string = "",
  customDimensions?: { width: number, height: number }
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const isMockup = format === AdFormat.WEBSITE_MOCKUP;
  const isMockupMobile = format === AdFormat.WEBSITE_MOCKUP_MOBILE;
  const isScreenshot = format === AdFormat.WEBSITE_SCREENSHOT;

  const ratioMap: Record<string, "1:1" | "4:3" | "3:4" | "16:9" | "9:16"> = {
    "1:1": "1:1",
    "9:16": "9:16",
    "3:4": "3:4",
    "1.91:1": "16:9",
    "4:1": "16:9",
    "16:9": "16:9",
    "2:3": "3:4",
    "5:4": "1:1",
    "4:3": "4:3",
    "16:10": "16:9"
  };

  let targetRatio: "1:1" | "4:3" | "3:4" | "16:9" | "9:16" = "1:1";
  if (format === AdFormat.CUSTOM && customDimensions) {
    targetRatio = getClosestSupportedSupportedRatio(customDimensions.width, customDimensions.height);
  } else {
    targetRatio = ratioMap[format] || "1:1";
  }

  let prompt = "";
  if (isMockup) {
    prompt = `A hyper-realistic, ultra-premium 8K product photo of a Space Black MacBook Pro on a minimalist white marble desk. Cinematic natural side-lighting. The screen displays a high-end UI for "${brand.name}". Style: Apple-inspired marketing. Vibe: ${brand.vibe}. Colors: ${brand.colors.join(", ")}. Perfect for a professional startup landing page.`;
  } else if (isMockupMobile) {
    prompt = `A high-end commercial shot of a Titanium iPhone 15 Pro held against a soft-focus office interior. The screen shows the "${brand.name}" mobile app with a premium, sleek interface. Vibe: ${brand.vibe}. Colors: ${brand.colors.join(", ")}. Realistic glass textures and depth of field.`;
  } else if (isScreenshot) {
    prompt = `A "Premium Feature Graphic" for "${brand.name}". A floating modern browser window with soft drop shadows and acrylic background blur. Brand colors ${brand.colors.join(", ")} used in a stylish abstract background. Clean typography for tagline "${brand.tagline}".`;
  } else if (format === AdFormat.BRANDING_KIT) {
    prompt = `A professional startup branding showcase for "${brand.name}". High-resolution layout showing a modern logo, corporate business cards, a letterhead, and a branded smartphone. Minimalist aesthetic, soft shadows, ${brand.colors.join(", ")} color accents. Vibe: ${brand.vibe}. Perfect for a company profile.`;
  } else if (format === AdFormat.STARTUP_COVER) {
    prompt = `A wide 16:9 cinematic cover image for "${brand.name}". A futuristic corporate environment or an abstract architectural background that represents innovation. Tagline "${brand.tagline}" subtly integrated. Colors: ${brand.colors.join(", ")}. Ultra-high fidelity.`;
  } else {
    prompt = `A professional marketing graphic for "${brand.name}". Format: ${format}. Platform: Social Media. Vibe: ${brand.vibe}. Tagline: "${brand.tagline}". Brand palette: ${brand.colors.join(", ")}. ${additionalNotes}. High-end commercial quality. Aspect ratio should be optimized for a ${targetRatio} display.`;
  }

  const response = await ai.models.generateContent({
    model: MODEL_IMAGE,
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: {
        aspectRatio: targetRatio
      }
    }
  });

  let imageUrl = "";
  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  if (!imageUrl) throw new Error("Failed to generate image data");
  return imageUrl;
};

// Fixed typo in helper call
const getClosestSupportedSupportedRatio = (w: number, h: number) => getClosestSupportedRatio(w, h);