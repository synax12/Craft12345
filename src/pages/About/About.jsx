import { Grid, Typography, Link, IconButton } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import './about.css'

const About = () => {
    return (
        <div className="about-page">
            <div className="about-us-container">
                <h1 className="about-us-heading">About CraftCv</h1>
                <p className="about-us-lead">
                    A simple, free tool to help you create a professional resume and download it as a PDF.
                </p>
                <p className="about-us-description">
                    We built this app to give job seekers a fast way to craft polished resumes without complicated software. Pick a template, add your experience, and export when you are ready.
                </p>
                <p className="about-us-description">
                    Your data stays in your browser session while you work. We prioritize clarity and ease of use so you can focus on presenting your best self to employers.
                </p>
                <p className="about-us-description">
                    Have feedback or ideas? We would love to hear from you — feel free to <Link href="mailto:support@example.com" className="about-us-link">reach out</Link> anytime.
                </p>

                <Typography variant="h6" className="share-text">
                    Share with friends and colleagues
                </Typography>
                <Grid container className="share-icons" justifyContent="center">
                    <Grid item>
                        <IconButton aria-label="Share on WhatsApp">
                            <WhatsAppIcon />
                        </IconButton>
                    </Grid>
                    <Grid item>
                        <IconButton aria-label="Share on LinkedIn">
                            <LinkedInIcon />
                        </IconButton>
                    </Grid>
                    <Grid item>
                        <IconButton aria-label="Share on Twitter">
                            <TwitterIcon />
                        </IconButton>
                    </Grid>
                    <Grid item>
                        <IconButton aria-label="Share on Facebook">
                            <FacebookIcon />
                        </IconButton>
                    </Grid>
                    <Grid item>
                        <IconButton aria-label="Share via email">
                            <EmailIcon />
                        </IconButton>
                    </Grid>
                </Grid>
            </div>
        </div>
    )
}

export default About;
