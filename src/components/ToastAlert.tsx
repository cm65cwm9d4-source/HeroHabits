/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { useGame } from "../context/GameContext";
import { CheckCircle2, AlertCircle, Info } from "lucide-react";

export default function ToastAlert() {
  const { toast, hideToast } = useGame();

  const getIcon = () => {
    switch (toast.type) {
      case "success":
        return <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
      case "warning":
        return <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />;
      default:
        return <Info className="w-5 h-5 text-sky-400 shrink-0" />;
    }
  };

  const getBorderColor = () => {
    switch (toast.type) {
      case "success":
        return "border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]";
      case "warning":
        return "border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.15)]";
      default:
        return "border-sky-500/30 shadow-[0_0_15px_rgba(14,165,233,0.15)]";
    }
  };

  return (
    <AnimatePresence>
      {toast.visible && (
        <div id="toast-wrapper" className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            onClick={hideToast}
            className={`pointer-events-auto cursor-pointer rounded-xl bg-slate-900/95 border backdrop-blur-md p-3.5 flex items-start gap-2.5 ${getBorderColor()}`}
          >
            {getIcon()}
            <p className="font-sans text-xs font-semibold leading-relaxed text-slate-200">
              {toast.message}
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
