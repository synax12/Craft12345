import Container from 'react-bootstrap/Container';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { getTemplateById } from '../../data/templates';
import Profile from '../../components/Profile';
import AboutMe from '../../components/AboutMe';
import Experience from '../../components/Experience';
import Education from '../../components/Education';
import Skills from '../../components/Skills';

const Details = () => {
    const selectedTemplateId = useSelector((state) => state.template.selectedTemplateId);
    const selectedTemplate = getTemplateById(selectedTemplateId);

    return (
        <>
            <Container fluid className="p-0 top-image" />
            <Container className="bg-white pb-5" style={{ maxWidth: '900px' }}>
                <div className="text-center pt-4 pb-2">
                    <span className="template-badge">Selected template: {selectedTemplate.name}</span>
                </div>
                <Profile />
                <AboutMe />
                <Experience />
                <Education />
                <Skills />

                <div className="text-center my-5">
                    <NavLink className="btn-primary-app" to="/preview">
                        Preview &amp; Download PDF
                    </NavLink>
                </div>
            </Container>
        </>
    )
}

export default Details;
