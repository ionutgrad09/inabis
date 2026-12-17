import {useEffect, useState} from "react";
import {NavLink, useLocation} from "react-router-dom";
import {AnimatePresence, motion} from "framer-motion";
import {Box, Container, Drawer, IconButton, List, ListItemButton, ListItemText, Stack, Tooltip, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import logo from "../photos/inabis_logo_mark.png";
import {useColorMode} from "../ColorMode";

export const navItems = [
    {label: "Home", to: "/"},
    {label: "Products", to: "/products"},
    {label: "Contact", to: "/contact"},
];

const isActive = (pathname, to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

export const ThemeToggle = () => {
    const {mode, toggleColorMode} = useColorMode();
    const label = mode === "dark" ? "Switch to light mode" : "Switch to dark mode";
    return (
        <Tooltip title={label}>
            <IconButton onClick={toggleColorMode} aria-label={label} sx={{border: 1, borderColor: "divider"}}>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                        key={mode}
                        initial={{rotate: -90, scale: 0.5, opacity: 0}}
                        animate={{rotate: 0, scale: 1, opacity: 1}}
                        exit={{rotate: 90, scale: 0.5, opacity: 0}}
                        transition={{duration: 0.25}}
                        style={{display: "flex"}}
                    >
                        {mode === "dark" ? <LightModeRoundedIcon fontSize="small"/> : <DarkModeRoundedIcon fontSize="small"/>}
                    </motion.span>
                </AnimatePresence>
            </IconButton>
        </Tooltip>
    );
};

const AppBar = () => {
    const {pathname} = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, {passive: true});
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => setDrawerOpen(false), [pathname]);

    return (
        <Box
            component="header"
            sx={(theme) => ({
                position: "sticky",
                top: 0,
                zIndex: theme.zIndex.appBar,
                backdropFilter: "saturate(180%) blur(16px)",
                WebkitBackdropFilter: "saturate(180%) blur(16px)",
                backgroundColor: alpha(theme.palette.background.default, scrolled ? 0.75 : 0.4),
                borderBottom: 1,
                borderColor: scrolled ? "divider" : "transparent",
                transition: "background-color 250ms ease, border-color 250ms ease",
            })}
        >
            <Container maxWidth="lg" sx={{display: "flex", alignItems: "center", height: {xs: 64, md: 76}}}>
                <Box component={NavLink} to="/" sx={{display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", color: "text.primary"}}>
                    <motion.img
                        src={logo}
                        alt="INABIS VLA logo"
                        whileHover={{rotate: -8, scale: 1.05}}
                        style={{height: 44, width: 44, borderRadius: "50%"}}
                    />
                    <Typography sx={{fontWeight: 800, letterSpacing: "0.12em", fontSize: {xs: 15, md: 17}}}>
                        INABIS VLA
                    </Typography>
                </Box>

                <Box sx={{flexGrow: 1}}/>

                <Stack component="nav" direction="row" spacing={0.5} sx={{display: {xs: "none", md: "flex"}, mr: 2}}>
                    {navItems.map((item) => {
                        const active = isActive(pathname, item.to);
                        return (
                            <Box
                                key={item.to}
                                component={NavLink}
                                to={item.to}
                                aria-current={active ? "page" : undefined}
                                sx={{
                                    position: "relative",
                                    px: 2.25,
                                    py: 1,
                                    borderRadius: 999,
                                    fontWeight: 600,
                                    fontSize: 15,
                                    textDecoration: "none",
                                    color: active ? "primary.contrastText" : "text.secondary",
                                    transition: "color 200ms ease",
                                    "&:hover": {color: active ? "primary.contrastText" : "text.primary"},
                                }}
                            >
                                {active && (
                                    <Box
                                        component={motion.span}
                                        layoutId="nav-pill"
                                        transition={{type: "spring", stiffness: 420, damping: 34}}
                                        sx={{position: "absolute", inset: 0, borderRadius: 999, bgcolor: "primary.main", zIndex: -1}}
                                    />
                                )}
                                {item.label}
                            </Box>
                        );
                    })}
                </Stack>

                <ThemeToggle/>

                <IconButton
                    aria-label="Open menu"
                    onClick={() => setDrawerOpen(true)}
                    sx={{display: {xs: "inline-flex", md: "none"}, ml: 1}}
                >
                    <MenuRoundedIcon/>
                </IconButton>
            </Container>

            <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                PaperProps={{sx: {width: "min(80vw, 320px)", p: 2}}}
            >
                <Box sx={{display: "flex", justifyContent: "flex-end"}}>
                    <IconButton aria-label="Close menu" onClick={() => setDrawerOpen(false)}>
                        <CloseRoundedIcon/>
                    </IconButton>
                </Box>
                <List component="nav">
                    {navItems.map((item, index) => (
                        <motion.div
                            key={item.to}
                            initial={{opacity: 0, x: 24}}
                            animate={{opacity: 1, x: 0}}
                            transition={{delay: 0.05 * index}}
                        >
                            <ListItemButton
                                component={NavLink}
                                to={item.to}
                                selected={isActive(pathname, item.to)}
                                sx={{borderRadius: 3, mb: 0.5}}
                            >
                                <ListItemText primary={item.label} primaryTypographyProps={{fontWeight: 700, fontSize: 20}}/>
                            </ListItemButton>
                        </motion.div>
                    ))}
                </List>
            </Drawer>
        </Box>
    );
};

export default AppBar;
