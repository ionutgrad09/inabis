import {Link as RouterLink} from "react-router-dom";
import {motion} from "framer-motion";
import {Box, Button, Container, Grid, Paper, Stack, Typography} from "@mui/material";
import {alpha, keyframes} from "@mui/material/styles";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import BrushRoundedIcon from "@mui/icons-material/BrushRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import ContentCutRoundedIcon from "@mui/icons-material/ContentCutRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import MarkEmailReadRoundedIcon from "@mui/icons-material/MarkEmailReadRounded";
import SupportAgentRoundedIcon from "@mui/icons-material/SupportAgentRounded";
import Page from "../components/Page";
import Reveal from "../components/Reveal";
import ProductCard from "../components/ProductCard";
import {categories, products} from "../products";
import {goldText} from "../theme";

const float = keyframes`
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(30px, -40px) scale(1.08); }
    66% { transform: translate(-25px, 20px) scale(0.95); }
`;

const categoryMeta = {
    "Nails": {icon: BrushRoundedIcon, text: "Rubber bases, cleaners and nail glues for flawless, long-lasting manicures."},
    "Lashes & Brows": {icon: VisibilityRoundedIcon, text: "Professional tints and oxidisers for intense, defined lashes and brows."},
    "Tools": {icon: ContentCutRoundedIcon, text: "Precision tweezers and brushes that make every application easy."},
};

const perks = [
    {icon: VerifiedRoundedIcon, title: "Professional quality", text: "Peggy Sage Paris formulas, trusted by beauty professionals."},
    {icon: MarkEmailReadRoundedIcon, title: "Simple ordering", text: "Send us an email with what you need and we confirm your order."},
    {icon: SupportAgentRoundedIcon, title: "Personal advice", text: "Not sure what you need? Write to us and we will help."},
];

const heroProducts = [products[0], products[11], products[1]];

const MotionBox = motion(Box);

const Home = () => {
    const featured = products.filter((_, index) => [0, 2, 5, 9].includes(index));

    return (
        <Page>
            {/* Hero */}
            <Box sx={{position: "relative", overflow: "hidden"}}>
                <Box aria-hidden sx={(theme) => ({
                    position: "absolute", inset: 0, zIndex: -1,
                    "& span": {
                        position: "absolute", borderRadius: "50%", filter: "blur(70px)",
                        animation: `${float} 18s ease-in-out infinite`,
                        "@media (prefers-reduced-motion: reduce)": {animation: "none"},
                    },
                    "& span:nth-of-type(1)": {width: 420, height: 420, top: -120, right: "8%", bgcolor: alpha(theme.palette.primary.main, 0.35)},
                    "& span:nth-of-type(2)": {width: 360, height: 360, bottom: -140, left: "-5%", bgcolor: alpha(theme.palette.secondary.main, 0.25), animationDelay: "-6s"},
                    "& span:nth-of-type(3)": {width: 260, height: 260, top: "30%", left: "45%", bgcolor: alpha(theme.palette.primary.light, 0.2), animationDelay: "-12s"},
                })}>
                    <span/><span/><span/>
                </Box>

                <Container maxWidth="lg" sx={{pt: {xs: 6, md: 10}, pb: {xs: 8, md: 12}}}>
                    <Grid container spacing={{xs: 6, md: 4}} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Stack spacing={3}>
                                <MotionBox initial={{opacity: 0, y: 12}} animate={{opacity: 1, y: 0}} transition={{delay: 0.1}}>
                                    <Typography variant="overline" color="primary">Professional beauty supplies</Typography>
                                </MotionBox>
                                <MotionBox initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{delay: 0.2, duration: 0.6}}>
                                    <Typography variant="h1" sx={{fontSize: {xs: "2.6rem", sm: "3.4rem", md: "4.2rem"}, lineHeight: 1.05}}>
                                        Beauty essentials, <Box component="span" sx={{...goldText, fontStyle: "italic"}}>crafted</Box> for professionals.
                                    </Typography>
                                </MotionBox>
                                <MotionBox initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{delay: 0.35, duration: 0.6}}>
                                    <Typography variant="h6" component="p" color="text.secondary" sx={{fontWeight: 400, maxWidth: 520}}>
                                        Discover our selection of Peggy Sage nail, lash and brow products — the same quality salons rely on, now at your fingertips.
                                    </Typography>
                                </MotionBox>
                                <MotionBox initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{delay: 0.5}}>
                                    <Stack direction={{xs: "column", sm: "row"}} spacing={2}>
                                        <Button component={RouterLink} to="/products" variant="contained" size="large" endIcon={<ArrowForwardRoundedIcon/>}>
                                            Shop products
                                        </Button>
                                        <Button component={RouterLink} to="/contact" variant="outlined" size="large">
                                            Get in touch
                                        </Button>
                                    </Stack>
                                </MotionBox>
                            </Stack>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Box sx={{position: "relative", height: {xs: 320, sm: 420, md: 480}}}>
                                {heroProducts.map((product, index) => {
                                    const layout = [
                                        {top: "8%", left: "30%", size: {xs: 200, sm: 260, md: 290}, rotate: -4, z: 3},
                                        {top: "45%", left: "2%", size: {xs: 150, sm: 190, md: 210}, rotate: -10, z: 2},
                                        {top: "40%", left: "64%", size: {xs: 140, sm: 180, md: 200}, rotate: 9, z: 1},
                                    ][index];
                                    return (
                                        <MotionBox
                                            key={product.slug}
                                            initial={{opacity: 0, scale: 0.85, rotate: 0}}
                                            animate={{opacity: 1, scale: 1, rotate: layout.rotate, y: [0, -12, 0]}}
                                            transition={{
                                                opacity: {delay: 0.3 + index * 0.15, duration: 0.6},
                                                scale: {delay: 0.3 + index * 0.15, duration: 0.6},
                                                rotate: {delay: 0.3 + index * 0.15, duration: 0.6},
                                                y: {delay: 1 + index * 0.4, duration: 5 + index, repeat: Infinity, ease: "easeInOut"},
                                            }}
                                            sx={{position: "absolute", top: layout.top, left: layout.left, zIndex: layout.z}}
                                        >
                                            <Paper
                                                component={RouterLink}
                                                to={`/products/${product.slug}`}
                                                elevation={0}
                                                sx={{
                                                    display: "block",
                                                    width: layout.size,
                                                    height: layout.size,
                                                    borderRadius: 6,
                                                    overflow: "hidden",
                                                    bgcolor: "#FFFFFF",
                                                    boxShadow: "0 30px 60px -20px rgba(12, 11, 9, 0.45)",
                                                    transition: "transform 300ms ease",
                                                    "&:hover": {transform: "scale(1.04)"},
                                                }}
                                            >
                                                <img src={product.image} alt={product.name} style={{width: "100%", height: "100%", objectFit: "contain"}}/>
                                            </Paper>
                                        </MotionBox>
                                    );
                                })}
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Categories */}
            <Container maxWidth="lg" sx={{py: {xs: 4, md: 6}}}>
                <Reveal>
                    <Typography variant="overline" color="primary">Shop by category</Typography>
                    <Typography variant="h3" component="h2" sx={{mb: 4}}>Everything for nails, lashes & brows</Typography>
                </Reveal>
                <Grid container spacing={3}>
                    {categories.map((category, index) => {
                        const {icon: Icon, text} = categoryMeta[category];
                        const count = products.filter((product) => product.category === category).length;
                        return (
                            <Grid item xs={12} sm={6} md={4} key={category}>
                                <Reveal delay={index * 0.1} style={{height: "100%"}}>
                                    <Paper
                                        component={RouterLink}
                                        to={`/products?category=${encodeURIComponent(category)}`}
                                        elevation={0}
                                        sx={(theme) => ({
                                            display: "flex", flexDirection: "column", gap: 2, height: "100%", p: 3.5,
                                            textDecoration: "none", borderRadius: 5, border: 1, borderColor: "divider",
                                            background: `linear-gradient(160deg, ${alpha(theme.palette.primary.main, 0.12)}, transparent 60%)`,
                                            transition: "transform 300ms ease, border-color 300ms ease",
                                            "&:hover": {transform: "translateY(-4px)", borderColor: "primary.main"},
                                            "&:hover .cat-arrow": {transform: "translateX(6px)"},
                                        })}
                                    >
                                        <Box sx={{width: 52, height: 52, borderRadius: 3, display: "grid", placeItems: "center", bgcolor: "primary.main", color: "primary.contrastText"}}>
                                            <Icon/>
                                        </Box>
                                        <Typography variant="h5" component="h3">{category}</Typography>
                                        <Typography color="text.secondary" sx={{flexGrow: 1}}>{text}</Typography>
                                        <Stack direction="row" alignItems="center" spacing={1} sx={{color: "primary.main", fontWeight: 700}}>
                                            <span>{count} products</span>
                                            <ArrowForwardRoundedIcon className="cat-arrow" fontSize="small" sx={{transition: "transform 250ms ease"}}/>
                                        </Stack>
                                    </Paper>
                                </Reveal>
                            </Grid>
                        );
                    })}
                </Grid>
            </Container>

            {/* Featured */}
            <Container maxWidth="lg" sx={{py: {xs: 4, md: 6}}}>
                <Reveal>
                    <Stack direction={{xs: "column", sm: "row"}} justifyContent="space-between" alignItems={{xs: "flex-start", sm: "flex-end"}} spacing={2} sx={{mb: 4}}>
                        <Box>
                            <Typography variant="overline" color="primary">Featured</Typography>
                            <Typography variant="h3" component="h2">Customer favourites</Typography>
                        </Box>
                        <Button component={RouterLink} to="/products" endIcon={<ArrowForwardRoundedIcon/>}>View all products</Button>
                    </Stack>
                </Reveal>
                <Grid container spacing={3}>
                    {featured.map((product, index) => (
                        <Grid item xs={12} sm={6} md={3} key={product.slug}>
                            <Reveal delay={index * 0.08} style={{height: "100%"}}>
                                <ProductCard product={product}/>
                            </Reveal>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* Perks */}
            <Container maxWidth="lg" sx={{py: {xs: 4, md: 6}}}>
                <Grid container spacing={3}>
                    {perks.map(({icon: Icon, title, text}, index) => (
                        <Grid item xs={12} md={4} key={title}>
                            <Reveal delay={index * 0.1}>
                                <Stack direction="row" spacing={2} alignItems="flex-start">
                                    <Icon color="primary" sx={{fontSize: 32, mt: 0.5}}/>
                                    <Box>
                                        <Typography variant="h6" component="h3">{title}</Typography>
                                        <Typography color="text.secondary">{text}</Typography>
                                    </Box>
                                </Stack>
                            </Reveal>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* CTA */}
            <Container maxWidth="lg" sx={{pt: {xs: 4, md: 6}}}>
                <Reveal>
                    <Box sx={{
                        position: "relative", overflow: "hidden", borderRadius: 6, p: {xs: 4, md: 8}, textAlign: "center",
                        bgcolor: "#0C0B09", color: "#F5F1E8",
                        backgroundImage: "radial-gradient(circle at 20% 0%, rgba(212,168,75,0.35), transparent 50%), radial-gradient(circle at 90% 100%, rgba(181,101,107,0.3), transparent 45%)",
                    }}>
                        <Typography variant="h3" component="h2" sx={{mb: 2}}>
                            Ready to <Box component="span" sx={{...goldText, fontStyle: "italic"}}>elevate</Box> your beauty routine?
                        </Typography>
                        <Typography sx={{mb: 4, opacity: 0.8, maxWidth: 560, mx: "auto"}}>
                            Browse the full catalogue or reach out — we will be happy to help you choose the right products.
                        </Typography>
                        <Button component={RouterLink} to="/products" variant="contained" size="large" endIcon={<ArrowForwardRoundedIcon/>}>
                            Explore the catalogue
                        </Button>
                    </Box>
                </Reveal>
            </Container>
        </Page>
    );
};

export default Home;
