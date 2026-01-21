export interface LegalSection {
    title?: string;
    content: string[]; // Content can be HTML strings
}

export const cookiePolicyData: LegalSection[] = [
    {
        title: "Introduction",
        content: [
            "We are committed to providing you with a productive and privacy-friendly website experience, part of this functionality is facilitated through the use of cookies.",
            "Our website uses cookies.",
            "By using our website you consent to our use of cookies in accordance with the terms of this policy. If you want to adjust or remove certain cookies, please see the information below."
        ]
    },
    {
        title: "What are cookies",
        content: [
            "A cookie is a file containing an identifier (a string of letters and numbers) that we store on your browser or the hard drive of your computer (or other device such as mobile phone) if you agree. The identifier is then sent back to the server each time the browser requests a page from the server.",
            "Cookies may be either \"persistent\" cookies or \"session\" cookies: a persistent cookie will be stored by a web browser and will remain valid until its set expiry date, unless deleted by the user before the expiry date; a session cookie, on the other hand, will expire at the end of the user session, when the web browser is closed. We use both session and persistent cookies on our website.",
            "Cookies do not typically contain any information that personally identifies a user.",
            "Cookies can be used by web servers to identify and track users as they navigate different pages on a website and identify users returning to a website."
        ]
    },
    {
        title: "How do we use cookies",
        content: [
            "We use cookies to make our website easier for you to use and for collecting information to help us understand how our site is used. You can remove any cookies already stored on your computer."
        ]
    },
    {
        title: "Analytics cookies",
        content: [
            "We use Google Analytics to analyse the use of our website and so that we can improve it for individuals that visit and use it.",
            "Google Analytics is a web analytics tool that helps website owners understand how visitors engage with their website. Google Analytics customers can view a variety of reports about how visitors interact with their website so that they can improve it.",
            "Like many services, Google Analytics uses first-party cookies to track visitor interactions as in our case, where they are used to collect information about how visitors use our site. We then use the information to compile reports and to help us improve our site.",
            "Cookies contain information that is transferred to your computer’s hard drive. These cookies are used to store information, such as the time that the current visit occurred, whether the visitor has been to the site before and what site referred the visitor to the web page.",
            "Google Analytics collects information anonymously. It reports website trends without identifying individual visitors."
        ]
    },
    {
        title: "How do you change cookie preferences or block cookies?",
        content: [
            "Within your browser, you can choose whether you wish to accept cookies or not. Different browsers make different controls available to you. Generally, your browser will offer you the choice to accept, refuse or delete cookies at all times, or those from providers that website owners use i.e. third party cookies, or those from specific websites. Each browser's website should contain instructions on how you can do this.",
            "To disable cookies for this website visit the cookie management page for your browser. Links to the cookie management page for the most popular web browsers:",
            "<ul><li><a href=\"https://support.google.com/chrome/answer/95647?hl=en\" target=\"_blank\">Manage cookies in Chrome</a></li><li><a href=\"https://support.mozilla.org/en-/kb/enable-and-disable-cookies-website-preferences\" target=\"_blank\">Manage cookies in Firefox</a></li><li><a href=\"https://www.allaboutcookies.org/manage-cookies/safari.html\" target=\"_blank\">Manage cookies in Safari</a></li><li><a href=\"https://support.microsoft.com/en-us/help/17442/windows-internet-explorer-delete-manage-cookies\" target=\"_blank\">Manage cookies in Internet Explorer</a></li></ul>",
            "Please be aware that if you block all cookies on our website, you may be unable to access certain areas of our website and certain functions and pages will not work in the usual way."
        ]
    },
    {
        title: "Deleting cookies",
        content: [
            "You may also choose to delete the cookies already stored on your computer.",
            "Deleting cookies will have a negative impact on the usability of many websites.",
            "For further information please refer to: <a href=\"https://www.aboutcookies.org/how-to-delete-cookies\" target=\"_blank\">https://www.aboutcookies.org/how-to-delete-cookies</a>"
        ]
    },
    {
        title: "General Information about cookies",
        content: [
            "For comprehensive information, including how to restrict, block and delete cookies, please visit: <a href=\"https://www.aboutcookies.org/\" target=\"_blank\">https://www.aboutcookies.org/</a>"
        ]
    }
];
