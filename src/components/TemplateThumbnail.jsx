const TemplateThumbnail = ({ template }) => {
    const { primary, accent, sidebar, layout } = template;

    if (layout === 'header-modern') {
        return (
            <div className="template-thumb" style={{ background: '#fff' }}>
                <div className="template-thumb-header" style={{ background: primary }} />
                <div className="template-thumb-body">
                    <div className="template-thumb-sidebar" style={{ background: sidebar }} />
                    <div className="template-thumb-main">
                        <div className="template-thumb-line" style={{ background: primary }} />
                        <div className="template-thumb-line short" />
                        <div className="template-thumb-line" style={{ background: accent, opacity: 0.5 }} />
                    </div>
                </div>
            </div>
        );
    }

    if (layout === 'creative') {
        return (
            <div className="template-thumb template-thumb-creative" style={{ background: sidebar }}>
                <div className="template-thumb-creative-bar" style={{ background: primary }} />
                <div className="template-thumb-body">
                    <div className="template-thumb-sidebar" style={{ background: accent, opacity: 0.85 }} />
                    <div className="template-thumb-main">
                        <div className="template-thumb-line" style={{ background: primary }} />
                        <div className="template-thumb-line short" />
                    </div>
                </div>
            </div>
        );
    }

    if (layout === 'minimal') {
        return (
            <div className="template-thumb template-thumb-minimal">
                <div className="template-thumb-line wide" style={{ background: primary }} />
                <div className="template-thumb-line medium" />
                <div className="template-thumb-line" />
                <div className="template-thumb-line short" />
                <div className="template-thumb-line" style={{ background: primary, opacity: 0.3 }} />
            </div>
        );
    }

    if (layout === 'elegant') {
        return (
            <div className="template-thumb template-thumb-elegant">
                <div className="template-thumb-elegant-header">
                    <div className="template-thumb-line medium" style={{ background: primary }} />
                </div>
                <div className="template-thumb-body">
                    <div className="template-thumb-sidebar" style={{ background: sidebar }} />
                    <div className="template-thumb-main">
                        <div className="template-thumb-line" />
                        <div className="template-thumb-line short" />
                    </div>
                </div>
            </div>
        );
    }

    if (layout === 'traditional') {
        return (
            <div className="template-thumb template-thumb-traditional">
                <div className="template-thumb-traditional-top">
                    <div className="template-thumb-line medium" style={{ background: primary }} />
                    <div className="template-thumb-line short" />
                </div>
                <div className="template-thumb-traditional-rule" style={{ background: primary }} />
                <div className="template-thumb-line" />
                <div className="template-thumb-line" />
                <div className="template-thumb-line short" />
            </div>
        );
    }

    if (layout === 'sidebar-right') {
        return (
            <div className="template-thumb" style={{ background: '#fff' }}>
                <div className="template-thumb-body template-thumb-body-reverse">
                    <div className="template-thumb-main">
                        <div className="template-thumb-line" style={{ background: primary }} />
                        <div className="template-thumb-line short" />
                        <div className="template-thumb-line" />
                    </div>
                    <div className="template-thumb-sidebar" style={{ background: sidebar }} />
                </div>
            </div>
        );
    }

    return (
        <div className="template-thumb" style={{ background: '#fff' }}>
            <div className="template-thumb-body">
                <div className="template-thumb-sidebar" style={{ background: sidebar }} />
                <div className="template-thumb-main">
                    <div className="template-thumb-line" style={{ background: primary }} />
                    <div className="template-thumb-line short" />
                    <div className="template-thumb-line" />
                </div>
            </div>
        </div>
    );
};

export default TemplateThumbnail;
