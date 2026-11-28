"use client";

import { RegionSettings } from "./HeaderControls";
import { ProfileMenu } from "./ProfileMenu";
import { accountsEnabled } from "@/config/affiliate";

/** Her sayfanın başlığında sağ taraf: ülke · dil · para birimi ve (hesaplar açıksa) profil menüsü. */
export function HeaderActions({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <RegionSettings compact={compact} />
      {accountsEnabled() && <ProfileMenu />}
    </div>
  );
}
