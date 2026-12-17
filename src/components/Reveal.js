import {motion} from "framer-motion";

// Fades children up when they scroll into view.
const Reveal = ({children, delay = 0, y = 24, ...rest}) => (
    <motion.div
        initial={{opacity: 0, y}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, margin: "-60px"}}
        transition={{duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1]}}
        {...rest}
    >
        {children}
    </motion.div>
);

export default Reveal;
