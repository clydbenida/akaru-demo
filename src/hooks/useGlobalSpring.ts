import { MotionValue, SpringOptions } from "motion";
import { useSpring } from "motion/react";

function useGlobalSpring(source: MotionValue, overrideOptions?: SpringOptions) {
  if (overrideOptions) {
    return useSpring(source, overrideOptions);
  }
  return useSpring(source, {
    stiffness: 120,
    damping: 20,
    mass: 0.5,
  })
}

export default useGlobalSpring;
