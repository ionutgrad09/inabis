import {useState} from "react";
import {motion} from "framer-motion";
import {Alert, Box, Button, Container, Grid, Link, MenuItem, Paper, Stack, TextField, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import Page from "../components/Page";
import Reveal from "../components/Reveal";
import {products} from "../products";
import {CONTACT_EMAIL, mailtoLink} from "../contact";
import {goldText} from "../theme";

const GENERAL = "General question";

const infoCards = [
    {icon: MailOutlineRoundedIcon, title: "Email", content: <Link href={mailtoLink()} sx={{fontWeight: 700}}>{CONTACT_EMAIL}</Link>},
    {icon: BusinessRoundedIcon, title: "Company", content: "INABIS VLA S.R.L."},
    {icon: ScheduleRoundedIcon, title: "Response time", content: "We reply to every message as soon as possible."},
];

const emptyForm = {name: "", email: "", topic: GENERAL, message: ""};

export const validate = (form) => {
    const errors = {};
    if (!form.name.trim()) errors.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Please enter a valid email address";
    if (form.message.trim().length < 10) errors.message = "Please write at least 10 characters";
    return errors;
};

const Contact = () => {
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);

    const update = (field) => (event) => {
        setForm((current) => ({...current, [field]: event.target.value}));
        setErrors((current) => ({...current, [field]: undefined}));
    };

    const onSubmit = (event) => {
        event.preventDefault();
        const found = validate(form);
        setErrors(found);
        if (Object.keys(found).length > 0) return;

        const subject = form.topic === GENERAL ? `Question from ${form.name}` : `Order request: ${form.topic}`;
        const body = `${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`;
        window.location.href = mailtoLink({subject, body});
        setSent(true);
    };

    return (
        <Page title="Contact">
            <Container maxWidth="lg" sx={{pt: {xs: 5, md: 8}}}>
                <Grid container spacing={{xs: 5, md: 8}}>
                    <Grid item xs={12} md={5}>
                        <Stack spacing={2}>
                            <Typography variant="overline" color="primary">Contact</Typography>
                            <Typography variant="h2" component="h1">
                                Let's <Box component="span" sx={{...goldText, fontStyle: "italic"}}>talk</Box>
                            </Typography>
                            <Typography color="text.secondary" sx={{fontSize: 17}}>
                                Want to place an order, ask about a product or get advice? Send us a message and we will get back to you.
                            </Typography>
                        </Stack>

                        <Stack spacing={2} sx={{mt: 4}}>
                            {infoCards.map(({icon: Icon, title, content}, index) => (
                                <Reveal key={title} delay={0.1 + index * 0.1}>
                                    <Paper elevation={0} sx={{p: 2.5, borderRadius: 4, border: 1, borderColor: "divider", display: "flex", gap: 2, alignItems: "center"}}>
                                        <Box sx={(theme) => ({
                                            width: 48, height: 48, flexShrink: 0, borderRadius: 3, display: "grid", placeItems: "center",
                                            bgcolor: alpha(theme.palette.primary.main, 0.15), color: "primary.main",
                                        })}>
                                            <Icon/>
                                        </Box>
                                        <Box sx={{minWidth: 0, overflowWrap: "anywhere"}}>
                                            <Typography variant="body2" color="text.secondary">{title}</Typography>
                                            <Typography component="div">{content}</Typography>
                                        </Box>
                                    </Paper>
                                </Reveal>
                            ))}
                        </Stack>
                    </Grid>

                    <Grid item xs={12} md={7}>
                        <Paper
                            component={motion.form}
                            initial={{opacity: 0, y: 24}}
                            animate={{opacity: 1, y: 0}}
                            transition={{delay: 0.15, duration: 0.5}}
                            onSubmit={onSubmit}
                            noValidate
                            elevation={0}
                            sx={(theme) => ({
                                p: {xs: 3, md: 5}, borderRadius: 6, border: 1, borderColor: "divider",
                                background: `linear-gradient(160deg, ${alpha(theme.palette.primary.main, 0.1)}, ${theme.palette.background.paper} 45%)`,
                                "& .MuiOutlinedInput-root": {borderRadius: 3},
                            })}
                        >
                            <Typography variant="h5" component="h2" sx={{mb: 3}}>Send us a message</Typography>
                            <Grid container spacing={2.5}>
                                <Grid item xs={12} sm={6}>
                                    <TextField label="Your name" fullWidth value={form.name} onChange={update("name")}
                                               error={Boolean(errors.name)} helperText={errors.name} autoComplete="name"/>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField label="Your email" type="email" fullWidth value={form.email} onChange={update("email")}
                                               error={Boolean(errors.email)} helperText={errors.email} autoComplete="email"/>
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField select label="Topic" fullWidth value={form.topic} onChange={update("topic")}>
                                        <MenuItem value={GENERAL}>{GENERAL}</MenuItem>
                                        {products.map((product) => (
                                            <MenuItem key={product.slug} value={product.name} sx={{textTransform: "capitalize"}}>
                                                Order: {product.name}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField label="Message" fullWidth multiline minRows={5} value={form.message} onChange={update("message")}
                                               error={Boolean(errors.message)} helperText={errors.message}/>
                                </Grid>
                                <Grid item xs={12}>
                                    <Button type="submit" variant="contained" size="large" endIcon={<SendRoundedIcon/>} fullWidth>
                                        Send message
                                    </Button>
                                </Grid>
                            </Grid>
                            {sent && (
                                <Alert severity="success" sx={{mt: 3, borderRadius: 3}} onClose={() => setSent(false)}>
                                    Your email app should open with the message ready to send. If it doesn't, write to us at {CONTACT_EMAIL}.
                                </Alert>
                            )}
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Page>
    );
};

export default Contact;
