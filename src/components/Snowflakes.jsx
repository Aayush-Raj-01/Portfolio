import { useEffect } from "react";
import Snowflakes from "magic-snowflakes";

/**
 * Snowflakes component provides animated falling snowflakes across the screen.
 * Powered by magic-snowflakes library.
 */
const SnowflakesOverlay = ({
  color = "#e0f2fe", // Soft icy white / light sky
  count = 35,
  minOpacity = 0.2,
  maxOpacity = 0.8,
  minSize = 10,
  maxSize = 25,
  speed = 1.2,
  wind = true,
  rotation = true,
  zIndex = 25,
}) => {
  useEffect(() => {
    const snowflakes = new Snowflakes({
      color,
      count,
      minOpacity,
      maxOpacity,
      minSize,
      maxSize,
      speed,
      wind,
      rotation,
      zIndex,
      autoResize: true,
    });

    snowflakes.start();

    return () => {
      snowflakes.destroy();
    };
  }, [color, count, minOpacity, maxOpacity, minSize, maxSize, speed, wind, rotation, zIndex]);

  return null;
};

export default SnowflakesOverlay;

