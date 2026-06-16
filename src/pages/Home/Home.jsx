import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Button, Grid } from '@mui/material';
import { TEMPLATES } from '../../data/templates';
import { setSelectedTemplate } from '../../store/slices/TemplateSlice';
import TemplateThumbnail from '../../components/TemplateThumbnail';
import './home.css';

const Home = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleSelectTemplate = (templateId) => {
        dispatch(setSelectedTemplate(templateId));
        navigate('/details');
    };

    return (
        <div className="home-page">
            <section className="home-hero">
                <div className="home-hero-content">
                    <span className="home-badge">Free &amp; easy to use</span>
                    <h1 className="home-title">
                        Build your resume in <span>minutes</span>
                    </h1>
                    <p className="home-subtitle">
                        Choose a template, fill in your details, and download a polished PDF resume ready to send to employers.
                    </p>
                    <div className="home-hero-actions">
                        <Button
                            onClick={() => handleSelectTemplate(1)}
                            variant="contained"
                            className="home-cta-primary"
                        >
                            Start building
                        </Button>
                        <Button
                            onClick={() => navigate('/about')}
                            variant="outlined"
                            className="home-cta-secondary"
                        >
                            Learn more
                        </Button>
                    </div>
                </div>
            </section>

            <section className="home-templates">
                <div className="home-templates-header">
                    <h2>Choose a template</h2>
                    <p>Pick a design that fits your style. You can edit everything after selecting.</p>
                </div>

                <Grid container spacing={3}>
                    {TEMPLATES.map((template) => (
                        <Grid item xs={12} sm={6} md={4} key={template.id}>
                            <article className="template-card">
                                <div className="template-image-wrap">
                                    <TemplateThumbnail template={template} />
                                    <div className="template-overlay">
                                        <Button
                                            onClick={() => handleSelectTemplate(template.id)}
                                            variant="contained"
                                            className="template-select-btn"
                                        >
                                            Use this template
                                        </Button>
                                    </div>
                                </div>
                                <div className="template-info">
                                    <h3>{template.name}</h3>
                                    <p>{template.description}</p>
                                </div>
                            </article>
                        </Grid>
                    ))}
                </Grid>
            </section>
        </div>
    );
};

export default Home;
