"use client";

import { useEffect } from "react";
import { Crisp } from "crisp-sdk-web";

import { track } from "@/lib/analytics";

export default function CrispChat() {
  useEffect(() => {
    Crisp.configure("628213c4-c299-4bcd-ba40-39bad5f3ddd6");
    // Mesure d'audience (plan de suivi) : ouverture du chat, par page.
    Crisp.chat.onChatOpened(() => track("chat_opened", { page: window.location.pathname }));
  }, []);

  return null;
}
