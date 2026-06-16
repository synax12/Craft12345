import Container from 'react-bootstrap/Container';

function Footer() {
    return (
        <Container fluid className="app-footer text-center">
            <p>
                <strong>CraftCv</strong> &mdash; Create your professional resume in minutes
            </p>
            <p className="mt-1">&copy; {new Date().getFullYear()} All rights reserved</p>
        </Container>
    )
}

export default Footer
