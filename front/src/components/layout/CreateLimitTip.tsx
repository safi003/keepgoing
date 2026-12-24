import * as React from "react";
import { Button } from "@/components/ui/button";

interface CreateLimitTipProps {
  onCreateAnyway: () => void;
  onCancel: () => void;
}

export function CreateLimitTip({ onCreateAnyway, onCancel }: CreateLimitTipProps) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
      <p className="text-sm font-medium text-amber-800 mb-2">
        Avec peu, on avance plus vite. Trop à la fois, et on risque
        d'être débordé.
      </p>
      <div className="flex items-center gap-3">
        <Button variant="outline" onClick={onCancel}>
          Annuler
        </Button>
        <Button onClick={onCreateAnyway}>Créer quand même</Button>
      </div>
    </div>
  );
}
