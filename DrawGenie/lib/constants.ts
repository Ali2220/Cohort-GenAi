import {
  Crop,
  Film,
  Frame,
  Monitor,
  RectangleHorizontal,
  RectangleVertical,
  Smartphone,
  Square,
} from "lucide-react";

export const ratios = [
  // Square
  {
    label: "Square (1:1)",
    value: 1,
    aspectRatio: "1:1",
    icon: Square,
    desc: "Instagram Feed",
  },

  // Landscape / Wide
  {
    label: "Wide (16:9)",
    value: 16 / 9,
    aspectRatio: "16:9",
    icon: Monitor,
    desc: "YouTube / Video",
  },
  {
    label: "Standard (4:3)",
    value: 4 / 3,
    aspectRatio: "4:3",
    icon: RectangleHorizontal,
    desc: "Classic Camera",
  },
  {
    label: "Classic (3:2)",
    value: 3 / 2,
    aspectRatio: "3:2",
    icon: Frame,
    desc: "DSLR / Print",
  },
  {
    label: "Cinema (21:9)",
    value: 21 / 9,
    aspectRatio: "21:9",
    icon: Film,
    desc: "Ultrawide",
  },

  // Portrait / Tall
  {
    label: "Story (9:16)",
    value: 9 / 16,
    aspectRatio: "9:16",
    icon: Smartphone,
    desc: "TikTok / Reels",
  },
  {
    label: "Social (4:5)",
    value: 4 / 5,
    aspectRatio: "4:5",
    icon: Crop,
    desc: "Insta Portrait",
  },
  {
    label: "Poster (2:3)",
    value: 2 / 3,
    aspectRatio: "2:3",
    icon: RectangleVertical,
    desc: "Pinterest",
  },
];

export const filters = [
  {
    id: "virtual-outfit",
    name: "Virtual Outfit / Style Try-On",
    desc: "Change clothing while preserving the person's identity and pose.",
    prompt:
      "Change only the visible person's clothing into a premium modern smart-casual outfit. Preserve their facial identity, hairstyle, skin tone, body proportions, pose, hands and original background. Make the new outfit naturally fitted, with realistic fabric texture, folds, lighting and shadows. Do not change the person's identity or introduce additional people.",
    image: "/filters/Virtual_Outfit.png",
  },
  {
    id: "background-teleportation",
    name: "Background & Scene Teleportation",
    desc: "Transform the background into a new environment.",
    prompt:
      "Replace the existing background with a beautiful cinematic luxury outdoor environment. Preserve the original subject, facial identity, clothing, body proportions and pose. Keep the subject clearly recognizable and naturally integrated into the new environment. Match the lighting, shadows, perspective and colors realistically. Do not alter the main subject.",
    image: "/filters/Background_Teleportation.png",
  },
  {
    id: "product-interior-makeover",
    name: "Product & Interior Makeover",
    desc: "Give products or interiors a premium makeover.",
    prompt:
      "Analyze the uploaded image and identify whether its main subject is a product or an interior space. If it is a product, transform it into a premium commercial studio photograph with professional lighting and an attractive background. Preserve its original shape, proportions, colors, material and branding. If it is an interior, redesign the space with elegant modern furniture, premium decor and professional lighting. Preserve the room's architecture, windows, doors, camera angle and perspective. Keep the result realistic and do not combine these two transformations.",
    image: "/filters/Product_&_Interior.png",
  },
  {
    id: "photo-restoration-time-travel",
    name: "Photo Restoration & Time-Travel Remix",
    desc: "Restore old photos and create a vintage-era appearance.",
    prompt:
      "Restore the uploaded photograph by repairing visible scratches, tears, stains, fading and other signs of aging. Recover lost details naturally and colorize black-and-white photographs where appropriate. Then transform the photograph into an authentic 1970s vintage photographic aesthetic, with warm analog colors, subtle film grain and period-appropriate visual details. Preserve the original people's facial identities, recognizable features, pose and composition. Keep the result natural and photorealistic.",
    image: "/filters/Photo_Restoration.png",
  },
];
