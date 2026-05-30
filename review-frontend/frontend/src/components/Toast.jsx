import { useEffect } from "react";
import clsx from "clsx";

export default function Toast({ message, type = "info", onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000); // auto-close after 3s
    return () => clearTimeout(timer);
  }, [onClose]);

  const styles = {
    info: "bg-blue-50 text-blue-700 border-blue-300",
    success: "bg-green-50 text-green-700 border-green-300",
    error: "bg-red-50 text-red-700 border-red-300",
  };

  return (
    <div
      className={clsx(
        "fixed bottom-4 right-4 px-4 py-2 rounded-md border shadow-lg text-sm font-medium",
        styles[type]
      )}
    >
      {message}
    </div>
  );
}
