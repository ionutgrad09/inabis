import {Link as RouterLink} from "react-router-dom";
import {Box, Container, Divider, Link, Stack, Typography} from "@mui/material";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import logo from "../photos/inabis_logo_mark.png";
import {navItems} from "./AppBar";
import {CONTACT_EMAIL} from "../contact";

const Footer = () => {
    return (
        <Box component="footer" sx={{mt: {xs: 8, md: 12}, borderTop: 1, borderColor: "divider", bgcolor: "background.paper"}}>
            <Container maxWidth="lg" sx={{py: {xs: 5, md: 6}}}>
                <Stack direction={{xs: "column", md: "row"}} spacing={4} justifyContent="space-between">
                    <Stack spacing={1.5} sx={{maxWidth: 360}}>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                            <img src={logo} alt="" style={{height: 40, width: 40, borderRadius: "50%"}}/>
                            <Typography sx={{fontWeight: 800, letterSpacing: "0.12em"}}>INABIS VLA</Typography>
                        </Stack>
                        <Typography variant="body2" color="text.secondary">
                            Professional nail, lash and brow essentials, selected for beauty professionals and enthusiasts.
                        </Typography>
                    </Stack>

                    <Stack direction="row" spacing={{xs: 6, md: 10}}>
                        <Stack spacing={1}>
                            <Typography variant="overline" color="text.secondary">Explore</Typography>
                            {navItems.map((item) => (
                                <Link key={item.to} component={RouterLink} to={item.to} underline="hover" color="text.primary">
                                    {item.label}
                                </Link>
                            ))}
                        </Stack>
                        <Stack spacing={1}>
                            <Typography variant="overline" color="text.secondary">Contact</Typography>
                            <Link href={`mailto:${CONTACT_EMAIL}`} underline="hover" color="text.primary"
                                  sx={{display: "inline-flex", alignItems: "center", gap: 1}}>
                                <MailOutlineRoundedIcon fontSize="small"/> {CONTACT_EMAIL}
                            </Link>
                        </Stack>
                    </Stack>
                </Stack>

                <Divider sx={{my: 4}}/>

                <Typography variant="body2" color="text.secondary">
                    © {new Date().getFullYear()} INABIS VLA S.R.L. All rights reserved.
                </Typography>
            </Container>
        </Box>
    );
};

export default Footer;
