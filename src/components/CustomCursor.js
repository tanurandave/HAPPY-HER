import React, { useEffect } from "react";
import "./CustomCursor.css"; // Import CSS for cursor effect

const CustomCursor = () => {
  useEffect(() => {
    const createCursorEffect = (event) => {
      const trail = document.createElement("div");
      trail.classList.add("cursor-trail");
      document.body.appendChild(trail);

      // Positioning the trail at the cursor's location
      trail.style.left = `${event.clientX}px`;
      trail.style.top = `${event.clientY}px`;

      // Remove the trail after animation ends
      setTimeout(() => {
        trail.remove();
      }, 1000);
    };

    // Attach event listener for mouse movement
    document.addEventListener("mousemove", createCursorEffect);

    return () => {
      document.removeEventListener("mousemove", createCursorEffect);
    };
  }, []);

  return null; // This component does not render anything
};

export default CustomCursor;
