"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CodeInput } from "@/components/ui/CodeInput";
import { BottomSheet, Modal } from "@/components/ui/Dialog";

// Client-side demos for the showcase page (components that need state).
export function InteractiveDemos() {
  const [code, setCode] = useState("482");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <CodeInput value={code} onChange={setCode} />
      <div className="flex gap-3">
        <Button variant="secondary" onClick={() => setSheetOpen(true)}>
          Open BottomSheet
        </Button>
        <Button variant="secondary" onClick={() => setModalOpen(true)}>
          Open Modal
        </Button>
      </div>
      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Sheet title">
        <p className="type-body-m text-muted">Content slot</p>
      </BottomSheet>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Modal title">
        <p className="type-body-m text-muted">Content slot</p>
      </Modal>
    </>
  );
}
