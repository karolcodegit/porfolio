import React, { useEffect, useState } from "react";
import '../../styles/notification.css'

const Notification = ({ message }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000); // Zniknie po 3 sekundach

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) {
    return null;
  }
  return (
    <div
      id="toast-simple"
      className="fixed top-14 left-1/2 transform -translate-x-1/2 flex items-center w-full max-w-xs p-4 space-x-4 rtl:space-x-reverse bg-gray-300 text-gray-900 divide-x rtl:divide-x-reverse divide-gray-200 rounded-lg shadow  dark:divide-gray-700 space-x "
      role="alert"
    >
      <svg
        class="w-5 h-5 text-blue-600 dark:text-blue-500 rotate-45"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 18 20"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"    
          strokeLinejoin="round"
          strokeWidth="2"
          d="m9 17 8 2L9 1 1 19l8-2Zm0 0V9"
        />
      </svg>
      <div class="ps-4 text-sm font-normal">{message}</div>
    </div>
  );
};

export default Notification;
