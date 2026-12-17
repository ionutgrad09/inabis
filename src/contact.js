export const CONTACT_EMAIL = "office@inabisvla.com";

export const mailtoLink = ({subject = "", body = ""} = {}) => {
    const params = new URLSearchParams();
    if (subject) params.set("subject", subject);
    if (body) params.set("body", body);
    const query = params.toString().replace(/\+/g, "%20");
    return `mailto:${CONTACT_EMAIL}${query ? `?${query}` : ""}`;
};
