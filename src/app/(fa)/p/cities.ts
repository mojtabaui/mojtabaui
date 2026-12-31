/**
 * پرامپت تصویر پوسترهای خوش‌آمد کارگاه — هر شهر یک پوستر چاپی داره و
 * QRِ همون پوستر به /p/<id> می‌رسه. پرامپت‌ها از روی خودِ تصویرسازی‌ها
 * نوشته شدن: صحنه‌ی هر شهر + یک بلوک سبکِ مشترک، تا خروجی به همون پوستر نزدیک بشه.
 */

const STYLE = `Style: hand-drawn flat illustration in the look of a vintage screen-printed travel poster. Use ONLY three flat colours: tomato red (#D63A2A), warm kraft-paper cream (#E7D4B1) and near-black ink (#1B1612) — no gradients, no other colours, no shading except hatching. Slightly wobbly black ink outlines of even weight, fine hatching lines for shadows and stone texture, small dot patterns, subtle paper grain and printing speckle. Flat red sky with a few faint darker horizontal streaks; puffy cream clouds with black outlines; a cream sun drawn as a plain circle with a thin dotted ring around it; three or four tiny black birds. Naive, charming, slightly whimsical mood. People are tiny simplified figures (black or cream silhouettes, no faces). Hide one small black cat somewhere in the scene.
Format: tall vertical composition, aspect ratio about 4:9 (for example 1024×2304). Buildings fill the lower two-thirds, sky the top third.
Avoid: any text, letters, numbers, logos or watermark; photorealism; 3D render; gradients; extra colours.`;

const SCENES: Record<string, { fa: string; en: string; scene: string }> = {
  tehran: {
    fa: "تهران",
    en: "Tehran",
    scene: `Scene: Tehran, Iran. In the foreground, slightly left of centre, the Azadi Tower: cream stone with fine vertical hatching lines, a red outline tracing its tall inner arch, a row of small red diamonds under its flat top and small black arched openings along the top. To the right, the Milad Tower rises very tall and thin, with its ring-shaped pod near the top and a long antenna. Behind, snow-capped Mount Damavand drawn as a red triangular mountain with a cream snow cap, plus a second darker red mountain. Low cream apartment blocks with grids of small black windows and a few round black trees along the skyline. A small diamond-shaped paper kite on a long string floats upper left. Foreground: a pale plaza with perspective lines, a small red car on the left, a person riding a bicycle, two people walking, and a big dark diagonal shadow in the lower right corner.`,
  },
  isfahan: {
    fa: "اصفهان",
    en: "Isfahan",
    scene: `Scene: Isfahan, Iran. A grand Safavid mosque fills the middle: a large cream onion-shaped dome covered with a net of crossing ink lines and a small finial, flanked by two slim minarets with black horizontal bands and small balconies. Below the dome, a tall entrance iwan with a big black pointed arch, inside it a cream muqarnas honeycomb pattern made of many tiny arches, and a small dark doorway at the bottom. A row of small red diamonds runs across the facade; small black arched windows line both sides. A paper kite floats near the dome; little birds sit on it. At the bottom, the Si-o-se-pol bridge stretches across the full width: a long row of black arches over a red river with cream wavy water lines, and tiny people and a cyclist walking on top of the bridge.`,
  },
  shiraz: {
    fa: "شیراز",
    en: "Shiraz",
    scene: `Scene: Shiraz, Iran — the Tomb of Hafez, perfectly symmetrical. In the centre, the open octagonal pavilion: tall slim cream columns with black gaps between them, a red band decorated with cream diamonds under the roof, and a tent-shaped dome like a dervish hat, drawn cream with crossing ink lines and a small bird on its tip. Behind the pavilion, a dense row of very tall, thin black cypress trees reaching into the red sky. On both sides in front, orange trees in square cream pots, with round crowns full of small red fruit. Down the middle, a long red rectangular reflecting pool runs toward the viewer, with small cream fish swimming in it, framed by cream stone paving and a few steps. A few people walk beside the pool; a small black cat sits at the pool's edge.`,
  },
  yazd: {
    fa: "یزد",
    en: "Yazd",
    scene: `Scene: Yazd, Iran — a cluster of adobe houses. Tall rectangular cream windcatchers (badgirs) rise at different heights, each topped with a row of narrow black vertical slots, with small birds and a black cat sitting on top. Below, flat-roofed mud-brick houses in cream with soft hatching, small square windows and dark arched doorways. A wooden beam awning crosses diagonally. A narrow alley with a red pointed-arch doorway on the right. A small market stall on the left: a hanging cream rug with a red diamond, round paper lanterns, black clay jars on a shelf, and a string of little bunting flags. In front, tiny people walk and one rides a bicycle on the dusty, dotted ground. A big cream sun with a dotted ring sits high on the right.`,
  },
  rasht: {
    fa: "رشت",
    en: "Rasht",
    scene: `Scene: Rasht, Iran — the municipality building on a rainy day. A cream two-storey neoclassical building with a black mansard roof and rows of tall black arched windows. From its centre rises a tall clock tower with a large round cream clock face (hands at about four o'clock), a black pointed spire and a small flag on top; small birds perch on the roof edges. At street level, an arcade of black arches with a red central door and an old lamp post. Rain falls everywhere as thin cream diagonal lines. The wet plaza in front shows reflections and puddles. Several tiny people walk holding open umbrellas, some red and some cream. Cream clouds float in the red sky; no sun.`,
  },
  qom: {
    fa: "قم",
    en: "Qom",
    scene: `Scene: inside the historic bazaar of Qom, Iran, in one-point perspective. A long vaulted corridor of pointed brick arches recedes into the distance, each arch drawn as cream bands with red inner bands and fine hatching. Pale beams of light fall diagonally from round skylight openings in the ceiling. Red carpets with black diamond medallions hang on both walls. Round lanterns hang from the vaults. At the far end of the corridor, a soft glow and a small shrine dome. On the left, a small stall with stacked round tins of sohan sweets and a few jars. Tiny people walk down the corridor as silhouettes. The floor is a grid of cream tiles. A black cat sits in the bottom right corner.`,
  },
};

export type City = { id: string; fa: string; en: string; prompt: string };

export const CITIES: City[] = Object.entries(SCENES).map(([id, c]) => ({
  id,
  fa: c.fa,
  en: c.en,
  prompt: `Vintage screen-print travel poster illustration of ${c.en}, Iran.\n\n${c.scene}\n\n${STYLE}`,
}));

export const cityById = (id: string) => CITIES.find((c) => c.id === id);
