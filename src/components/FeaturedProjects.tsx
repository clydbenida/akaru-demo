import {motion, MotionValue, useScroll, useSpring, useTransform} from "motion/react";
import useGlobalSpring from "../hooks/useGlobalSpring";

interface FeaturedProjectItemProps {
  imageSrc: string;
  scrollOffsetRange: number[];
  heightRange: string[];
  widthRange: string[];
  topOffsetRange: string[];
  backgroundColor: string;
  scrollProgress: MotionValue;
}

interface FeaturedProjectsProps {
  scrollProgress: MotionValue;
}

function FeaturedProjectItem(props: FeaturedProjectItemProps) {
  const imgRawHeight = useTransform(
    props.scrollProgress, 
    props.scrollOffsetRange, 
    props.heightRange,
  );

  const containerRawWidth = useTransform(
    props.scrollProgress, 
    props.scrollOffsetRange, 
    props.widthRange
  );

  const topRawOffset = useTransform(
    props.scrollProgress,
    props.scrollOffsetRange,
    props.topOffsetRange,
  )
  
  const imgHeight = useGlobalSpring(imgRawHeight);
  const containerWidth = useGlobalSpring(containerRawWidth);
  const topOffset = useGlobalSpring(topRawOffset);

  return (
    <motion.div
      className="project-1"
      style={{
        width: containerWidth,
        backgroundColor: props.backgroundColor,
      }}
    >
      <div className="project-img-container">
        <motion.div
          style={{
            width: '100%',
            height: topOffset,
            backgroundColor: props.backgroundColor,
          }}
        ></motion.div>
        <motion.div
          className="project-img"
          style={{
            height: imgHeight,
            transition: 'ease-in',
            backgroundImage: `url(${props.imageSrc})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </div>
    </motion.div>
  )

}

function FeaturedProjects(props: FeaturedProjectsProps) {
  return (
    <div className="featured-projects">
      <FeaturedProjectItem
        scrollProgress={props.scrollProgress}
        topOffsetRange={['200px', '50px']}
        imageSrc="/pexels-eva-purrer-project-1jpg.jpg"
        heightRange={["300px", "600px"]}
        widthRange={["25vw", "60vw"]}
        scrollOffsetRange={[0, 0.325]}
        backgroundColor="hsl(150 40% 75% / 1)"
      />
      <FeaturedProjectItem
        scrollProgress={props.scrollProgress}
        topOffsetRange={['150px', '50px']}
        imageSrc="/pexels-heinz-klier-project-2.jpg"
        heightRange={["220px", "600px"]}
        widthRange={["15vw", "60vw"]}
        scrollOffsetRange={[0.1, 0.6]}
        backgroundColor="hsl(10 40% 75% / 1)"

      />
      <FeaturedProjectItem
        scrollProgress={props.scrollProgress}
        topOffsetRange={['100px', '50px']}
        imageSrc="/pexels-makayla-asuncion-project-3.jpg"
        heightRange={["150px", "600px"]}
        widthRange={["10vw", "60vw"]}
        scrollOffsetRange={[0.2, 0.9]}
        backgroundColor="hsl(205 40% 75% / 1)"
      />
    </div>
  )
}

export default FeaturedProjects;
