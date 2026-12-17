import {useMemo} from "react";
import {useSearchParams} from "react-router-dom";
import {AnimatePresence, motion} from "framer-motion";
import {Box, Button, Chip, Container, IconButton, InputAdornment, MenuItem, Stack, TextField, Typography} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";
import Page from "../components/Page";
import ProductCard from "../components/ProductCard";
import {categories, normalize, products} from "../products";
import {goldText} from "../theme";

const ALL = "All";

const sortOptions = {
    featured: {label: "Featured", compare: () => 0},
    "price-asc": {label: "Price: low to high", compare: (a, b) => a.price - b.price},
    "price-desc": {label: "Price: high to low", compare: (a, b) => b.price - a.price},
    name: {label: "Name: A to Z", compare: (a, b) => a.name.localeCompare(b.name)},
};

export const filterProducts = (list, {query = "", category = ALL, sort = "featured"} = {}) => {
    const needle = normalize(query);
    const compare = (sortOptions[sort] ?? sortOptions.featured).compare;
    return list
        .filter((product) => category === ALL || product.category === category)
        .filter((product) => normalize(product.name).includes(needle))
        .sort(compare);
};

const Products = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") ?? "";
    const category = categories.includes(searchParams.get("category")) ? searchParams.get("category") : ALL;
    const sort = sortOptions[searchParams.get("sort")] ? searchParams.get("sort") : "featured";

    const updateParam = (key, value, defaultValue) => {
        setSearchParams((params) => {
            const next = new URLSearchParams(params);
            if (!value || value === defaultValue) next.delete(key); else next.set(key, value);
            return next;
        }, {replace: true});
    };

    const visible = useMemo(() => filterProducts(products, {query, category, sort}), [query, category, sort]);

    return (
        <Page title="Products">
            <Container maxWidth="lg" sx={{pt: {xs: 5, md: 8}}}>
                <Stack spacing={1} sx={{mb: 4}}>
                    <Typography variant="overline" color="primary">Catalogue</Typography>
                    <Typography variant="h2" component="h1">
                        Our <Box component="span" sx={{...goldText, fontStyle: "italic"}}>products</Box>
                    </Typography>
                    <Typography color="text.secondary" sx={{maxWidth: 560}}>
                        Professional nail, lash and brow care. Search by name or narrow down by category.
                    </Typography>
                </Stack>

                <Box sx={(theme) => ({
                    position: "sticky", top: {xs: 72, md: 88}, zIndex: 2, mb: 4, p: 1.5,
                    borderRadius: 6, border: 1, borderColor: "divider",
                    bgcolor: theme.palette.mode === "dark" ? "rgba(22,20,15,0.8)" : "rgba(255,255,255,0.8)",
                    backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
                })}>
                    <Stack direction={{xs: "column", md: "row"}} spacing={1.5} alignItems={{md: "center"}}>
                        <TextField
                            value={query}
                            onChange={(event) => updateParam("q", event.target.value, "")}
                            placeholder="Search products by name…"
                            size="small"
                            inputProps={{"aria-label": "Search products by name"}}
                            sx={{flexGrow: 1}}
                            InputProps={{
                                startAdornment: <InputAdornment position="start"><SearchRoundedIcon/></InputAdornment>,
                                endAdornment: query && (
                                    <InputAdornment position="end">
                                        <IconButton size="small" aria-label="Clear search" onClick={() => updateParam("q", "", "")}>
                                            <CloseRoundedIcon fontSize="small"/>
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <Stack direction="row" spacing={1} sx={{overflowX: "auto", pb: {xs: 0.5, md: 0}, "&::-webkit-scrollbar": {display: "none"}}}>
                            {[ALL, ...categories].map((item) => (
                                <Chip
                                    key={item}
                                    label={item}
                                    clickable
                                    color={item === category ? "primary" : "default"}
                                    variant={item === category ? "filled" : "outlined"}
                                    aria-pressed={item === category}
                                    onClick={() => updateParam("category", item, ALL)}
                                />
                            ))}
                        </Stack>
                        <TextField
                            select
                            size="small"
                            value={sort}
                            onChange={(event) => updateParam("sort", event.target.value, "featured")}
                            label="Sort"
                            sx={{minWidth: 190}}
                        >
                            {Object.entries(sortOptions).map(([value, {label}]) => (
                                <MenuItem key={value} value={value}>{label}</MenuItem>
                            ))}
                        </TextField>
                    </Stack>
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{mb: 2}} aria-live="polite">
                    {visible.length} {visible.length === 1 ? "product" : "products"}
                </Typography>

                <Box
                    component={motion.div}
                    layout
                    sx={{
                        display: "grid",
                        gap: 3,
                        gridTemplateColumns: {xs: "repeat(auto-fill, minmax(160px, 1fr))", sm: "repeat(auto-fill, minmax(240px, 1fr))"},
                    }}
                >
                    <AnimatePresence mode="popLayout">
                        {visible.map((product, index) => (
                            <motion.div
                                key={product.slug}
                                layout
                                initial={{opacity: 0, scale: 0.92, y: 20}}
                                animate={{opacity: 1, scale: 1, y: 0, transition: {delay: Math.min(index, 8) * 0.04}}}
                                exit={{opacity: 0, scale: 0.9, transition: {duration: 0.2}}}
                                transition={{type: "spring", stiffness: 260, damping: 26}}
                            >
                                <ProductCard product={product}/>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </Box>

                {visible.length === 0 && (
                    <Stack component={motion.div} initial={{opacity: 0}} animate={{opacity: 1}} alignItems="center" spacing={2} sx={{py: 10, textAlign: "center"}}>
                        <SearchOffRoundedIcon sx={{fontSize: 56, color: "text.secondary"}}/>
                        <Typography variant="h5">No products match your search</Typography>
                        <Typography color="text.secondary">Try another name or clear the filters.</Typography>
                        <Button variant="outlined" onClick={() => setSearchParams({}, {replace: true})}>Clear filters</Button>
                    </Stack>
                )}
            </Container>
        </Page>
    );
};

export default Products;
