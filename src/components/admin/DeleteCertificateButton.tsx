"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { IconButton } from "@/components/admin/ui";
import ConfirmDelete from "@/components/admin/ConfirmDelete";

/**
 * حذف یک گواهی از فهرست پنل.
 * دو مرحله‌ایه تا با یه کلیک اشتباهی چیزی پاک نشه.
 */
export default function DeleteCertificateButton({
  id,
  name,
}: {
  id: string;
  name: string;
}) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/certificates/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "حذف نشد");
        setLoading(false);
        setConfirming(false);
        return;
      }
      router.refresh();
    } catch {
      setError("خطا در ارتباط با سرور");
      setLoading(false);
      setConfirming(false);
    }
  }

  if (error) {
    return (
      <span className="font-body text-xs text-[var(--danger)] shrink-0" title={error}>
        {error}
      </span>
    );
  }

  if (!confirming) {
    return (
      <IconButton
        icon={Trash2}
        tone="danger"
        onClick={() => setConfirming(true)}
        label={`حذف گواهی ${name}`}
      />
    );
  }

  return <ConfirmDelete onConfirm={handleDelete} onCancel={() => setConfirming(false)} busy={loading} />;
}
