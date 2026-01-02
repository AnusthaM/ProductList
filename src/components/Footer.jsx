const Footer = (Footerlinks) => {
    return (
        <>
            <footer className="footer bg-blue-300 p-4 text-black">
                <div className="container flex justify-around mx-auto text-center py-4">
                    <p className="text-sm text-gray-600">© 2024 MyApp. All rights reserved.</p>
                    <div className="flex justify-between gap-4">
                        {Footerlinks.Footerlinks && Footerlinks.Footerlinks.map((link, index) => (
                            <a 
                                key={index } 
                                href={link.href}
                            >
                                {link.text}
                            </a>
                        ))} 
                    </div>
                </div>
            </footer>
        </>
    )
}
export default Footer;