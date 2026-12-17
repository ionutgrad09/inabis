import {useState} from "react";
import {Link as RouterLink, Navigate, useParams} from "react-router-dom";
import {motion} from "framer-motion";
import {Box, Breadcrumbs, Button, Chip, Container, Divider, Grid, Link, Paper, Snackbar, Stack, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import SupportAgentRoundedIcon from "@mui/icons-material/SupportAgentRounded";
import Page from "../components/Page";
import Reveal from "../components/Reveal";
import ProductCard from "../components/ProductCard";
import {findProductBySlug, formatPrice, products} from "../products";
import {CONTACT_EMAIL, mailtoLink} from "../contact";

const ProductImage = ({product}) => {
    const [origin, setOrigin] = useState("50% 50%");
    const [zoomed, setZoomed] = useState(false);

    const onMove = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setOrigin(`${((event.clientX - rect.left) / rect.width) * 100}% ${((event.clientY - rect.top) / rect.height) * 100}%`);
    };

    return (
        <Paper
            elevation={0}
            onMouseEnter={() => setZoomed(true)}
            onMouseLeave={() => setZoomed(false)}
            onMouseMove={onMove}
            sx={(theme) => ({
                position: "relative", overflow: "hidden", borderRadius: 6, aspectRatio: "1 / 1", bgcolor: "#FFFFFF",
                border: 1, borderColor: "divider", cursor: "zoom-in",
                boxShadow: `0 40px 80px -40px ${alpha(theme.palette.mode === "dark" ? theme.palette.primary.main : "#17140F", 0.45)}`,
            })}
        >
            <Box
                component={motion.img}
                initial={{opacity: 0, scale: 0.9}}
                animate={{opacity: 1, scale: zoomed ? 1.8 : 1}}
                transition={{duration: zoomed ? 0.35 : 0.5, ease: [0.2, 0.8, 0.2, 1]}}
                src={product.image}
                alt={product.name}
                sx={{width: "100%", height: "100%", objectFit: "contain", transformOrigin: origin}}
            />
            <Chip
                label={product.category}
                sx={{position: "absolute", top: 16, left: 16, bgcolor: "rgba(23,20,15,0.85)", color: "#F3D98B"}}
            />
        </Paper>
    );
};

const ProductDetail = () => {
    const {slug} = useParams();
    const product = findProductBySlug(slug);
    const [copied, setCopied] = useState(false);

    if (!product) {
        return <Navigate to="/products" replace/>;
    }

    const related = products.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 4);
    const paragraphs = product.description.split("\n");
    const orderLink = mailtoLink({
        subject: `Order request: ${product.name}`,
        body: `Hello,\n\nI would like to order:\n- ${product.name} (${formatPrice(product.price)}) x 1\n\nName:\nPhone:\nDelivery address:\n\nThank you!`,
    });

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopied(true);
        } catch {
            window.location.href = mailtoLink();
        }
    };

    return (
        <Page title={product.name}>
            <Container maxWidth="lg" sx={{pt: {xs: 3, md: 5}}}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{mb: {xs: 3, md: 5}}} spacing={2}>
                    <Breadcrumbs sx={{display: {xs: "none", sm: "flex"}, "& a": {color: "text.secondary"}}}>
                        <Link component={RouterLink} to="/" underline="hover">Home</Link>
                        <Link component={RouterLink} to="/products" underline="hover">Products</Link>
                        <Link component={RouterLink} to={`/products?category=${encodeURIComponent(product.category)}`} underline="hover">{product.category}</Link>
                        <Typography color="text.primary" sx={{textTransform: "capitalize", maxWidth: 260}} noWrap>{product.name}</Typography>
                    </Breadcrumbs>
                    <Button component={RouterLink} to="/products" startIcon={<ArrowBackRoundedIcon/>} sx={{flexShrink: 0}}>
                        All products
                    </Button>
                </Stack>

                <Grid container spacing={{xs: 4, md: 8}} alignItems="flex-start">
                    <Grid item xs={12} md={6}>
                        <Box sx={{position: {md: "sticky"}, top: {md: 110}}}>
                            <ProductImage key={product.slug} product={product}/>
                        </Box>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Stack
                            key={product.slug}
                            component={motion.div}
                            initial="hidden"
                            animate="visible"
                            variants={{visible: {transition: {staggerChildren: 0.08, delayChildren: 0.1}}}}
                            spacing={3}
                        >
                            {[
                                <Typography key="category" variant="overline" color="primary">{product.category}</Typography>,
                                <Typography key="name" variant="h2" component="h1" sx={{textTransform: "capitalize", lineHeight: 1.1}}>
                                    {product.name}
                                </Typography>,
                                <Typography key="price" variant="h3" component="p" color="primary" sx={{fontFamily: "inherit", fontWeight: 800}}>
                                    {formatPrice(product.price)}
                                </Typography>,
                                <Stack key="description" spacing={1.5}>
                                    {paragraphs.map((text) => (
                                        <Typography key={text} color="text.secondary" sx={{fontSize: 17, lineHeight: 1.75}}>{text}</Typography>
                                    ))}
                                </Stack>,
                                <Stack key="actions" direction={{xs: "column", sm: "row"}} spacing={1.5}>
                                    <Button href={orderLink} variant="contained" size="large" startIcon={<MailOutlineRoundedIcon/>}>
                                        Order by email
                                    </Button>
                                    <Button onClick={copyEmail} variant="outlined" size="large" startIcon={<ContentCopyRoundedIcon/>}>
                                        Copy email address
                                    </Button>
                                </Stack>,
                                <Paper key="info" elevation={0} sx={(theme) => ({p: 2.5, borderRadius: 4, bgcolor: alpha(theme.palette.primary.main, 0.08)})}>
                                    <Stack spacing={1.5}>
                                        <Stack direction="row" spacing={1.5} alignItems="center">
                                            <VerifiedRoundedIcon color="primary"/>
                                            <Typography>Professional salon quality</Typography>
                                        </Stack>
                                        <Divider/>
                                        <Stack direction="row" spacing={1.5} alignItems="center">
                                            <SupportAgentRoundedIcon color="primary"/>
                                            <Typography>
                                                To place an order, write to us at{" "}
                                                <Link href={mailtoLink()} sx={{fontWeight: 700}}>{CONTACT_EMAIL}</Link>
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                </Paper>,
                            ].map((child) => (
                                <motion.div key={child.key} variants={{hidden: {opacity: 0, y: 18}, visible: {opacity: 1, y: 0}}}>
                                    {child}
                                </motion.div>
                            ))}
                        </Stack>
                    </Grid>
                </Grid>

                {related.length > 0 && (
                    <Box sx={{mt: {xs: 8, md: 12}}}>
                        <Reveal>
                            <Typography variant="overline" color="primary">You may also like</Typography>
                            <Typography variant="h4" component="h2" sx={{mb: 3}}>More in {product.category}</Typography>
                        </Reveal>
                        <Grid container spacing={3}>
                            {related.map((item, index) => (
                                <Grid item xs={6} md={3} key={item.slug}>
                                    <Reveal delay={index * 0.08} style={{height: "100%"}}>
                                        <ProductCard product={item}/>
                                    </Reveal>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                )}
            </Container>

            <Snackbar
                open={copied}
                autoHideDuration={2500}
                onClose={() => setCopied(false)}
                message={`${CONTACT_EMAIL} copied to clipboard`}
                anchorOrigin={{vertical: "bottom", horizontal: "center"}}
            />
        </Page>
    );
};

export default ProductDetail;
