/**
 * پرامپت تصویر پوسترهای خوش‌آمد کارگاه — هر شهر یک پوستر چاپی داره و
 * QRِ همون پوستر به /p/<id> می‌رسه. متن پرامپت‌ها همونیه که پوسترها
 * با اون ساخته شدن؛ آدرس کوتاه نگه داشته شده تا QR ساده و قابل‌اسکن بمونه.
 */
const BASE =
  "Vintage screen-print travel poster, flat red sky, kraft cream paper, black ink linocut outlines, hatching shadows, cream sun, 3 colors only, grainy texture, vertical, no text.";

export type City = { id: string; fa: string; en: string; prompt: string };


const SCENES: Record<string, { fa: string; en: string; scene: string }> = {
  rasht: { fa: "رشت", en: "Rasht", scene: "Rasht, Iran: the municipality clock tower in the rain, arcaded white building, people with umbrellas on a wet plaza." },
  tehran: { fa: "تهران", en: "Tehran", scene: "Tehran, Iran: Azadi Tower in front, Milad Tower and snowy Mount Damavand behind, city skyline, people on the plaza." },
  shiraz: { fa: "شیراز", en: "Shiraz", scene: "Shiraz, Iran: the Tomb of Hafez pavilion with its columns and dome, tall cypress trees, orange trees in pots, people walking." },
  qom: { fa: "قم", en: "Qom", scene: "Qom, Iran: inside the historic Qom bazaar, receding brick pointed arches with skylight shafts, hanging silk carpets and lanterns, sohan sweet stalls, the golden shrine dome and minarets visible at the far end, walking people." },
  yazd: { fa: "یزد", en: "Yazd", scene: "Yazd, Iran: adobe windcatcher towers, narrow alley with an arch, a pottery stall with lanterns, people walking." },
  isfahan: { fa: "اصفهان", en: "Isfahan", scene: "Isfahan, Iran: a grand mosque dome with two minarets and a muqarnas portal, Si-o-se-pol bridge arches over the river." },
};

export const CITIES: City[] = Object.entries(SCENES).map(([id, c]) => ({
  id,
  fa: c.fa,
  en: c.en,
  prompt: `${c.scene} ${BASE}`,
}));

export const cityById = (id: string) => CITIES.find((c) => c.id === id);
