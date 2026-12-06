import { redirect } from "next/navigation";

/** بدون شهر، صفحهٔ خاصی نداریم؛ می‌ره سراغ اولین پوستر */
export default function PromptIndex() {
  redirect("/p/tehran");
}
