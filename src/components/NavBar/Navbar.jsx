const NavBar = (links) => {
    return (
        <>
            <nav className="bg-blue-300 p-4 text-black">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="text-lg font-bold">MyApp</div>
                    <div className="flex justify-between gap-4">
                        {links.links && links.links.map((link, index) => (
                            <a 
                                key={index }
                                href={link.href}
                            >
                                {link.text}
                            </a>
                        ))}
                    </div>
                </div>
            </nav>
        
        </>
    )
}

export default NavBar