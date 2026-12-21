import { fromTehranParts, type CampaignInfo } from "@/lib/campaign";
import { ROBOTYPE_CAMPAIGN_ID } from "@/lib/ai7-curriculum";
import { YALDA_ID } from "@/lib/yalda-meta";

/**
 * کمپین یلدا. توی کد نوشته شده نه دیتابیس، چون شکل و قیمتش ثابته و با
 * دیپلوی عوض می‌شه؛ کمپین‌های پنل ادمین کنارش مثل قبل کار می‌کنن.
 *
 * بازه: ۳۰ آذر ۱۴۰۵ (شب یلدا) تا ۳ دی ۱۴۰۵، ساعت ۲۳:۵۹ به وقت تهران.
 * برای تمدید یا کوتاه کردن فقط YALDA_END رو عوض کن.
 *
 * قیمت‌ها فقط روی دوره‌هایی اثر می‌کنن که از این قیمت گرون‌تر باشن
 * (applyCampaignPrice قیمتِ بالاتر از قیمت اصلی رو رد می‌کنه)، پس
 * «پروتوتایپ» که ۳ میلیونه همون ۳ میلیون می‌مونه.
 */

const START = fromTehranParts({ year: 1405, month: 9, day: 30, hour: 0, minute: 0 });
const END = fromTehranParts({ year: 1405, month: 10, day: 3, hour: 23, minute: 59 });
if (!START || !END) throw new Error("yalda: invalid campaign dates");

export const YALDA_START = START;
export const YALDA_END = END;

const OFFLINE = 4_000_000;

export const YALDA_CAMPAIGN: CampaignInfo = {
  id: YALDA_ID,
  title: "تخفیف یلدایی",
  subtitle: "ثبت‌نام دوره‌ها با قیمت ویژهٔ شب یلدا",
  startsAt: START.toISOString(),
  endsAt: END.toISOString(),
  active: true,
  prices: {
    [ROBOTYPE_CAMPAIGN_ID]: 7_000_000,
    "ui-offline": OFFLINE,
    "ux-offline": OFFLINE,
    portfolio: OFFLINE,
    prototype: OFFLINE,
    "prompt-to-product": OFFLINE,
  },
  seats: null,
};
