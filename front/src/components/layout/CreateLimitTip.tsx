"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

interface CreateLimitTipProps {
  onCreateAnyway: () => void;
  onCancel: () => void;
}

export function CreateLimitTip({ onCreateAnyway, onCancel }: CreateLimitTipProps) {
  const { t } = useI18n();

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
      <p className="text-sm font-medium text-amber-800 mb-2">
        {t.newChallenge.limitMessage}
      </p>
      <div className="flex items-center gap-3">
        <Button variant="outline" onClick={onCancel}>
          {t.newChallenge.cancel}
        </Button>
        <Button onClick={onCreateAnyway}>{t.newChallenge.createAnyway}</Button>
      </div>
    </div>
  );
}
