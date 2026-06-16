import { Stack } from 'react-bootstrap';
import { BsLinkedin, BsGithub, BsGlobe } from 'react-icons/bs';
import { GiGraduateCap } from 'react-icons/gi';
import { HiLocationMarker, HiOfficeBuilding, HiOutlineMail, HiPhone } from 'react-icons/hi';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useSelector } from 'react-redux';
import { getTemplateById } from '../../data/templates';
import './pdf-templates.css';

function PdfComponent() {
    const { profile, file, aboutMe, experience, education, skills, template } = useSelector((state) => state);
    const selectedTemplate = getTemplateById(template.selectedTemplateId);
    const { primary, accent, sidebar, textOnDark, layout, name: templateName } = selectedTemplate;

    const printDocument = async () => {
        const input = document.getElementById('divToPrint');
        if (!input) return;

        const canvas = await html2canvas(input, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            scrollX: 0,
            scrollY: -window.scrollY,
            width: input.scrollWidth,
            height: input.scrollHeight,
            onclone: (clonedDoc) => {
                const cloned = clonedDoc.getElementById('divToPrint');
                if (!cloned) return;
                cloned.style.overflow = 'visible';
                cloned.style.height = 'auto';
                cloned.style.minHeight = 'auto';
            },
        });

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'pt', 'a4');
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = pageWidth;
        const imgHeight = (canvas.height * pageWidth) / canvas.width;

        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft > 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        pdf.save(`${templateName}-Resume.pdf`);
    };

    const GetIcon = (icon) => {
        switch (icon.icon) {
            case 'HiOutlineMail':
                return <HiOutlineMail size={30} />;
            case 'HiPhone':
                return <HiPhone size={30} />;
            case 'BsLinkedin':
                return <BsLinkedin size={30} />;
            case 'BsGithub':
                return <BsGithub size={30} />;
            case 'BsGlobe':
                return <BsGlobe size={30} />;
            default:
                return '●';
        }
    };

    const contactLinks = [];
    if (profile.email) contactLinks.push({ icon: 'HiOutlineMail', link: profile.email });
    if (profile.contact) contactLinks.push({ icon: 'HiPhone', link: profile.contact });
    if (profile.linkedin) contactLinks.push({ icon: 'BsLinkedin', link: profile.linkedin });
    if (profile.github) contactLinks.push({ icon: 'BsGithub', link: profile.github });
    if (profile.website) contactLinks.push({ icon: 'BsGlobe', link: profile.website });

    const ContactLinks = ({ compact = false }) => (
        contactLinks.map((item, id) => (
            <div
                className="pdf-contact-row"
                style={{
                    backgroundColor: id % 2 === 0 ? primary : accent,
                    color: textOnDark,
                }}
                key={id}
            >
                <p className="m-0"><GetIcon icon={item.icon} /></p>
                <span className="mx-2" />
                <p className="m-0 pdf-contact-text">{item.link}</p>
            </div>
        ))
    );

    const ProfileImage = ({ size = 150 }) => (
        <div className="d-flex justify-content-center">
            <img
                src={file}
                className="pdf-profile-image"
                style={{
                    height: size,
                    width: size,
                    borderColor: layout === 'header-modern' || layout === 'creative' ? textOnDark : '#fff',
                }}
                alt="Profile"
            />
        </div>
    );

    const SkillsBlock = ({ centered = false }) => (
        <Stack className={centered ? 'p-3 text-center' : 'p-3'}>
            <h4 className="pdf-section-title" style={{ color: primary }}>Skills</h4>
            <div className={`d-flex flex-wrap ${centered ? 'justify-content-center' : ''}`}>
                {skills.map((item, id) => (
                    <p
                        className="technology rounded pdf-skill-tag"
                        style={{ borderColor: accent, color: primary }}
                        key={id}
                    >
                        {item}
                    </p>
                ))}
            </div>
        </Stack>
    );

    const AboutBlock = () => (
        <div className="px-4 py-1">
            <h4 className="pdf-section-title" style={{ color: primary }}>About Me</h4>
            <p className="text-break">{aboutMe}</p>
            <hr style={{ borderColor: `${primary}33` }} />
        </div>
    );

    const ExperienceBlock = () => (
        <div className="px-4">
            <h4 className="pdf-section-title" style={{ color: primary }}>Experience</h4>
            {experience.map((item, id) => (
                <div className="d-flex justify-content-start py-1" key={id}>
                    <HiOfficeBuilding size={30} color={primary} />
                    <div className="px-3">
                        <h4>{item.title}</h4>
                        <p className="m-0">
                            {item.company} • {item.startMonth} {item.startYear}
                            {item.isWorking ? ' - Present' : ` - ${item.endMonth} ${item.endYear}`}
                        </p>
                        <p className="m-0">{item.location}</p>
                        <p>{item.description}</p>
                    </div>
                </div>
            ))}
            <hr style={{ borderColor: `${primary}33` }} />
        </div>
    );

    const EducationBlock = () => (
        <div className="px-4">
            <h4 className="pdf-section-title" style={{ color: primary }}>Education</h4>
            {education.map((item, id) => (
                <div className="d-flex justify-content-start py-1" key={id}>
                    <GiGraduateCap size={40} color={primary} />
                    <div className="px-3">
                        <h4>{item.institute}</h4>
                        <p className="m-0">{item.degree} • {item.fieldOfStudy}</p>
                        <p>{item.startYear} - {item.endYear} • Grade: {item.grade}</p>
                    </div>
                </div>
            ))}
        </div>
    );

    const SidebarProfile = ({ centered = true }) => (
        <>
            <ProfileImage />
            <Stack className={centered ? 'text-center' : ''}>
                <span className="font-bold m-2 fs-3" style={{ color: primary }}>{profile.name}</span>
                <p>{profile.tagline}</p>
                <p className="m-0"><HiOfficeBuilding size={20} /> {profile.position}</p>
                <p><HiLocationMarker size={20} /> {profile.location}</p>
            </Stack>
        </>
    );

    const renderSidebarLeft = () => (
        <div className="row pdf flex-nowrap m-0" style={{ background: '#fff' }}>
            <div className="col-5 p-0 py-2 pdf-sidebar" style={{ background: sidebar }}>
                <div>
                    <SidebarProfile />
                    <br />
                    <ContactLinks />
                    <br />
                    <SkillsBlock />
                </div>
            </div>
            <div className="col-7 p-0 py-4">
                <AboutBlock />
                <ExperienceBlock />
                <EducationBlock />
            </div>
        </div>
    );

    const renderSidebarRight = () => (
        <div className="row pdf flex-nowrap m-0" style={{ background: '#fff' }}>
            <div className="col-7 p-0 py-4">
                <AboutBlock />
                <ExperienceBlock />
                <EducationBlock />
            </div>
            <div className="col-5 p-0 py-2 pdf-sidebar" style={{ background: sidebar }}>
                <div>
                    <SidebarProfile />
                    <br />
                    <ContactLinks />
                    <br />
                    <SkillsBlock />
                </div>
            </div>
        </div>
    );

    const renderHeaderModern = () => (
        <div className="pdf pdf-header-modern m-0" style={{ background: '#fff' }}>
            <div className="pdf-modern-header" style={{ background: primary, color: textOnDark }}>
                <div className="d-flex align-items-center gap-4 px-4 py-4">
                    <ProfileImage size={120} />
                    <div>
                        <h1 className="pdf-modern-name m-0">{profile.name}</h1>
                        <p className="pdf-modern-tagline m-0">{profile.tagline}</p>
                        <p className="m-0 mt-2"><HiOfficeBuilding size={18} /> {profile.position}</p>
                        <p className="m-0"><HiLocationMarker size={18} /> {profile.location}</p>
                    </div>
                </div>
            </div>
            <div className="row flex-nowrap m-0">
                <div className="col-4 p-0 py-3 pdf-sidebar" style={{ background: sidebar }}>
                    <ContactLinks />
                    <SkillsBlock />
                </div>
                <div className="col-8 p-0 py-3">
                    <AboutBlock />
                    <ExperienceBlock />
                    <EducationBlock />
                </div>
            </div>
        </div>
    );

    const renderCreative = () => (
        <div className="pdf pdf-creative m-0" style={{ background: '#fff' }}>
            <div className="pdf-creative-top" style={{ background: primary }} />
            <div className="row flex-nowrap m-0">
                <div className="col-5 p-0 py-3 pdf-sidebar pdf-creative-sidebar" style={{ background: accent, color: textOnDark }}>
                    <div className="px-3">
                        <ProfileImage size={120} />
                        <Stack className="text-center mt-3">
                            <span className="font-bold m-2 fs-3">{profile.name}</span>
                            <p>{profile.tagline}</p>
                            <p className="m-0"><HiOfficeBuilding size={20} /> {profile.position}</p>
                            <p><HiLocationMarker size={20} /> {profile.location}</p>
                        </Stack>
                        <div className="pdf-creative-links">
                            {contactLinks.map((item, id) => (
                                <div className="pdf-creative-contact" key={id}>
                                    <GetIcon icon={item.icon} />
                                    <span>{item.link}</span>
                                </div>
                            ))}
                        </div>
                        <Stack className="p-3 text-center">
                            <h4 className="pdf-section-title" style={{ color: textOnDark }}>Skills</h4>
                            <div className="d-flex flex-wrap justify-content-center">
                                {skills.map((item, id) => (
                                    <p className="pdf-skill-tag pdf-skill-tag-light rounded" key={id}>{item}</p>
                                ))}
                            </div>
                        </Stack>
                    </div>
                </div>
                <div className="col-7 p-0 py-4">
                    <AboutBlock />
                    <ExperienceBlock />
                    <EducationBlock />
                </div>
            </div>
        </div>
    );

    const renderMinimal = () => (
        <div className="pdf pdf-minimal m-0 px-5 py-4" style={{ background: '#fff' }}>
            <div className="text-center mb-4">
                <ProfileImage size={100} />
                <h1 className="pdf-minimal-name" style={{ color: primary }}>{profile.name}</h1>
                <p className="pdf-minimal-tagline">{profile.tagline}</p>
                <p className="m-0">{profile.position} • {profile.location}</p>
                <div className="pdf-minimal-contacts mt-3">
                    {contactLinks.map((item, id) => (
                        <span key={id} className="pdf-minimal-contact">{item.link}</span>
                    ))}
                </div>
            </div>
            <SkillsBlock centered />
            <AboutBlock />
            <ExperienceBlock />
            <EducationBlock />
        </div>
    );

    const renderElegant = () => (
        <div className="pdf pdf-elegant m-0" style={{ background: '#fff' }}>
            <div className="pdf-elegant-header text-center py-4">
                <ProfileImage size={110} />
                <h1 className="pdf-elegant-name" style={{ color: primary }}>{profile.name}</h1>
                <p className="pdf-elegant-tagline">{profile.tagline}</p>
                <p className="m-0">{profile.position} | {profile.location}</p>
                <div className="pdf-elegant-rule" style={{ background: primary }} />
            </div>
            <div className="row flex-nowrap m-0">
                <div className="col-4 p-0 py-3 pdf-sidebar" style={{ background: sidebar }}>
                    <ContactLinks />
                    <SkillsBlock />
                </div>
                <div className="col-8 p-0 py-3">
                    <AboutBlock />
                    <ExperienceBlock />
                    <EducationBlock />
                </div>
            </div>
        </div>
    );

    const renderTraditional = () => (
        <div className="pdf pdf-traditional m-0 px-4 py-4" style={{ background: '#fff' }}>
            <div className="d-flex justify-content-between align-items-start pdf-traditional-header">
                <div>
                    <h1 className="pdf-traditional-name" style={{ color: primary }}>{profile.name}</h1>
                    <p className="m-0">{profile.position}</p>
                    <p className="m-0">{profile.location}</p>
                </div>
                <div className="text-end">
                    <ProfileImage size={90} />
                </div>
            </div>
            <div className="pdf-traditional-contacts my-3">
                {contactLinks.map((item, id) => (
                    <span key={id} style={{ color: accent }}>{item.link}</span>
                ))}
            </div>
            <div className="pdf-traditional-rule mb-4" style={{ background: primary }} />
            <SkillsBlock />
            <AboutBlock />
            <ExperienceBlock />
            <EducationBlock />
        </div>
    );

    const renderLayout = () => {
        switch (layout) {
            case 'sidebar-right':
                return renderSidebarRight();
            case 'header-modern':
                return renderHeaderModern();
            case 'creative':
                return renderCreative();
            case 'minimal':
                return renderMinimal();
            case 'elegant':
                return renderElegant();
            case 'traditional':
                return renderTraditional();
            case 'sidebar-left':
            default:
                return renderSidebarLeft();
        }
    };

    return (
        <>
            <div className="container d-flex flex-column align-items-center p-4">
                <p className="pdf-template-label mb-3">
                    Template: <strong>{templateName}</strong>
                </p>
                <div id="divToPrint">{renderLayout()}</div>
            </div>
            <div className="text-center my-4 pb-4">
                <button className="btn-primary-app" onClick={printDocument}>
                    Download {templateName} PDF
                </button>
            </div>
        </>
    );
}

export default PdfComponent;
