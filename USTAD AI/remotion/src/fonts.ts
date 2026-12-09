import { loadFont as loadLora } from "@remotion/google-fonts/Lora";
import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

export const serif = loadLora("italic", { weights: ["500"], subsets: ["latin"] }).fontFamily;
export const arabic = loadAmiri("normal", { weights: ["400", "700"], subsets: ["arabic"] }).fontFamily;
export const sans = loadJakarta("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
}).fontFamily;
