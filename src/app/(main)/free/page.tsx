import { permanentRedirect } from "next/navigation";

// «منابع رایگان» با «منابع» یکی شد؛ آدرس قدیمی به بخش «منابع آموزشی ما» می‌ره
export default function FreePage() {
  permanentRedirect("/resources#ours");
}
