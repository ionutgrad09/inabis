import {Link as RouterLink} from "react-router-dom";
import {motion} from "framer-motion";
import {Box, Card, CardActionArea, Chip, Stack, Typography} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import {formatPrice} from "../products";

const ProductCard = ({product}) => {
    return (
        <Card
            component={motion.div}
            whileHover={{y: -6}}
            transition={{type: "spring", stiffness: 300, damping: 22}}
            elevation={0}
            sx={(theme) => ({
                height: "100%",
                border: 1,
                borderColor: "divider",
                borderRadius: 3,
                transition: "box-shadow 300ms ease, border-color 300ms ease",
                "&:hover": {
                    borderColor: "primary.main",
                    boxShadow: theme.palette.mode === "dark"
                        ? "0 24px 48px -16px rgba(212, 168, 75, 0.25)"
                        : "0 24px 48px -20px rgba(23, 20, 15, 0.25)",
                },
                "&:hover .product-image": {transform: "scale(1.07)"},
                "&:hover .product-arrow": {transform: "translateX(4px)", opacity: 1},
            })}
        >
            <CardActionArea
                component={RouterLink}
                to={`/products/${product.slug}`}
                sx={{height: "100%", display: "flex", flexDirection: "column", alignItems: "stretch"}}
            >
                <Box sx={{position: "relative", bgcolor: "#FFFFFF", aspectRatio: "1 / 1", overflow: "hidden"}}>
                    <Box
                        component="img"
                        className="product-image"
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        sx={{width: "100%", height: "100%", objectFit: "contain", transition: "transform 600ms cubic-bezier(.2,.8,.2,1)"}}
                    />
                    <Chip
                        label={product.category}
                        size="small"
                        sx={{position: "absolute", top: 12, left: 12, bgcolor: "rgba(23,20,15,0.85)", color: "#F3D98B", backdropFilter: "blur(6px)"}}
                    />
                </Box>
                <Stack spacing={1} sx={{p: 2.5, flexGrow: 1}}>
                    <Typography variant="subtitle1" component="h3" sx={{fontWeight: 700, lineHeight: 1.3, textTransform: "capitalize"}}>
                        {product.name}
                    </Typography>
                    <Box sx={{flexGrow: 1}}/>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Typography variant="h6" color="primary">{formatPrice(product.price)}</Typography>
                        <ArrowForwardRoundedIcon
                            className="product-arrow"
                            color="primary"
                            sx={{opacity: 0.5, transition: "transform 250ms ease, opacity 250ms ease"}}
                        />
                    </Stack>
                </Stack>
            </CardActionArea>
        </Card>
    );
};

export default ProductCard;
