const footerInfoData = {
    legal: [
        "Vanaways UK Ltd is authorised and regulated by the Financial Conduct Authority (FRN 940695).",
        "Vanaways (UK) Limited is a Credit Broker not a Lender"
    ],
    company: {
        name: "Vanaways UK Ltd",
        country: "England and Wales",
        companyNumber: "09467651",
        vatNumber: "232 1835 34",
        address: "68 Macrae Road, Eden Office Park, Ham Green, Bristol, BS20 0DD",
        dataProtectionNo: "ZA171670",
        bvrlaNo: "7609"
    },
    disclaimer: "Finance is Subject to status. Other offers may be available but cannot be used in conjunction with this offer. We work with a number of carefully selected credit providers who may be able to offer you finance for your purchase.",
    copyright: {
        year: 2026,
        company: "Vanaways"
    },
    poweredBy: {
        name: "Automotus",
        url: "https://www.automotus.co.uk/",
        parent: {
            name: "FIRE5 digital",
            url: "https://fire5.co.uk/"
        }
    }
};

export const FooterInfo = () => {
    return (
        <div className="footer-info ctr-double">
            <div className="footer-info-legal">
                <div className="light">
                    <p>{footerInfoData.legal[0]}</p>
                    <p><strong>{footerInfoData.legal[1]}</strong></p>
                    <p className="copyright">
                        {footerInfoData.company.name} is a company registered in {footerInfoData.company.country}.<br />
                        Company number: {footerInfoData.company.companyNumber}<br />
                        VAT registration number: {footerInfoData.company.vatNumber}<br />
                        Registered offices: {footerInfoData.company.address}<br />
                        Data Protection No: {footerInfoData.company.dataProtectionNo}<br />
                        BVRLA Member No. {footerInfoData.company.bvrlaNo}
                    </p>
                    <p className="copyright">{footerInfoData.disclaimer}</p>
                </div>
            </div>
            <div className="footer-info-copyright">
                <p className="copyright">Copyright &copy; {footerInfoData.copyright.year} {footerInfoData.copyright.company}</p>
                <p>
                    Powered by <a href={footerInfoData.poweredBy.url} target="_blank">{footerInfoData.poweredBy.name}</a>, a <a className="fire5" href={footerInfoData.poweredBy.parent.url} target="_blank">FIRE<span className="fire">5</span> <span className="fire-grey">digital</span></a> product
                </p>
            </div>
        </div>
    )
}
