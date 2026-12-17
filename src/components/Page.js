import {useEffect} from "react";
import {motion} from "framer-motion";

// Wraps every route: fades/slides the page in and resets scroll on navigation.
const Page = ({title, children}) => {
    useEffect(() => {
        document.title = title ? `${title} · INABIS VLA` : "INABIS VLA · Professional beauty supplies";
        window.scrollTo({top: 0, behavior: "instant"});
    }, [title]);

    return (
        <motion.main
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.35, ease: [0.2, 0.8, 0.2, 1]}}
        >
            {children}
        </motion.main>
    );
};

export default Page;
